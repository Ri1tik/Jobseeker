from typing import List, Optional, Tuple, Dict
from pydantic import BaseModel, Field

# --- Shared Models ---

class Education(BaseModel):
    degree: str
    field: str
    cgpa: float

class Candidate(BaseModel):
    id: Optional[str] = "candidate_001"
    name: Optional[str] = "John Doe"
    skills: List[str]
    experience_years: int
    preferred_locations: List[str]
    preferred_roles: List[str]
    expected_salary: int
    education: Education
    current_role: Optional[str] = None # For Gap Analysis

class Job(BaseModel):
    job_id: str
    title: str
    required_skills: List[str]
    experience_required: str # Str for now to parse "0-2 years"
    min_experience: Optional[int] = 0 # Helper for logic
    max_experience: Optional[int] = 100 
    location: str
    salary_range: Tuple[int, int]
    company: str
    description: Optional[str] = ""
    posted_date: Optional[str] = "2023-10-27"
    is_remote: Optional[bool] = False
    job_type: Optional[str] = "Full-time"

# --- Match Engine Models ---

class MatchBreakdown(BaseModel):
    skill_match: float
    location_match: float
    salary_match: float
    experience_match: float
    role_match: float

class JobMatch(BaseModel):
    job_id: str
    match_score: float
    breakdown: MatchBreakdown
    missing_skills: List[str]
    recommendation_reason: str
    job_details: Optional[Job] = None # To return full job info

class MatchResponse(BaseModel):
    matches: List[JobMatch]

# --- Gap Analysis Models ---

class TargetRole(BaseModel):
    title: str
    required_skills: List[str]
    typical_experience: str

class LearningPhase(BaseModel):
    phase: int
    duration_months: int
    focus: str
    skills_to_learn: List[str]
    priority: str
    reasoning: str

class GapAnalysisResult(BaseModel):
    matching_skills: List[str]
    missing_skills: List[str]
    skill_gap_percentage: float
    readiness_score: float
    estimated_learning_time_months: int

class GapAnalysisResponse(BaseModel):
    analysis: GapAnalysisResult
    learning_roadmap: List[LearningPhase]
    recommended_resources: List[str] = []
