import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-ebony border-t border-white/5 py-32 px-10">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-aurum text-primary tracking-[0.3em] mb-8">AURUM</h2>
                        <p className="text-white/40 font-light text-sm max-w-sm leading-8 tracking-wide">
                            Dedicated to the pursuit of cellular longevity through the integration of rare elements and advanced dermal science.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-[10px] uppercase tracking-[0.5em] text-white/20 mb-10 font-bold">Discover</h5>
                        <ul className="space-y-6">
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Collections</a></li>
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Dermal Science</a></li>
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Bespoke Rituals</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-[10px] uppercase tracking-[0.5em] text-white/20 mb-10 font-bold">Experience</h5>
                        <ul className="space-y-6">
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Store Locator</a></li>
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Customer Care</a></li>
                            <li><a href="#" className="text-xs text-white/60 hover:text-primary tracking-widest transition-colors font-medium">Shipping & Returns</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex gap-10">
                        <a href="#" className="text-[10px] uppercase tracking-[0.4em] text-white/30 hover:text-primary transition-colors">Instagram</a>
                        <a href="#" className="text-[10px] uppercase tracking-[0.4em] text-white/30 hover:text-primary transition-colors">Twitter</a>
                        <a href="#" className="text-[10px] uppercase tracking-[0.4em] text-white/30 hover:text-primary transition-colors">LinkedIn</a>
                    </div>
                    <div className="text-white/20 text-[9px] uppercase tracking-[0.6em]">
                        © 2024 The Aurum Collection Heritage
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
