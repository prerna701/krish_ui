import React from 'react';
import { treatmentsData } from '../../data/treatmentsData';

interface TreatmentsPreviewProps {
    onSelect: (id: string) => void;
    onViewAll: () => void;
}

const TreatmentsPreview: React.FC<TreatmentsPreviewProps> = ({ onSelect, onViewAll }) => {
    // Convert to array and filter out any potential nulls
    const treatments = Object.values(treatmentsData || {}).filter(t => t && t.id);

    return (
        <section className="py-24 bg-[#0D1023] relative">
            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-10 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-[#D4AF37]/30"></div>
                        <span className="text-[#D4AF37] tracking-[0.8em] uppercase text-[10px] font-bold">The Collection</span>
                        <div className="h-px w-12 bg-[#D4AF37]/30"></div>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-aurum font-bold text-white tracking-tight">
                        Signature <span className="text-[#D4AF37] italic">Treatments</span>
                    </h2>
                    <p className="text-white/40 text-[10px] md:text-sm font-sans tracking-[0.2em] md:tracking-widest max-w-xl mx-auto uppercase">
                        A clinical gallery of cellular rejuvenation Rituals
                    </p>
                </div>

                {/* Treatment Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 2xl:gap-16">
                    {treatments.map((treatment) => (
                        <div
                            key={treatment.id}
                            onClick={() => onSelect(treatment.id)}
                            className="group flex flex-col gap-6 cursor-pointer"
                        >
                            {/* Heading - Outside and Top */}
                            <h4 className="text-white text-xl 2xl:text-2xl font-aurum font-bold tracking-tight text-center group-hover:text-[#D4AF37] transition-colors duration-500">
                                {treatment.title}
                            </h4>

                            {/* Inner Image Container with Border */}
                            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-2 border-white/5 group-hover:border-[#D4AF37]/40 transition-all duration-700 shadow-2xl bg-black/40">
                                <img
                                    src={treatment.image}
                                    alt={treatment.title}
                                    className="w-full h-full object-cover opacity-100 transform scale-100 group-hover:scale-105 transition-all duration-700"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 z-40">
                                    <div className="bg-[#D4AF37] text-black px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(212,175,55,0.3)] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                        Explore Ritual
                                    </div>
                                </div>

                                {/* Subtle inner shadow for depth */}
                                <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] pointer-events-none"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="mt-20 flex justify-center relative z-50">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onViewAll();
                        }}
                        className="group relative px-10 py-4 bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#D4AF37] rounded-full transition-all duration-500 overflow-hidden"
                    >
                        <span className="relative z-10 font-bold tracking-widest text-sm flex items-center gap-3">
                            VIEW ALL RITUALS
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">east</span>
                        </span>
                        <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                        <style>{`
                            button:hover span { color: black !important; }
                        `}</style>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TreatmentsPreview;
