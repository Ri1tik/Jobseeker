from typing import List
from backend.models import Job

# Helper to generate jobs
def generate_jobs() -> List[Job]:
    jobs = []
    
    titles = ["Backend Developer", "Frontend Developer", "Full Stack Developer", "DevOps Engineer", "Data Scientist"]
    companies = ["TechCorp", "InnovateX", "WebSolutions", "DataSystems", "CloudNine"]
    locations = ["Bangalore", "Hyderabad", "Mumbai", "Pune", "Remote"]
    
    # Manually curated diverse set + generated filler
    
    # 1. High quality specific jobs
    jobs.append(Job(
        job_id="J001", title="Senior Backend Developer", company="TechCorp", location="Bangalore",
        salary_range=(1500000, 2500000), required_skills=["Python", "FastAPI", "PostgreSQL", "AWS"],
        experience_required="3-5 years", min_experience=3, max_experience=5, posted_date="2023-10-25"
    ))
    jobs.append(Job(
        job_id="J002", title="Frontend Engineer", company="WebSolutions", location="Remote",
        salary_range=(1000000, 1800000), required_skills=["React", "TypeScript", "Tailwind CSS"],
        experience_required="2-4 years", min_experience=2, max_experience=4, posted_date="2023-10-26", is_remote=True
    ))
    
    # Generate bulk
    import random
    
    for i in range(3, 55):
        t = random.choice(titles)
        c = random.choice(companies)
        l = random.choice(locations)
        
        min_sal = random.randint(6, 15) * 100000
        max_sal = min_sal + random.randint(3, 10) * 100000
        
        min_exp = random.randint(0, 5)
        max_exp = min_exp + 3
        
        skills = []
        if "Backend" in t:
            skills = random.sample(["Python", "Java", "Go", "FastAPI", "Django", "SQL", "Redis"], k=4)
        elif "Frontend" in t:
            skills = random.sample(["React", "Vue", "Angular", "JavaScript", "CSS", "HTML"], k=4)
        elif "Full" in t:
            skills = random.sample(["React", "Node.js", "Python", "SQL", "MongoDB"], k=5)
        elif "DevOps" in t:
            skills = random.sample(["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"], k=4)
        else:
            skills = ["Python", "Machine Learning", "Pytorch", "SQL"]
        
        jobs.append(Job(
            job_id=f"J{i:03d}",
            title=t,
            company=c,
            location=l,
            salary_range=(min_sal, max_sal),
            required_skills=skills,
            experience_required=f"{min_exp}-{max_exp} years",
            min_experience=min_exp,
            max_experience=max_exp,
            is_remote=(l == "Remote"),
            posted_date=f"2023-10-{random.randint(1, 28):02d}",
            description=f"Join {c} as a {t}. We are looking for talented individuals."
        ))
        
    return jobs

MOCK_JOBS = generate_jobs()
