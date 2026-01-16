
from fastapi import FastAPI
from app.routes import dashboard, resume, coach, assessment, interview, jobs
app = FastAPI()
app.include_router(dashboard.router, prefix="/api/dashboard")
app.include_router(resume.router, prefix="/api/resume")
app.include_router(coach.router, prefix="/api/coach")
app.include_router(assessment.router, prefix="/api/assessment")
app.include_router(interview.router, prefix="/api/interview")
app.include_router(jobs.router, prefix="/api/jobs")
