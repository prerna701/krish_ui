import React, { useMemo, useState } from 'react';
import GlossyButton from './GlossyButton';
import { useBeforeAfterCases } from '../../hooks/useBeforeAfterCases';

interface BeforeAfterProps {
    onViewAll?: () => void;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ onViewAll }) => {
    const { cases, loading } = useBeforeAfterCases();
    const [showAll, setShowAll] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string>('All');

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(cases.map((c) => (c.category || 'General').trim() || 'General'))).filter(Boolean);
        return ['All', ...uniqueCategories];
    }, [cases]);

    const filteredCases = useMemo(() => {
        if (activeCategory === 'All') return cases;
        return cases.filter((c) => (c.category || 'General').trim() === activeCategory);
    }, [cases, activeCategory]);

    const displayedCases = useMemo(() => {
        return showAll ? filteredCases : filteredCases.slice(0, 6);
    }, [filteredCases, showAll]);

    const handleViewAll = () => {
        if (onViewAll && !showAll) {
            onViewAll();
        }
        setShowAll(!showAll);
    };

    return (
        <section className="w-full bg-gradient-to-br from-[#f4ebdf] via-[#e9d9c0] to-[#d8a87c] px-6 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto flex max-w-7xl flex-col items-center">
                <div className="mb-10 max-w-2xl text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#7a4b24]">Transformations</p>
                    <h2 className="text-3xl font-bold text-[#111111] sm:text-4xl">Before &amp; After results</h2>
                    <p className="mt-3 text-sm leading-7 text-[#4b4b4b] sm:text-base">
                        Browse real outcomes by treatment category and explore how each case was documented.
                    </p>
                </div>

                {categories.length > 1 && (
                    <div className="mb-10 flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => {
                                    setActiveCategory(cat);
                                    setShowAll(false);
                                }}
                                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                                    activeCategory === cat
                                        ? 'border-[#111111] bg-[#111111] text-white shadow-lg'
                                        : 'border-[#111111]/10 bg-white/70 text-[#111111] hover:bg-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {loading ? (
                        <div className="col-span-full rounded-3xl border border-[#111111]/10 bg-white/70 px-8 py-12 text-center text-[#555]">
                            Loading results...
                        </div>
                    ) : filteredCases.length === 0 ? (
                        <div className="col-span-full rounded-3xl border border-[#111111]/10 bg-white/70 px-8 py-12 text-center text-[#555]">
                            No cases available in this category yet.
                        </div>
                    ) : (
                        displayedCases.map((c) => (
                            <article
                                key={c._id || c.label}
                                className="rounded-[28px] border border-[#111111]/10 bg-white p-4 shadow-[0_16px_50px_rgba(0,0,0,0.08)]"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7a4b24]">
                                        {c.category || 'General'}
                                    </span>
                                    <span className="rounded-full bg-[#f5e7d8] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a4b24]">
                                        Featured
                                    </span>
                                </div>

                                <p className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#111111]">
                                    {c.label}
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="overflow-hidden rounded-2xl">
                                        <div className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7a4b24]">
                                            Before
                                        </div>
                                        <img
                                            src={c.before}
                                            alt={`${c.label} before`}
                                            className="h-44 w-full object-cover"
                                        />
                                    </div>

                                    <div className="overflow-hidden rounded-2xl">
                                        <div className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7a4b24]">
                                            After
                                        </div>
                                        <img
                                            src={c.after}
                                            alt={`${c.label} after`}
                                            className="h-44 w-full object-cover"
                                        />
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>

                {filteredCases.length > 6 && (
                    <div className="mt-10 flex justify-center">
                        <GlossyButton onClick={handleViewAll}>
                            {showAll ? 'SHOW LESS' : 'VIEW ALL RESULTS'}
                        </GlossyButton>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BeforeAfter;
