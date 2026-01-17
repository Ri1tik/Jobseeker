import { useState, useEffect } from 'react';
import { Job, Candidate } from './types';
import { fetchJobs, matchJobs, analyzeGap } from './api';
import { JobCard } from './components/JobCard';
import { FilterPanel } from './components/FilterPanel';
import { LayoutGrid, List as ListIcon, Loader2, Sparkles, ArrowRight } from 'lucide-react';

// Mock Candidate from Problem 1 for demo purposes
const CURRENT_CANDIDATE: Candidate = {
    id: "user_123",
    name: "Jane Doe",
    skills: ["Python", "FastAPI", "Docker", "React"],
    experience_years: 1,
    preferred_locations: ["Bangalore", "Hyderabad"],
    preferred_roles: ["Backend Developer", "Full Stack Developer"],
    expected_salary: 800000,
    education: { degree: "B.Tech", field: "Computer Science", cgpa: 8.5 }
};

function App() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Filters State
    const [filters, setFilters] = useState({
        location: '',
        role: '',
        min_salary: 0,
        job_type: ''
    });

    // Gap Analysis State
    const [analyzingGap, setAnalyzingGap] = useState(false);
    const [gapResult, setGapResult] = useState<any>(null);

    // Fetch and Match Jobs
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                // 1. Fetch filtered jobs
                const fetchedJobs = await fetchJobs(filters);

                // 2. Calculate match scores for these jobs
                // In a real app, backend might return scores directly if candidate ID is passed
                // For prototype, we call the match endpoint with the list
                const matchResponse = await matchJobs(CURRENT_CANDIDATE, fetchedJobs);

                // Merge match details into job objects
                const scoredJobs = fetchedJobs.map((job: Job) => {
                    const match = matchResponse.matches.find((m: any) => m.job_id === job.job_id);
                    return { ...job, match_score: match ? match.match_score : 0 };
                });

                // Sort by match score
                scoredJobs.sort((a: Job, b: Job) => (b.match_score || 0) - (a.match_score || 0));

                setJobs(scoredJobs);
            } catch (error) {
                console.error("Failed to load jobs", error);
            } finally {
                setLoading(false);
            }
        };

        // Debounce filter changes slightly
        const timeoutId = setTimeout(loadData, 500);
        return () => clearTimeout(timeoutId);
    }, [filters]);

    const handleGapAnalysis = async () => {
        setAnalyzingGap(true);
        try {
            // Hardcoded target role for demo (Problem 5)
            const targetRole = {
                title: "Senior Full Stack Developer",
                required_skills: ["Python", "FastAPI", "React", "Docker", "Kubernetes", "PostgreSQL", "Redis", "AWS", "CI/CD", "System Design"],
                typical_experience: "3-5 years"
            };

            const result = await analyzeGap(CURRENT_CANDIDATE, targetRole);
            setGapResult(result);
        } catch (e) {
            console.error(e);
        } finally {
            setAnalyzingGap(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">J</div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                            Jobseeker
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleGapAnalysis}
                            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                            disabled={analyzingGap}
                        >
                            {analyzingGap ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                            Career Roadmap
                        </button>
                        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Gap Analysis Modal / Overlay - Simplified for Prototype */}
                {gapResult && (
                    <div className="mb-8 p-6 bg-white rounded-xl border border-blue-100 shadow-sm relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Career Gap Analysis: Senior Full Stack Developer</h2>
                                <p className="text-slate-500 text-sm">Based on your current profile vs target role</p>
                            </div>
                            <button onClick={() => setGapResult(null)} className="text-slate-400 hover:text-slate-600">Close</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-sm text-slate-500 mb-1">Readiness Score</div>
                                <div className="text-3xl font-bold text-primary">{gapResult.analysis.readiness_score}%</div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-sm text-slate-500 mb-1">Est. Time to Bridge</div>
                                <div className="text-3xl font-bold text-slate-700">{gapResult.analysis.estimated_learning_time_months} <span className="text-sm font-normal text-slate-500">months</span></div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="text-sm text-slate-500 mb-1">Missing Skills</div>
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {gapResult.analysis.missing_skills.slice(0, 4).map((s: string) => (
                                        <span key={s} className="px-1.5 py-0.5 bg-red-50 text-red-600 text-xs rounded border border-red-100">{s}</span>
                                    ))}
                                    {gapResult.analysis.missing_skills.length > 4 && <span className="text-xs text-slate-400">+{gapResult.analysis.missing_skills.length - 4} more</span>}
                                </div>
                            </div>
                        </div>

                        <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <Sparkles size={16} className="text-yellow-500" /> Recommended Roadmap
                        </h3>
                        <div className="space-y-3">
                            {gapResult.learning_roadmap.map((phase: any) => (
                                <div key={phase.phase} className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-lg hover:border-blue-200 transition-colors">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                                        {phase.phase}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h4 className="font-medium text-slate-800">{phase.focus}</h4>
                                            <span className="text-xs text-slate-500">{phase.duration_months} months</span>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{phase.reasoning}</p>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-300" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar */}
                    <aside className="w-full lg:w-72 shrink-0">
                        <FilterPanel filters={filters} setFilters={setFilters} />
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-800">
                                Recommended Jobs
                                <span className="ml-2 text-sm font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{jobs.length}</span>
                            </h2>

                            <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-slate-100 text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    <LayoutGrid size={18} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-slate-100 text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    <ListIcon size={18} />
                                </button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <Loader2 size={40} className="text-primary animate-spin mb-4" />
                                <p className="text-slate-500">Finding best matches for you...</p>
                            </div>
                        ) : (
                            <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "flex flex-col gap-4"}>
                                {jobs.map((job) => (
                                    <JobCard
                                        key={job.job_id}
                                        job={job}
                                        listView={viewMode === 'list'}
                                        onClick={() => { }} // Could open details modal
                                    />
                                ))}

                                {jobs.length === 0 && (
                                    <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-xl border border-slate-200 border-dashed">
                                        No jobs found matching your criteria. Try adjusting filters.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
