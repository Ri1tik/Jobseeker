import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
});

export const fetchJobs = async (filters: any) => {
    const params = new URLSearchParams();
    if (filters.location) params.append('location', filters.location);
    if (filters.role) params.append('role', filters.role);
    if (filters.min_salary) params.append('min_salary', filters.min_salary.toString());
    if (filters.job_type) params.append('job_type', filters.job_type);

    const response = await api.get(`/jobs?${params.toString()}`);
    return response.data;
};

export const matchJobs = async (candidate: any, jobs: any[]) => {
    const response = await api.post('/match', { candidate, jobs });
    return response.data;
};

export const analyzeGap = async (candidate: any, targetRole: any) => {
    const response = await api.post('/gap-analysis', { candidate, target_role: targetRole });
    return response.data;
};

export default api;
