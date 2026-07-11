import React, { memo } from 'react';
import { useParams } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import TreatmentSubPageLayout from '../components/ui/TreatmentSubPageLayout';

const RitualProcessPage: React.FC = memo(() => {
    const { id } = useParams<{ id: string }>();
    const treatment = id ? treatmentsData[id] : null;

    if (!treatment) return null; // Handled by Layout

    return (
        <TreatmentSubPageLayout
            title="Ritual Process"
            subtitle="The Methodology"
            description="A clinical fusion of ancient wisdom and modern skincare science, meticulously applied step-by-step for cellular transformation."
        >
            <div className="space-y-12">
                {treatment.process.map((item, idx) => (
                    <div
                        key={idx}
                        className="group flex flex-col md:flex-row gap-8 items-center bg-white p-8 md:p-12 rounded-[2.5rem] border border-[#D3A121]/10 hover:border-[#D3A121]/30 transition-all duration-700 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_80px_rgba(211,161,33,0.1)]"
                    >
                        <div className="w-full md:w-1/2 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="size-14 rounded-full bg-[#D3A121]/10 flex items-center justify-center font-bold text-lg text-[#D3A121] group-hover:bg-[#D3A121] group-hover:text-black transition-all duration-500">
                                    {String(idx + 1).padStart(2, '0')}
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] tracking-tight">{item.title}</h2>
                            </div>
                            <p className="text-[#1a1a1a]/70 text-base md:text-lg leading-relaxed font-light">
                                {item.description}
                            </p>
                            <div className="pt-4 border-t border-[#D3A121]/10">
                                <ul className="grid grid-cols-1 gap-3">
                                    <li className="flex items-center gap-3 text-[11px] md:text-xs text-[#1a1a1a]/50 uppercase tracking-widest font-bold">
                                        <span className="size-1.5 rounded-full bg-[#D3A121]"></span>
                                        Scientific Application
                                    </li>
                                    <li className="flex items-center gap-3 text-[11px] md:text-xs text-[#1a1a1a]/50 uppercase tracking-widest font-bold">
                                        <span className="size-1.5 rounded-full bg-[#D3A121]"></span>
                                        Advanced Skin Technology
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-2xl relative">
                            <img
                                src={`https://images.unsplash.com/photo-${1600000000000 + idx * 1000000}?auto=format&fit=crop&q=80&w=800`}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-[#D3A121]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        </div>
                    </div>
                ))}
            </div>
        </TreatmentSubPageLayout>
    );
});

RitualProcessPage.displayName = "RitualProcessPage";

export default RitualProcessPage;
