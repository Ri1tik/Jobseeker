import React from 'react';
import { Filter } from 'lucide-react';

interface Filters {
    location: string;
    role: string;
    min_salary: number;
    job_type: string;
}

interface FilterPanelProps {
    filters: Filters;
    setFilters: (f: Filters) => void;
    className?: string;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, setFilters, className = "" }) => {
    const handleChange = (key: keyof Filters, value: any) => {
        setFilters({ ...filters, [key]: value });
    };

    return (
        <div className={`bg-white p-5 rounded-xl border border-slate-200 h-fit ${className}`}>
            <div className="flex items-center gap-2 mb-6">
                <Filter size={20} className="text-primary" />
                <h2 className="font-bold text-slate-800">Filters</h2>
            </div>

            <div className="space-y-6">
                {/* Role Search */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Role / Keywords</label>
                    <input
                        type="text"
                        placeholder="e.g. Backend Developer"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        value={filters.role}
                        onChange={(e) => handleChange('role', e.target.value)}
                    />
                </div>

                {/* Location */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Location</label>
                    <select
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none"
                        value={filters.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                    >
                        <option value="">All Locations</option>
                        <option value="Remote">Remote</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Pune">Pune</option>
                    </select>
                </div>

                {/* Min Salary */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Min Salary: {(filters.min_salary / 100000).toFixed(1)} LPA
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="5000000"
                        step="100000"
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                        value={filters.min_salary}
                        onChange={(e) => handleChange('min_salary', parseInt(e.target.value))}
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>0</span>
                        <span>50L+</span>
                    </div>
                </div>

                {/* Job Type */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Type</label>
                    <div className="flex flex-wrap gap-2">
                        {["Full-time", "Part-time", "Contract"].map(type => (
                            <button
                                key={type}
                                onClick={() => handleChange('job_type', filters.job_type === type ? "" : type)}
                                className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${filters.job_type === type
                                        ? "bg-primary text-white border-primary"
                                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
