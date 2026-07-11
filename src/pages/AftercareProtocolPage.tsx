import React, { memo } from 'react';
import { useParams } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import TreatmentSubPageLayout from '../components/ui/TreatmentSubPageLayout';

const AftercareProtocolPage: React.FC = memo(() => {
    const { id } = useParams<{ id: string }>();
    const treatment = id ? treatmentsData[id] : null;

    if (!treatment) return null; // Handled by Layout

    return (
        <TreatmentSubPageLayout
            title="Aftercare Protocol"
            subtitle="Preservation"
            description="The ritual doesn't end when you leave the clinic. Follow these curated instructions to protect your investment and optimize cellular healing."
            ctaText="Proceed to Booking"
        >
            <div className="bg-white rounded-[4rem] p-10 md:p-20 border border-[#D3A121]/15 shadow-2xl relative overflow-hidden">
                {/* Background Detail */}
                <div className="absolute -top-24 -right-24 size-64 bg-[#D3A121]/5 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-6 mb-12 border-b border-[#D3A121]/10 pb-8">
                        <div className="size-16 rounded-2xl bg-[#D3A121] flex items-center justify-center shadow-lg shadow-[#D3A121]/20">
                            <span className="material-symbols-outlined text-black text-3xl font-bold">verified_user</span>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#1a1a1a]">Clinical Recommendations</h2>
                            <p className="text-[#1a1a1a]/40 text-xs uppercase tracking-widest font-bold">Standard Post-Treatment Care</p>
                        </div>
                    </div>

                    <ul className="grid grid-cols-1 gap-8">
                        {treatment.aftercare.map((tip, idx) => (
                            <li key={idx} className="flex gap-6 items-start group">
                                <div className="size-8 rounded-full bg-[#D3A121]/10 flex items-center justify-center shrink-0 mt-1 transition-all group-hover:bg-[#D3A121]">
                                    <span className="material-symbols-outlined text-[#D3A121] text-lg group-hover:text-black">check</span>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[#1a1a1a] text-lg font-medium leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                                        {tip}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-16 bg-[#FAF4E4] p-8 rounded-3xl border border-[#D3A121]/20 shadow-inner">
                        <h3 className="text-[#4e4400] font-bold text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg animate-bounce duration-[2000ms]">lightbulb</span>
                            Expert Tip
                        </h3>
                        <p className="text-[#4e4400]/80 text-sm md:text-base leading-relaxed italic">
                            For maximum results, combine this protocol with a silk pillowcase and avoid direct UV exposure for the next 72 hours. Your skin is in a heightened state of absorption.
                        </p>
                    </div>
                </div>
            </div>
        </TreatmentSubPageLayout>
    );
});

AftercareProtocolPage.displayName = "AftercareProtocolPage";

export default AftercareProtocolPage;
