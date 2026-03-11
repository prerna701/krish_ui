import React from 'react';
import { treatmentsData } from '../data/treatmentsData';

interface TreatmentsPreviewProps {
    onSelect: (id: string) => void;
    onViewAll: () => void;
}

const TreatmentsPreview: React.FC<TreatmentsPreviewProps> = ({ onSelect, onViewAll }) => {
    const treatments = Object.values(treatmentsData); // Show all treatments for better scalability

    return (
        <section className="py-32 bg-background-dark relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-10 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-24 space-y-6">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-primary/30"></div>
                        <span className="text-primary tracking-[0.8em] uppercase text-[10px] 2xl:text-xs font-bold">The Collection</span>
                        <div className="h-px w-12 bg-primary/30"></div>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-aurum font-light text-white tracking-tight">
                        Signature <span className="text-primary italic">Treatments</span>
                    </h2>
                    <p className="text-white/40 text-sm font-sans font-light tracking-widest max-w-xl mx-auto uppercase">
                        A clinical gallery of cellular rejuvenation Rituals
                    </p>
                </div>

                {/* Treatment Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 2xl:gap-10">
                    {treatments.map((treatment, index) => (
                        <div 
                            key={treatment.id}
                            onClick={() => onSelect(treatment.id)}
                            className="group relative h-[360px] 2xl:h-[440px] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards"
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            {/* Background Image Container */}
                            <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-black">
                                <img 
                                    src={treatment.image} 
                                    alt={treatment.title} 
                                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[2000ms] ease-out opacity-70 group-hover:opacity-100"
                                />
                                {/* Deep luxurious gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-700"></div>
                            </div>

                            {/* Glowing Border effect */}
                            <div className="absolute inset-0 border-[1.5px] border-white/5 rounded-[2rem] group-hover:border-primary/50 transition-colors duration-700 z-20 pointer-events-none mix-blend-overlay"></div>

                            {/* Content Panel */}
                            <div className="absolute inset-0 p-4 2xl:p-5 z-30 flex flex-col justify-end">
                                {/* Hidden Top Details - Revealed on Hover */}
                                <div className="flex-1 flex flex-col justify-start pt-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                     <span className="self-end px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[10px] 2xl:text-xs uppercase tracking-[0.3em] font-medium shadow-[0_5px_15px_rgba(0,0,0,0.2)]">
                                         {treatment.duration}
                                     </span>
                                </div>

                                {/* Persistent Bottom Glassmorphic Card */}
                                <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-5 2xl:p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] group-hover:shadow-[0_0_50px_rgba(212,175,55,0.15)] relative overflow-hidden">
                                    {/* Glossy highlight */}
                                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                                    <span className="text-primary tracking-[0.4em] text-[8px] 2xl:text-[9px] font-bold uppercase mb-1.5 block font-sans drop-shadow-md">
                                        {treatment.subtitle}
                                    </span>
                                    <h4 className="text-white text-xl 2xl:text-2xl font-aurum font-bold mb-2 tracking-tight group-hover:text-primary transition-colors drop-shadow-xl">
                                        {treatment.title}
                                    </h4>
                                    
                                    <p className="text-white/60 text-[10px] 2xl:text-xs font-light leading-relaxed mb-4 line-clamp-2">
                                        {treatment.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                        <div>
                                             <span className="text-white/40 text-[9px] 2xl:text-[10px] uppercase tracking-widest block mb-1 font-bold">Pricing</span>
                                             <span className="text-white text-base 2xl:text-lg font-aurum font-bold flex items-center gap-1">
                                                 <span className="text-primary text-sm 2xl:text-base">$</span>{treatment.price}
                                             </span>
                                        </div>
                                        
                                        {/* Dynamic Arrow Button */}
                                        <div className="size-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                                             <span className="material-symbols-outlined text-primary group-hover:text-black transition-colors text-xl group-hover:-rotate-45 duration-500">
                                                 arrow_forward
                                             </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Optional Footer Action */}
                <div className="mt-20 flex justify-center">
                    <button 
                        onClick={onViewAll}
                        className="group flex items-center gap-4 text-white/50 hover:text-primary transition-all duration-500"
                    >
                        <span className="text-[10px] uppercase font-bold tracking-[0.6em] border-b border-white/10 pb-1 group-hover:border-primary/50 transition-all">Explore All Rituals</span>
                        <div className="size-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary/40 group-hover:bg-primary/5 transition-all">
                             <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">east</span>
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TreatmentsPreview;
