from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List

app = FastAPI(title="Wevolve Job Matcher API", version="1.0.0")

# CORS Setup
origins = [
    "http://localhost:5173", # Vite Default
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Wevolve API is running"}

from backend.models import Candidate, Job, MatchResponse
from backend.services.matching import score_candidate_for_job
from pydantic import BaseModel

class MatchRequest(BaseModel):
    candidate: Candidate
    jobs: List[Job]

@app.post("/api/match", response_model=MatchResponse)
def match_jobs(request: MatchRequest):
    matches = []
    for job in request.jobs:
        # Pre-process job experience if needed (simple hack for now)
        if job.experience_required == "0-2 years":
            job.min_experience = 0
            job.max_experience = 2
        
        match_result = score_candidate_for_job(request.candidate, job)
        matches.append(match_result)
    
    # Sort by score descending
    matches.sort(key=lambda x: x.match_score, reverse=True)
    
    return MatchResponse(matches=matches)

from backend.models import TargetRole, GapAnalysisResponse
from backend.services.gap_analysis import analyze_gap

class GapAnalysisRequest(BaseModel):
    candidate: Candidate
    target_role: TargetRole

@app.post("/api/gap-analysis", response_model=GapAnalysisResponse)
def get_gap_analysis(request: GapAnalysisRequest):
    return analyze_gap(request.candidate, request.target_role)

from backend.data.jobs import MOCK_JOBS
from typing import Optional

@app.get("/api/jobs", response_model=List[Job])
def get_jobs(
    location: Optional[str] = None,
    role: Optional[str] = None,
    min_salary: Optional[int] = None,
    job_type: Optional[str] = None
):
    filtered = MOCK_JOBS
    
    if location:
        # Support comma separated for multi-select
        locs = [l.strip().lower() for l in location.split(",")]
        filtered = [j for j in filtered if j.location.lower() in locs]
        
    if role:
        filtered = [j for j in filtered if role.lower() in j.title.lower()]
        
    if min_salary:
        filtered = [j for j in filtered if j.salary_range[1] >= min_salary]
        
    if job_type:
        filtered = [j for j in filtered if j.job_type and job_type.lower() == j.job_type.lower()]
        
    return filtered
