from typing import List, Tuple
from backend.models import Candidate, TargetRole, GapAnalysisResult, LearningPhase, GapAnalysisResponse
from backend.data.skills_taxonomy import SKILL_TAXONOMY

def analyze_gap(candidate: Candidate, target_role: TargetRole) -> GapAnalysisResponse:
    current_skills = {s.lower() for s in candidate.skills}
    target_skills = target_role.required_skills
    
    missing = []
    matching = []
    
    for skill in target_skills:
        if skill.lower() in current_skills:
            matching.append(skill)
        else:
            missing.append(skill)
            
    # Calculate scores
    total_target = len(target_skills)
    matched_count = len(matching)
    
    if total_target == 0:
        gap_percent = 0
        readiness = 100
    else:
        readiness = (matched_count / total_target) * 100
        gap_percent = 100 - readiness
        
    # Estimate time
    total_months = 0
    for skill in missing:
        # Lookup in taxonomy, default to 1 month
        skill_data = SKILL_TAXONOMY.get(skill, {})
        total_months += skill_data.get("learning_months", 1)
        
    analysis = GapAnalysisResult(
        matching_skills=matching,
        missing_skills=missing,
        skill_gap_percentage=round(gap_percent, 1),
        readiness_score=round(readiness, 1),
        estimated_learning_time_months=total_months
    )
    
    # Generate Roadmap
    roadmap = []
    phase_counter = 1
    current_phase_months = 0
    MAX_PHASE_MONTHS = 3
    
    phase_skills = []
    
    # Sort missing by prerequisite (simple topological sort substitute: learn deps first)
    # For now, just sort by simple order or hardcoded logic
    # Real logic: if A requires B, and missing both, B comes first.
    
    sorted_missing = sorted(missing, key=lambda s: len(SKILL_TAXONOMY.get(s, {}).get("prerequisites", [])))
    
    current_phase_skills = []
    
    for skill in sorted_missing:
        skill_info = SKILL_TAXONOMY.get(skill, {})
        duration = skill_info.get("learning_months", 1)
        
        if current_phase_months + duration > MAX_PHASE_MONTHS and current_phase_skills:
            # Finalize current phase
            roadmap.append(LearningPhase(
                phase=phase_counter,
                duration_months=current_phase_months,
                focus=f"Phase {phase_counter} Skills",
                skills_to_learn=current_phase_skills,
                priority="High" if phase_counter == 1 else "Medium",
                reasoning="Prerequisites for advanced topics" if phase_counter == 1 else "Specialization"
            ))
            phase_counter += 1
            current_phase_months = 0
            current_phase_skills = []
            
        current_phase_months += duration
        current_phase_skills.append(skill)
        
    if current_phase_skills:
        roadmap.append(LearningPhase(
            phase=phase_counter,
            duration_months=current_phase_months,
            focus="Final Polish & Advanced Topics",
            skills_to_learn=current_phase_skills,
            priority="Medium",
            reasoning="Completing the skill set"
        ))
        
    return GapAnalysisResponse(
        analysis=analysis,
        learning_roadmap=roadmap,
        recommended_resources=["Official Documentation", "Udemy", "Coursera"]
    )
