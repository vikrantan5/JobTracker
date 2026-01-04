# What Should I Learn Next? - Project Documentation

## 🎯 Project Overview

**What Should I Learn Next?** is a personalized skill navigator for learners, students, and developers who are stuck after learning the basics. The app provides honest, data-driven recommendations on what to learn next, what projects to build, and realistic job-readiness assessments.

## ✨ Key Features

### 1. **Reality Check Score**
- **Skill Readiness %**: How well you know what you claim to know
- **Job Readiness %**: Actual readiness for real-world work
- **Overconfidence Warning**: Honest feedback if perceived skills > actual skills
- **Strengths & Gaps Analysis**: Clear breakdown of what you're good at and what needs work

### 2. **Next Skill Recommendation**
- Personalized next learning priority
- Specific technology/framework recommendation
- Estimated time to learn (days/weeks)
- Priority level (high/medium/low)
- Clear reasoning why this skill is important for you

### 3. **Project Recommendations**
- Non-generic, specific project ideas
- Difficulty levels (easy/medium/hard)
- Estimated completion time
- Technologies involved
- Learning outcomes for each project

### 4. **Learning Path**
- Phase-by-phase roadmap (3-4 phases)
- Duration estimates for each phase
- Focus areas per phase
- Clear milestones to achieve

## 🔍 How It Works

### Input Methods (User provides any combination):

1. **GitHub Username** (Recommended)
   - Analyzes repositories, languages, frameworks
   - Checks commit patterns and project depth
   - Identifies skill breadth vs depth

2. **Manual Skills Checklist**
   - 25+ common technologies to select from
   - Supplements GitHub analysis
   - Covers skills not visible in GitHub

3. **Resume Upload** (PDF)
   - Extracts text from resume
   - Cross-references claimed skills with GitHub data
   - Provides more context for recommendations

4. **Target Role** (Optional)
   - Tailors recommendations to specific career goals
   - e.g., Full-Stack Developer, Frontend Engineer, etc.

### Analysis Process:

1. **Data Collection**: Gather GitHub data, manual skills, resume info
2. **AI Analysis**: Gemini 3 Flash processes all data
3. **Reality Check**: Calculate actual skill and job readiness percentages
4. **Recommendation Generation**: AI creates personalized learning path
5. **Results Display**: Beautiful dashboard with all insights

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: MongoDB
- **AI Integration**: Gemini 3 Flash (via emergentintegrations library)
- **External APIs**: GitHub REST API
- **PDF Processing**: PyPDF2

### Frontend
- **Framework**: React 19
- **Routing**: React Router v7
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI (Radix primitives)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Notifications**: Sonner

### Design System
- **Theme**: Electric & Neon (Dark Mode)
- **Colors**: Primary Purple (#7C3AED), Secondary Green (#10B981), Accent Cyan (#06B6D4)
- **Fonts**: Outfit (headings), Manrope (body), JetBrains Mono (code/data)

## 📁 Project Structure

```
/app/
├── backend/
│   ├── server.py                 # Main FastAPI app
│   ├── services/
│   │   ├── github_service.py     # GitHub API integration
│   │   ├── gemini_service.py     # AI recommendations
│   │   └── resume_parser.py      # PDF text extraction
│   └── .env                      # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.js   # Hero, features, CTA
│   │   │   ├── InputPage.js     # Data collection form
│   │   │   └── ResultsPage.js   # Analysis results dashboard
│   │   └── components/ui/       # Shadcn UI components
│   └── .env                     # Frontend env variables
│
├── design_guidelines.json       # Design system spec
└── GITHUB_TOKEN_SETUP.md       # GitHub token guide
```

## 🚀 Quick Start

### Backend
```bash
cd /app/backend
pip install -r requirements.txt
sudo supervisorctl restart backend
```

### Frontend
```bash
cd /app/frontend
yarn install
sudo supervisorctl restart frontend
```

### Access App
- Frontend: http://localhost:3000
- Backend API: /api/*

## 📊 API Endpoints

### POST /api/analyze/complete
Analyze user skills and generate recommendations
```json
{
  "github_username": "torvalds",
  "skills": ["Python", "JavaScript"],
  "target_role": "Full-Stack Developer"
}
```

### POST /api/upload-resume
Upload and parse PDF resume

### GET /api/analysis/{user_identifier}
Retrieve analysis results

## 🎨 Design Highlights

- **Electric & Neon Theme**: High energy dark mode
- **Glassmorphism**: Frosted glass card effects
- **Animated Blobs**: Background gradient effects
- **Glow Effects**: Neon borders and shadows
- **Modern Typography**: Three-font system

## 🧪 Testing

- **Backend**: 100% (7/7 tests passed)
- **Frontend**: 100% (all UI flows working)
- **End-to-End**: Tested with real GitHub profiles

## 🔮 Future Enhancements

1. **Progress Tracking**: Re-analyze after 30 days, show growth graphs
2. **User Accounts**: Save analyses, track learning journey
3. **Community**: Share paths, project showcase
4. **Monetization**: Free basic, Pro advanced features

## 📝 GitHub Token Setup

Optional but recommended for better rate limits:
- See [GITHUB_TOKEN_SETUP.md](/app/GITHUB_TOKEN_SETUP.md)
- Without: 60 requests/hour
- With: 5,000 requests/hour

## 🎯 Target Audience

Indian college students, freshers, self-taught developers aged 18-25 who face decision paralysis after learning basics.

---

**Built to solve real confusion. Not just another learning platform.**
