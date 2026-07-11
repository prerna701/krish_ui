import React, { memo } from 'react';
import { UI_STRINGS } from '../../constants/uiContent';

const AboutUsSection: React.FC = memo(() => {
    const { aboutSection } = UI_STRINGS;

    return (
        <section className="bg-[#FDFBF0] py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-20">

                {/* Right Side: Text Content */}
                <div className="w-full lg:w-1/2 space-y-10 animate-fade-in-right">
                    <div className="space-y-3">
                        <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[4px] block">
                            {aboutSection.tagline}
                        </span>
                        <h2 className="text-[#020617] text-4xl md:text-6xl font-serif font-bold leading-tight relative">
                            {aboutSection.titlePrefix} <br />
                            <span className="text-[#D4AF37] italic">{aboutSection.titleSuffix}</span>
                            {/* Golden Underline Accent */}
                            <span className="block w-24 h-1 bg-[#D4AF37] mt-6 rounded-full"></span>
                        </h2>
                    </div>

                    <div className="text-gray-700 text-base md:text-lg space-y-6 leading-relaxed font-light">
                        {aboutSection.paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                        ))}
                    </div>

                    {/* Premium Button */}
                    <button className="group relative inline-flex items-center px-12 py-5 bg-[#020617] text-[#white] font-bold uppercase tracking-[3px] text-[10px] rounded-full overflow-hidden transition-all hover:pr-14 shadow-2xl hover:bg-[#D4AF37] hover:text-[#020617]">
                        <span className="relative z-10">{aboutSection.buttonText}</span>
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </button>
                </div>

                {/* Left Side: Image Grid with Experience Badge */}
                <div className="w-full lg:w-1/2 relative animate-fade-in-left">
                    <div className="grid grid-cols-2 gap-4 md:gap-8 relative">

                        {/* Image 1 - Top Left */}
                        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform hover:-rotate-2 transition-all duration-700 border-4 border-white/50">
                            <img
                                src={aboutSection.images[0]}
                                alt="Clinic Treatment"
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 hover:scale-110 transition-all duration-1000"
                            />
                        </div>

                        {/* Image 2 - Top Right */}
                        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform translate-y-12 hover:rotate-2 transition-all duration-700 border-4 border-white/50">
                            <img
                                src={aboutSection.images[1]}
                                alt="Patient Care"
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 hover:scale-110 transition-all duration-1000"
                            />
                        </div>

                        {/* Image 3 - Bottom Left */}
                        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform hover:rotate-2 transition-all duration-700 border-4 border-white/50">
                            <img
                                src={aboutSection.images[2]}
                                alt="Laser Technology"
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 hover:scale-110 transition-all duration-1000"
                            />
                        </div>

                        {/* Image 4 - Bottom Right */}
                        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform translate-y-12 hover:-rotate-2 transition-all duration-700 border-4 border-white/50">
                            <img
                                src={aboutSection.images[3]}
                                alt="Dermatology Consultation"
                                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 hover:scale-110 transition-all duration-1000"
                            />
                        </div>

                        {/* Experience Badge */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 md:w-52 md:h-52 bg-[#020617] rounded-full border-[6px] border-[#FDFBF0] flex flex-col items-center justify-center text-center shadow-[0_20px_60px_rgba(0,0,0,0.3)] z-50">
                            <div className="absolute inset-0 rounded-full border border-[#D4AF37]/30 animate-ping"></div>
                            <span className="text-[#D4AF37] text-4xl md:text-6xl font-serif font-bold relative z-10">{aboutSection.badge}</span>
                            <span className="text-[#F5F5DC] text-[9px] md:text-[11px] uppercase tracking-[3px] font-bold relative z-10 leading-tight">
                                {aboutSection.badgeLabel.split(' ').join(' <br /> ')}
                            </span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
});

AboutUsSection.displayName = "AboutUsSection";

export default AboutUsSection;
