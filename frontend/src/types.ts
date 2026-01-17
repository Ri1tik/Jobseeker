export interface Job {
    job_id: string;
    title: string;
    company: string;
    location: string;
    salary_range: [number, number];
    required_skills: string[];
    experience_required: string;
    min_experience?: number;
    max_experience?: number;
    posted_date?: string;
    is_remote?: boolean;
    job_type?: string;
    description?: string;
    // Match score will be merged in from separate API if needed, 
    // or we can extend this type for the dashboard view
    match_score?: number;
}

export interface Candidate {
    id?: string;
    name: str;
    skills: string[];
    experience_years: number;
    preferred_locations: string[];
    preferred_roles: string[];
    expected_salary: number;
    education: {
        degree: string;
        field: string;
        cgpa: number;
    };
}

export interface GapAnalysisResult {
    matching_skills: string[];
    missing_skills: string[];
    skill_gap_percentage: number;
    readiness_score: number;
    estimated_learning_time_months: number;
}

export interface LearningPhase {
    phase: number;
    duration_months: number;
    focus: string;
    skills_to_learn: string[];
    priority: string;
    reasoning: string;
}

export interface GapAnalysisResponse {
    analysis: GapAnalysisResult;
    learning_roadmap: LearningPhase[];
    recommended_resources: string[];
}
