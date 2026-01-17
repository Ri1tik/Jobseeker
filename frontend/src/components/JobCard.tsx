import React from 'react';
import { Job } from '../types';
import { MapPin, Building2, Wallet, Briefcase, Calendar } from 'lucide-react';

interface JobCardProps {
    job: Job;
    onClick: () => void;
    listView?: boolean;
}

const MatchRing = ({ score }: { score?: number }) => {
    if (score === undefined) return null;

    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let color = "text-red-500";
    if (score >= 80) color = "text-green-500";
    else if (score >= 60) color = "text-yellow-500";

    return (
        <div className="relative flex items-center justify-center w-12 h-12">
            <svg className="w-12 h-12 transform -rotate-90">
                <circle
                    className="text-gray-200"
                    strokeWidth="4"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="24"
                    cy="24"
                />
                <circle
                    className={color}
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="24"
                    cy="24"
                />
            </svg>
            <span className="absolute text-xs font-bold text-slate-700">{Math.round(score)}%</span>
        </div>
    );
};

export const JobCard: React.FC<JobCardProps> = ({ job, onClick, listView = false }) => {
    const formatter = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumSignificantDigits: 3,
    });

    return (
        <div
            onClick={onClick}
            className={`bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer p-5 flex ${listView ? 'flex-row items-center gap-6' : 'flex-col gap-4'}`}
        >
            <div className="flex justify-between items-start w-full">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{job.title}</h3>
                        {job.is_remote && (
                            <span className="px-2 py-0.5 text-[10px] bg-blue-100 text-blue-700 rounded-full font-medium">Remote</span>
                        )}
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                        <Building2 size={14} />
                        <span>{job.company}</span>
                    </div>
                </div>
                <MatchRing score={job.match_score} />
            </div>

            <div className={`flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600 ${listView ? 'flex-1' : ''}`}>
                <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-400" />
                    {job.location}
                </div>
                <div className="flex items-center gap-1.5">
                    <Wallet size={14} className="text-slate-400" />
                    {formatter.format(job.salary_range[0])} - {formatter.format(job.salary_range[1])}
                </div>
                <div className="flex items-center gap-1.5">
                    <Briefcase size={14} className="text-slate-400" />
                    {job.experience_required}
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    {job.posted_date || 'Recently'}
                </div>
            </div>

            <div className={`flex flex-wrap gap-2 mt-2 ${listView ? 'max-w-xs justify-end' : ''}`}>
                {job.required_skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                        {skill}
                    </span>
                ))}
                {job.required_skills.length > 3 && (
                    <span className="px-2 py-1 bg-slate-50 text-slate-400 text-xs rounded-md">
                        +{job.required_skills.length - 3}
                    </span>
                )}
            </div>
        </div>
    );
};
