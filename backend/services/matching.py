from typing import List, Tuple
from backend.models import Candidate, Job, JobMatch, MatchBreakdown

def calculate_skill_score(candidate_skills: List[str], job_skills: List[str]) -> Tuple[float, List[str]]:
    if not job_skills:
        return 100.0, []
    
    candidate_skills_lower = {s.lower() for s in candidate_skills}
    job_skills_lower = {s.lower() for s in job_skills}
    
    matches = candidate_skills_lower.intersection(job_skills_lower)
    score = (len(matches) / len(job_skills_lower)) * 100
    
    missing = [s for s in job_skills if s.lower() not in candidate_skills_lower]
    return min(100.0, score), missing

def calculate_location_score(candidate_locs: List[str], job_loc: str) -> float:
    if not candidate_locs:
        return 100.0 # No preference
    
    # Simple check: direct match
    # Could imply "Remote" matching logic here
    if any(loc.lower() == job_loc.lower() for loc in candidate_locs):
        return 100.0
    
    # If job is Remote and user didn't specify, maybe 50? Or if user wants Remote?
    # For now, binary match 100 or 0
    return 0.0

def calculate_salary_score(expected: int, offered_range: Tuple[int, int]) -> float:
    min_offer, max_offer = offered_range
    if min_offer >= expected:
        return 100.0
    if max_offer < expected:
        # Penalize primarily based on how far max is from expected
        diff = expected - max_offer
        # If expected 80k, max 60k -> 20k diff. 
        # Let's say 20% drop for every 10% gap?
        percentage_gap = (diff / expected) * 100
        score = max(0.0, 100.0 - percentage_gap * 2)
        return score
    
    # If range overlaps expected (e.g. 60k-100k, expected 80k)
    # It's a good match, maybe not perfect if min is low? 
    # Let's just say if it's within range, it's 100 or weighted.
    # Logic: If expected is within range, 100.
    return 100.0

def calculate_experience_score(candidate_exp: int, job_min: int, job_max: int) -> float:
    if job_min <= candidate_exp <= job_max:
        return 100.0
    
    if candidate_exp < job_min:
        diff = job_min - candidate_exp
        # Penalize 20 points per missing year
        return max(0.0, 100.0 - (diff * 20))
    
    if candidate_exp > job_max:
        # Overqualified? Maybe slight penalty or 100?
        # Usually 100 is fine.
        return 100.0
    return 0.0

def calculate_role_score(preferred_roles: List[str], job_title: str) -> float:
    if not preferred_roles:
        return 100.0
    
    job_title_lower = job_title.lower()
    for role in preferred_roles:
        # Simple substring or fuzzy match
        if role.lower() in job_title_lower or job_title_lower in role.lower():
            return 100.0
    return 0.0

def score_candidate_for_job(candidate: Candidate, job: Job) -> JobMatch:
    # 1. Skills (40%)
    skill_score, missing_skills = calculate_skill_score(candidate.skills, job.required_skills)
    
    # 2. Location (20%)
    location_score = calculate_location_score(candidate.preferred_locations, job.location)
    
    # 3. Salary (15%)
    salary_score = calculate_salary_score(candidate.expected_salary, job.salary_range)
    
    # 4. Experience (15%)
    # Use helper parse or assumes parsed in Job model
    # For prototype, we assume Job model has min_experience/max_experience populated
    # If not, we'd need a parser. I added fields to model.
    exp_score = calculate_experience_score(candidate.experience_years, job.min_experience, job.max_experience)
    
    # 5. Role (10%)
    role_score = calculate_role_score(candidate.preferred_roles, job.title)
    
    # Weighted Sum
    total_score = (
        (skill_score * 0.40) +
        (location_score * 0.20) +
        (salary_score * 0.15) +
        (exp_score * 0.15) + 
        (role_score * 0.10)
    )
    
    breakdown = MatchBreakdown(
        skill_match=skill_score,
        location_match=location_score,
        salary_match=salary_score,
        experience_match=exp_score,
        role_match=role_score
    )
    
    rec_reason = f"Good match score ({total_score:.1f}%)."
    if skill_score == 100:
        rec_reason = "Perfect skill alignment."
    elif skill_score > 75:
        rec_reason = f"Strong skill alignment with {len(candidate.skills)} skills."
    
    return JobMatch(
        job_id=job.job_id,
        match_score=round(total_score, 1),
        breakdown=breakdown,
        missing_skills=missing_skills,
        recommendation_reason=rec_reason,
        job_details=job
    )
