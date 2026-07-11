import React, { memo } from 'react';
import { useParams } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import TreatmentSubPageLayout from '../components/ui/TreatmentSubPageLayout';

const RitualBenefitsPage: React.FC = memo(() => {
    const { id } = useParams<{ id: string }>();
    const treatment = id ? treatmentsData[id] : null;

    if (!treatment) return null; // Handled by Layout

    return (
        <TreatmentSubPageLayout
            title="Ritual Benefits"
            subtitle="The Transformation"
            description="Beyond aesthetics, our rituals are engineered to rewire skin health at a cellular level, delivering both immediate radiance and long-term structural integrity."
            ctaText="Book Your Transformation"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {treatment.benefits.map((benefit, idx) => (
                    <div
                        key={idx}
                        className="group bg-white p-10 rounded-[3rem] border border-[#D3A121]/10 hover:border-[#D3A121] transition-all duration-700 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_100px_rgba(211,161,33,0.15)] flex flex-col items-center text-center"
                    >
                        <div className="size-20 rounded-full bg-[#D3A121]/10 flex items-center justify-center mb-8 group-hover:bg-[#D3A121] transition-all duration-700">
                            <span className="material-symbols-outlined text-[#D3A121] text-4xl group-hover:text-black group-hover:scale-110 transition-all duration-700">
                                {benefit.icon}
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4 tracking-tight">{benefit.title}</h2>
                        <p className="text-[#1a1a1a]/70 text-base leading-relaxed font-light">
                            {benefit.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Science Overlay */}
            <div className="mt-24 bg-[#0D1023] rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-3xl">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D3A121]/10 to-transparent"></div>
                <div className="relative z-10 max-w-2xl">
                    <span className="text-[#D3A121] text-xs font-bold uppercase tracking-[0.4em] mb-4 block animate-pulse">Clinical Efficacy</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">Scientifically proven, <br /><span className="text-[#D3A121] italic text-4xl leading-tight">Artistically delivered.</span></h2>
                    <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                        <div>
                            <p className="text-[#D3A121] text-3xl font-bold mb-1">98%</p>
                            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Texture Improvement</p>
                        </div>
                        <div>
                            <p className="text-[#D3A121] text-3xl font-bold mb-1">24Hr</p>
                            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Hydration Retention</p>
                        </div>
                    </div>
                </div>
            </div>
        </TreatmentSubPageLayout>
    );
});

RitualBenefitsPage.displayName = "RitualBenefitsPage";

export default RitualBenefitsPage;
