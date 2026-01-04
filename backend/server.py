from fastapi import FastAPI, APIRouter, UploadFile, File, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from services.github_service import fetch_github_data
from services.gemini_service import generate_recommendations
from services.resume_parser import parse_resume_pdf

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class SkillInput(BaseModel):
    model_config = ConfigDict(extra="ignore")
    skills: List[str]


class GithubAnalysisRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    github_username: str
    target_role: Optional[str] = None


class CompleteAnalysisRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    github_username: Optional[str] = None
    skills: Optional[List[str]] = None
    target_role: Optional[str] = None
    resume_text: Optional[str] = None


class Analysis(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_identifier: str
    github_data: Optional[Dict[str, Any]] = None
    manual_skills: Optional[List[str]] = None
    resume_data: Optional[Dict[str, Any]] = None
    target_role: Optional[str] = None
    reality_check: Dict[str, Any]
    next_skill: Dict[str, Any]
    project_recommendations: List[Dict[str, Any]]
    learning_path: List[Dict[str, Any]]
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@api_router.get("/")
async def root():
    return {"message": "What Should I Learn Next? API"}


@api_router.post("/analyze/complete")
async def complete_analysis(request: CompleteAnalysisRequest):
    try:
        user_identifier = request.github_username or f"user_{uuid.uuid4().hex[:8]}"
        
        github_data = None
        if request.github_username:
            github_data = await fetch_github_data(request.github_username)
        
        manual_skills = request.skills or []
        resume_data = None
        if request.resume_text:
            resume_data = {"raw_text": request.resume_text}
        
        recommendations = await generate_recommendations(
            github_data=github_data,
            manual_skills=manual_skills,
            resume_data=resume_data,
            target_role=request.target_role
        )
        
        analysis = Analysis(
            user_identifier=user_identifier,
            github_data=github_data,
            manual_skills=manual_skills,
            resume_data=resume_data,
            target_role=request.target_role,
            reality_check=recommendations.get("reality_check", {}),
            next_skill=recommendations.get("next_skill", {}),
            project_recommendations=recommendations.get("project_recommendations", []),
            learning_path=recommendations.get("learning_path", [])
        )
        
        doc = analysis.model_dump()
        await db.analyses.insert_one(doc)
        
        return analysis
    except Exception as e:
        logging.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@api_router.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    try:
        content = await file.read()
        resume_text = parse_resume_pdf(content)
        
        return {"success": True, "text": resume_text}
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Resume upload error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Resume parsing failed: {str(e)}")


@api_router.get("/analysis/{user_identifier}")
async def get_analysis(user_identifier: str):
    analysis = await db.analyses.find_one(
        {"user_identifier": user_identifier},
        {"_id": 0},
        sort=[("timestamp", -1)]
    )
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return analysis


@api_router.get("/analyses/{user_identifier}/history")
async def get_analysis_history(user_identifier: str):
    analyses = await db.analyses.find(
        {"user_identifier": user_identifier},
        {"_id": 0}
    ).sort("timestamp", -1).to_list(10)
    return analyses


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
