import os
from typing import Dict, Any, Optional, List
from google import genai
from google.genai import types
from dotenv import load_dotenv
import json
import logging

load_dotenv()
logger = logging.getLogger(__name__)


async def generate_recommendations(
    github_data: Optional[Dict[str, Any]],
    manual_skills: Optional[List[str]],
    resume_data: Optional[Dict[str, Any]],
    target_role: Optional[str]
) -> Dict[str, Any]:
    """
    Use Gemini AI to generate personalized learning recommendations
    """
    try:
        api_key = os.environ.get('GEMINI_API_KEY')
        if not api_key:
            raise Exception("GEMINI_API_KEY not found in environment")
        
        # Initialize Gemini client
        client = genai.Client(api_key=api_key)
        
        prompt = build_analysis_prompt(github_data, manual_skills, resume_data, target_role)
        
        system_instruction = """You are an expert career advisor and technical mentor for developers and students.
Your job is to provide honest, actionable learning recommendations.
Be encouraging but realistic. Don't sugarcoat - give them the truth about their readiness.
Provide specific, non-generic project ideas and learning paths.
Respond ONLY with valid JSON, no markdown or extra text."""
        
        # Generate response using the new API
        response = client.models.generate_content(
            model='gemini-2.0-flash-exp',
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.7,
            )
        )
        
        response_text = response.text.strip()
        
        # Clean up response
        if response_text.startswith('```json'):
            response_text = response_text[7:]
        if response_text.startswith('```'):
            response_text = response_text[3:]
        if response_text.endswith('```'):
            response_text = response_text[:-3]
        response_text = response_text.strip()
        
        recommendations = json.loads(response_text)
        
        return recommendations
        
    except json.JSONDecodeError as e:
        logger.error(f"JSON parsing error: {str(e)}. Response: {response_text if 'response_text' in locals() else 'N/A'}")
        return get_fallback_recommendations()
    except Exception as e:
        logger.error(f"Error generating recommendations: {str(e)}")
        return get_fallback_recommendations()


def build_analysis_prompt(
    github_data: Optional[Dict[str, Any]],
    manual_skills: Optional[List[str]],
    resume_data: Optional[Dict[str, Any]],
    target_role: Optional[str]
) -> str:
    """
    Build comprehensive analysis prompt for Gemini
    """
    prompt = """Analyze this learner's profile and provide personalized recommendations.

**DATA PROVIDED:**
"""
    
    if github_data:
        prompt += f"""
**GitHub Analysis:**
- Username: {github_data.get('username')}
- Public Repos: {github_data.get('public_repos', 0)}
- Languages: {', '.join([f"{k} ({v} repos)" for k, v in github_data.get('languages', {}).items()])}
- Frameworks Detected: {', '.join(github_data.get('frameworks', [])) if github_data.get('frameworks') else 'None detected'}
- Notable Projects: {len(github_data.get('notable_projects', []))} projects found
"""
    
    if manual_skills:
        prompt += f"""
**Self-Reported Skills:**
{', '.join(manual_skills)}
"""
    
    if resume_data and resume_data.get('raw_text'):
        prompt += f"""
**Resume Content:**
{resume_data['raw_text'][:1000]}...
"""
    
    if target_role:
        prompt += f"""
**Target Role:** {target_role}
"""
    
    prompt += """

**YOUR TASK:**
Provide a comprehensive analysis in the following JSON format:

{
  "reality_check": {
    "skill_readiness_percentage": <number 0-100>,
    "job_readiness_percentage": <number 0-100>,
    "is_overconfident": <boolean>,
    "honest_assessment": "<2-3 sentences of brutally honest feedback>",
    "strengths": ["strength1", "strength2"],
    "gaps": ["gap1", "gap2", "gap3"]
  },
  "next_skill": {
    "skill_name": "<specific skill/technology>",
    "reason": "<why this specific skill next>",
    "priority": "high|medium|low",
    "estimated_time": "<X days/weeks>"
  },
  "project_recommendations": [
    {
      "title": "<non-generic project title>",
      "description": "<what to build, specific features>",
      "difficulty": "easy|medium|hard",
      "estimated_days": <number>,
      "technologies": ["tech1", "tech2"],
      "learning_outcomes": ["outcome1", "outcome2"]
    }
  ],
  "learning_path": [
    {
      "phase": "Phase 1",
      "title": "<phase name>",
      "duration": "<time estimate>",
      "focus_areas": ["area1", "area2"],
      "milestone": "<what they should achieve>"
    }
  ]
}

**CRITICAL RULES:**
1. Be honest about their readiness - don't inflate percentages
2. Project ideas must be SPECIFIC and NON-GENERIC (not "build a todo app")
3. Learning path should have 3-4 phases maximum
4. If they're a beginner, say so. If they're advanced, acknowledge it.
5. Reality check should be brutally honest but encouraging
6. Return ONLY valid JSON, no markdown formatting
"""
    
    return prompt


def get_fallback_recommendations() -> Dict[str, Any]:
    """
    Fallback recommendations if AI fails
    """
    return {
        "reality_check": {
            "skill_readiness_percentage": 40,
            "job_readiness_percentage": 30,
            "is_overconfident": False,
            "honest_assessment": "Unable to generate detailed analysis. Please try again or provide more information about your skills.",
            "strengths": ["Taking initiative to learn"],
            "gaps": ["Need more data to analyze"]
        },
        "next_skill": {
            "skill_name": "Full-Stack Development Fundamentals",
            "reason": "Build a strong foundation before specializing",
            "priority": "high",
            "estimated_time": "4-6 weeks"
        },
        "project_recommendations": [
            {
                "title": "Personal Portfolio with Dynamic Content",
                "description": "Build a portfolio site with a CMS backend, blog functionality, and project showcase",
                "difficulty": "medium",
                "estimated_days": 14,
                "technologies": ["React", "Node.js", "MongoDB"],
                "learning_outcomes": ["Full-stack integration", "CRUD operations", "Authentication"]
            }
        ],
        "learning_path": [
            {
                "phase": "Phase 1",
                "title": "Strengthen Fundamentals",
                "duration": "2-3 weeks",
                "focus_areas": ["JavaScript ES6+", "Async programming", "Git basics"],
                "milestone": "Build 3 small projects without tutorials"
            },
            {
                "phase": "Phase 2",
                "title": "Backend Development",
                "duration": "3-4 weeks",
                "focus_areas": ["REST APIs", "Database design", "Authentication"],
                "milestone": "Deploy a full-stack application"
            }
        ]
    }
