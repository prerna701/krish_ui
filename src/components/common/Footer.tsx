

const Footer = () => {
    return (
        <>
            {/* THINNER GOLDEN STRIP (1px thickness for elegance) */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_10px_#D4AF37]"></div>

            <footer className="relative bg-[#020617] pt-0">

                {/* Thick Golden Curved Line */}
                <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
                    <svg className="relative block w-[calc(110%+1.3px)] h-[40px] md:h-[80px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.32,37.5,105.6,30.77,215.54,34.81,324,10.15,61.42-14,120.48-43.06,192.88-51.27V0Z" fill="#D4AF37"></path>
                    </svg>
                </div>

                <div className="container mx-auto px-6 pt-24 md:pt-36 pb-10">
                    {/* NOW 4 COLUMNS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#D4AF37]/10 pb-12 text-center sm:text-left">

                        {/* Col 1: Brand */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-serif font-bold text-[#D4AF37] tracking-[4px] uppercase">
                                LUXE<span className="text-[#F5F5DC]">AURA</span>
                            </h3>
                            <p className="text-[#F5F5DC]/50 text-xs leading-relaxed">
                                Artisanal digital experiences where every pixel is treated like gold.
                            </p>
                        </div>

                        {/* Col 2: Navigation */}
                        <div className="space-y-4">
                            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-[10px]">Directory</h4>
                            <nav className="flex flex-col space-y-2 text-xs text-[#F5F5DC]/70">
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ The Atelier</a>
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ Our Philosophy</a>
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ Bespoke Works</a>
                            </nav>
                        </div>

                        {/* Col 3: Services (NEW COLUMN) */}
                        <div className="space-y-4">
                            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-[10px]">Specialties</h4>
                            <nav className="flex flex-col space-y-2 text-xs text-[#F5F5DC]/70">
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ Brand Identity</a>
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ UI/UX Curation</a>
                                <a href="#" className="hover:text-[#D4AF37] transition-colors">✦ Digital Strategy</a>
                            </nav>
                        </div>

                        {/* Col 4: Contact */}
                        <div className="space-y-4">
                            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-[10px]">Liaison</h4>
                            <p className="text-[#F5F5DC]/60 text-xs">concierge@luxeaura.com</p>
                            <div className="flex justify-center sm:justify-start space-x-4 text-[#D4AF37] text-sm">
                                <span className="hover:text-[#F5F5DC] cursor-pointer">Instagram</span>
                                <span className="hover:text-[#F5F5DC] cursor-pointer">LinkedIn</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-between items-center text-[9px] tracking-[3px] text-[#F5F5DC]/30 uppercase">
                        <p>© 2024 LUXE AURA</p>
                        <p className="hidden md:block">Elegance in every interaction</p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
