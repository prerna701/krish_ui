import React, { useState, useMemo, memo } from "react";
import { useSEO } from "../hooks/useSEO";
import { useNavigate } from "react-router-dom";
import type { CategoryGroup } from "../data/resultsData";
import { globalResultsData } from "../data/resultsData";

const BeforeAfterPage: React.FC = memo(() => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<string>("all");

    useSEO({
        title: "Clinical Transformations - Real Results",
        description: "Explore real skin transformation results from KRISHI Skin Clinic, categorized by ritual type."
    });

    const displayedData = useMemo(() => {
        if (filter === "all") return globalResultsData;
        return globalResultsData.filter(group => group.id === filter);
    }, [filter]);

    return (
        <section className="min-h-screen bg-[#FAF4E4] pt-32 pb-24 font-sans selection:bg-primary/30">
            {/* Standardized Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D1023] h-16 flex items-center px-6 border-b border-white/5 shadow-2xl backdrop-blur-md bg-opacity-95">
                <button
                    onClick={() => navigate(-1)}
                    className="text-white flex items-center gap-2 hover:text-[#D3A121] transition-all group"
                >
                    <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Return to Rituals</span>
                </button>
                <div className="flex-1 flex justify-center hidden md:flex">
                    <h1 className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#D3A121]">
                        CLINICAL <span className="text-white/20 font-light ml-1">CASE STUDIES</span>
                    </h1>
                </div>
                <div className="w-[120px] md:w-8"></div>
            </header>

            <div className="max-w-7xl mx-auto px-6">
                {/* Header Information */}
                <div className="text-center mb-20 space-y-6 animate-fade-in-up">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-[#D3A121]/20"></div>
                        <span className="text-[#D3A121] tracking-[0.8em] uppercase text-[10px] font-bold">The Evidence</span>
                        <div className="h-px w-12 bg-[#D3A121]/20"></div>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-bold text-[#1a1a1a] tracking-tight leading-tight">
                        Real Skin <span className="text-[#D3A121] italic">Transformations</span>
                    </h1>

                    {/* Filter Dropdown */}
                    <div className="pt-8 flex flex-col items-center gap-4">
                        <p className="text-[#1a1a1a]/40 text-[9px] uppercase tracking-[0.3em] font-bold">Filter by Category</p>
                        <div className="relative inline-block w-full max-w-xs">
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full bg-white border-2 border-[#D3A121]/20 rounded-2xl px-6 py-4 text-[#1a1a1a] font-bold appearance-none cursor-pointer focus:outline-none focus:border-[#D3A121] transition-all shadow-lg text-sm"
                            >
                                <option value="all">View All Global Results</option>
                                {globalResultsData.map(group => (
                                    <option key={group.id} value={group.id}>{group.name}</option>
                                ))}
                            </select>
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#D3A121]">
                                <span className="material-symbols-outlined">expand_more</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Categories & Results */}
                <div className="space-y-32">
                    {displayedData.map((category: CategoryGroup) => (
                        <div key={category.id} className="animate-fade-in-up delay-100">
                            {/* Category Title Row */}
                            <div className="flex items-center gap-6 mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] whitespace-nowrap tracking-tight">{category.name}</h2>
                                <div className="h-px flex-1 bg-gradient-to-r from-[#D3A121]/40 to-transparent"></div>
                                <span className="text-[#D3A121] text-[10px] font-bold uppercase tracking-[0.3em] hidden sm:block">
                                    {category.results.length} Cases Documented
                                </span>
                            </div>

                            {/* Row Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                                {category.results.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="group bg-white p-6 rounded-[2.5rem] border border-[#D3A121]/10 hover:border-[#D3A121]/40 transition-all duration-700 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_80px_rgba(211,161,33,0.1)]"
                                    >
                                        <p className="text-center font-bold text-xs uppercase tracking-[0.2em] mb-6 text-[#1a1a1a]/70 group-hover:text-[#D3A121] transition-colors">
                                            {item.label}
                                        </p>

                                        <div className="flex gap-2">
                                            {/* Before */}
                                            <div className="flex-1 relative rounded-2xl overflow-hidden aspect-[4/5]">
                                                <img
                                                    src={item.before}
                                                    alt={`${item.label} before`}
                                                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                                                />
                                                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md">
                                                    <span className="text-[7px] text-white font-bold uppercase tracking-widest leading-none">Before</span>
                                                </div>
                                            </div>

                                            {/* Vertical Divider */}
                                            <div className="w-px bg-[#D3A121]/10 my-4"></div>

                                            {/* After */}
                                            <div className="flex-1 relative rounded-2xl overflow-hidden aspect-[4/5]">
                                                <img
                                                    src={item.after}
                                                    alt={`${item.label} after`}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                                />
                                                <div className="absolute top-3 right-3 bg-[#D3A121] px-2 py-1 rounded-md shadow-md">
                                                    <span className="text-[7px] text-black font-bold uppercase tracking-widest leading-none">After</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Professional Note */}
                <div className="mt-40 text-center animate-fade-in-up delay-500 bg-[#0D1023] p-16 rounded-[4rem] border border-white/5 mx-auto max-w-4xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#D3A121]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <span className="material-symbols-outlined text-[#D3A121] text-4xl mb-6">workspace_premium</span>
                    <h3 className="text-white text-2xl font-bold mb-4 tracking-tight">Your Skin is Next</h3>
                    <p className="text-white/40 text-sm leading-relaxed max-w-xl mx-auto italic font-light">
                        "Real beauty is a science. Every transformation documented here is a result of precise clinical methodology and skin dedication."
                    </p>
                    <div className="pt-10">
                        <button
                            onClick={() => navigate('/treatments')}
                            className="btn-85 px-12"
                        >
                            Start your ritual
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
});

BeforeAfterPage.displayName = "BeforeAfterPage";

export default BeforeAfterPage;
