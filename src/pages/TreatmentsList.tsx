import React from 'react';
import { useNavigate } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import { useSEO } from '../hooks/useSEO';

const TreatmentsList: React.FC = () => {
    const navigate = useNavigate();
    const treatments = Object.values(treatmentsData);

    useSEO({
        title: 'Signature Treatments',
        description: 'A clinical gallery of cellular rejuvenation Rituals'
    });

    return (
        <div className="relative min-h-screen lg:h-screen w-full bg-[#0D1023] overflow-y-auto lg:overflow-hidden font-sans flex flex-col pt-0 pb-12">

            {/* Minimal Background Decor */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            {/* Header Content */}
            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-10 relative z-10 text-center mb-4 2xl:mb-8 shrink-0">
                <div className="space-y-4 2xl:space-y-6">
                    <div className="flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-primary/40 text-transparent"></span>
                        <span className="text-primary text-[10px] 2xl:text-xs font-bold tracking-[0.6em] uppercase transition-all duration-700">The Collection</span>
                        <span className="h-px w-12 bg-primary/40 text-transparent"></span>
                    </div>
                    <h1 className="text-white text-5xl md:text-7xl font-aurum font-bold leading-tight tracking-tight max-w-4xl mx-auto">
                        Signature <span className="text-primary italic">Treatments</span>
                    </h1>
                    <p className="text-white/40 text-[10px] md:text-sm font-light uppercase tracking-[0.4em] max-w-2xl mx-auto leading-relaxed">
                        A clinical gallery of cellular rejuvenation Rituals
                    </p>
                </div>
            </div>

            {/* Grid Gallery */}
            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-10 relative z-10 border-t border-white/5 pt-8 2xl:pt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 2xl:gap-8">
                    {treatments.map((treatment, index) => (
                        <div
                            key={treatment.id}
                            onClick={() => navigate(`/treatment/${treatment.id}`)}
                            className="group relative h-[380px] lg:h-[320px] xl:h-[380px] 2xl:h-[480px] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-500"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Background Image Container */}
                            <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-black">
                                <img
                                    src={treatment.image}
                                    alt={treatment.title}
                                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[2000ms] ease-out opacity-100"
                                />
                                {/* Deep luxurious gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-700"></div>
                            </div>

                            {/* Glowing Border effect */}
                            <div className="absolute inset-0 border-[1.5px] border-white/5 rounded-[2rem] group-hover:border-[#6E1CED]/60 transition-colors duration-700 z-20 pointer-events-none mix-blend-overlay"></div>

                            {/* Content Panel */}
                            <div className="absolute inset-0 p-4 2xl:p-5 z-30 flex flex-col justify-end">
                                {/* Hidden Top Details - Revealed on Hover */}
                                <div className="flex-1 flex flex-col justify-start pt-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                    <span className="self-end px-4 py-1.5 rounded-full bg-[#232323] backdrop-blur-md border border-white/20 text-white text-[10px] 2xl:text-xs uppercase tracking-[0.3em] font-medium shadow-[0_5px_15px_rgba(0,0,0,0.2)]">
                                        {treatment.duration}
                                    </span>
                                </div>

                                {/* Persistent Bottom Glassmorphic Card */}
                                <div className="bg-[#232323] backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-5 2xl:p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] group-hover:shadow-[0_0_50px_rgba(110,28,237,0.4)] relative overflow-hidden">
                                    {/* Glossy highlight */}
                                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                                    <span className="text-white/90 tracking-[0.4em] text-[8px] 2xl:text-[9px] font-bold uppercase mb-1.5 block font-sans drop-shadow-md">
                                        {treatment.subtitle}
                                    </span>
                                    <h4 className="text-white text-xl 2xl:text-2xl font-aurum font-bold mb-2 tracking-tight transition-colors drop-shadow-xl">
                                        {treatment.title}
                                    </h4>

                                    <p className="text-white/90 text-[10px] 2xl:text-xs font-light leading-relaxed mb-4 line-clamp-2">
                                        {treatment.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                                        <div>
                                            <span className="text-white/80 text-[9px] 2xl:text-[10px] uppercase tracking-widest block mb-1 font-bold">Pricing</span>
                                            <span className="text-white text-base 2xl:text-lg font-aurum font-bold flex items-center gap-1">
                                                <span className="text-white/90 text-sm 2xl:text-base">$</span>{treatment.price}
                                            </span>
                                        </div>

                                        {/* Dynamic Arrow Button */}
                                        <div className="size-12 rounded-full bg-[#6E1CED]/20 border border-[#6E1CED]/30 flex items-center justify-center group-hover:bg-[#6E1CED] transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(110,28,237,0.6)]">
                                            <span className="material-symbols-outlined text-white transition-colors text-xl group-hover:-rotate-45 duration-500">
                                                arrow_forward
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TreatmentsList;
