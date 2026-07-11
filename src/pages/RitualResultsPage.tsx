import React, { memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import TreatmentSubPageLayout from '../components/ui/TreatmentSubPageLayout';

const RitualResultsPage: React.FC = memo(() => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const treatment = id ? treatmentsData[id] : null;

    if (!treatment) return null; // Handled by Layout

    return (
        <TreatmentSubPageLayout
            title="Ritual Results"
            subtitle="The Evidence"
            description="Real-life transformations documented at KRISHI Skin Clinic. Every case represents a customized journey towards skin excellence."
            ctaText="Reserve My Transformation"
        >
            <div className="space-y-16">
                {treatment.results.map((item, idx) => (
                    <div
                        key={idx}
                        className="animate-fade-in-up"
                        style={{ animationDelay: `${idx * 200}ms` }}
                    >
                        <div className="text-center mb-10">
                            <span className="text-[#D3A121] text-[10px] font-bold uppercase tracking-[0.4em] mb-2 block">{treatment.title}</span>
                            <h2 className="text-2xl font-bold text-[#1a1a1a] tracking-tight">{item.label}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-white p-4 rounded-[3rem] border border-[#D3A121]/10 shadow-[0_20px_60px_rgba(0,0,0,0.03)] overflow-hidden">
                            {/* Before */}
                            <div className="relative group overflow-hidden rounded-l-[2rem] md:rounded-r-none">
                                <img
                                    src={item.before}
                                    alt="Before treatment"
                                    className="w-full h-[400px] object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full">
                                    <span className="text-white text-[10px] font-bold uppercase tracking-widest">Before Ritual</span>
                                </div>
                            </div>

                            {/* After */}
                            <div className="relative group overflow-hidden rounded-r-[2rem] md:rounded-l-none border-l-[1px] border-[#D3A121]/5">
                                <img
                                    src={item.after}
                                    alt="After treatment"
                                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-all duration-1000"
                                />
                                <div className="absolute top-6 right-6 bg-[#D3A121] px-4 py-1.5 rounded-full shadow-lg shadow-[#D3A121]/20">
                                    <span className="text-black text-[10px] font-bold uppercase tracking-widest">After Ritual</span>
                                </div>
                                <div className="absolute bottom-6 right-6 flex items-center gap-2">
                                    <div className="size-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                                        <span className="material-symbols-outlined text-white text-sm">verified</span>
                                    </div>
                                    <span className="text-white text-[9px] font-medium uppercase tracking-widest text-shadow">Guaranteed Excellence</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center">
                            <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#D3A121]/30 to-transparent"></div>
                        </div>
                    </div>
                ))}

                {treatment.results.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-[3rem] border border-[#D3A121]/5 italic text-[#1a1a1a]/40">
                        Detailed case studies for this specific ritual are currently being curated.
                        Please check back soon for more transformations.
                    </div>
                )}
            </div>

            {/* Scientific Note */}
            <div className="mt-24 p-12 rounded-[3rem] bg-[#0D1023] text-center border border-white/5 space-y-10">
                <div className="space-y-6">
                    <span className="material-symbols-outlined text-[#D3A121] text-4xl">science</span>
                    <p className="text-white/60 text-sm max-w-xl mx-auto leading-relaxed italic">
                        "Individual results may vary based on skin type, lifestyle, and adherence to the prescribed aftercare protocol. Our specialists customize every ritual for your unique biological profile."
                    </p>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col items-center gap-6">
                    <p className="text-[#D3A121] text-[10px] font-bold uppercase tracking-[0.4em]">Curious about other transformations?</p>
                    <button
                        onClick={() => navigate('/results')}
                        className="btn-85 px-12 py-3 grayscale hover:grayscale-0 transition-all text-xs"
                    >
                        <span>View All Clinic Case Studies</span>
                        <span className="material-symbols-outlined ml-2 text-lg">auto_awesome_motion</span>
                    </button>
                </div>
            </div>
        </TreatmentSubPageLayout>
    );
});

RitualResultsPage.displayName = "RitualResultsPage";

export default RitualResultsPage;
