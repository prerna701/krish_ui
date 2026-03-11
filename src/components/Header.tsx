import React, { useState } from 'react';

interface HeaderProps {
    onNavigate?: (path: string, treatmentId?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState<'collections' | 'treatments' | null>(null);

    const navLinks = [
        { name: 'Shop All', href: '#', type: 'link' },
        { 
            name: 'Collections', 
            id: 'collections',
            items: ['Celestial Gold', 'Lunar Essence', 'Solar Radiance']
        },
        {
            name: 'Skin Treatments',
            id: 'treatments',
            path: 'treatments-list',
            items: [
                { name: 'Korean Facials', path: 'skin-treatments', id: 'korean-facials' },
                { name: 'Acne Treatment', path: 'skin-treatments', id: 'acne-treatment' },
                { name: 'Hydra Facials', path: 'skin-treatments', id: 'hydra-facials' },
                { name: 'Hyperpigmentation', path: 'skin-treatments', id: 'hyperpigmentation' }
            ]
        },

        { name: 'Rituals', href: '#', type: 'link' },
        { name: 'About', href: '#', type: 'link' },
    ];

    const handleNavigation = (path: string, treatmentId?: string) => {
        if (onNavigate && path !== '#') {
            onNavigate(path, treatmentId);
            setIsDropdownOpen(null);
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full h-24 z-50 bg-[#0A0A0A] border-b border-white/5 transition-all duration-300 shadow-2xl">
            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-10 h-24 flex items-center justify-between">
                
                {/* Logo Section (Left on Mobile, Center on Desktop) */}
                <div 
                    onClick={() => handleNavigation('home')}
                    className="flex flex-col items-center flex-none cursor-pointer group"
                >
                    <h1 className="text-2xl md:text-3xl font-nanito font-light tracking-[0.1em] text-primary transition-all group-hover:tracking-[0.5em] duration-500">
                        DRoyalCore
                    </h1>
                  
                </div>

                {/* Center Navigation */}
                <nav className="hidden lg:flex items-center gap-12 flex-1 justify-center ml-12">
                    {navLinks.map((link) => (
                        <div 
                            key={link.name} 
                            className="relative group h-24 flex items-center"
                            onMouseEnter={() => link.id && setIsDropdownOpen(link.id as any)}
                            onMouseLeave={() => setIsDropdownOpen(null)}
                        >
                            <a 
                                href={link.href || '#'} 
                                onClick={(e) => { 
                                    e.preventDefault(); 
                                    if (link.path) handleNavigation(link.path);
                                    else if (!link.id && link.href) handleNavigation(link.href); 
                                }}
                                className="text-[10px] 2xl:text-[11px] uppercase tracking-[0.3em] font-sans font-medium hover:text-primary transition-colors flex items-center gap-2"
                            >

                                {link.name}
                                {link.id && <span className="material-symbols-outlined text-sm leading-none opacity-40">expand_more</span>}
                            </a>
                            
                            {link.id && isDropdownOpen === link.id && (
                                <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-64 bg-background-dark/95 border border-white/10 shadow-3xl py-8 animate-in fade-in slide-in-from-top-2 duration-300 backdrop-blur-md">
                                    <div className="space-y-2">
                                        {link.items?.map((item: any) => (
                                            <button 
                                                key={typeof item === 'string' ? item : item.name} 
                                                onClick={() => handleNavigation(typeof item === 'string' ? '#' : item.path, typeof item === 'string' ? undefined : item.id)}
                                                className="w-full text-left px-10 py-3 text-[9px] uppercase tracking-[0.4em] text-white/40 hover:bg-primary/5 hover:text-primary transition-all border-l-2 border-transparent hover:border-primary"
                                            >
                                                {typeof item === 'string' ? item : item.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-8 ml-4 border-l border-white/10 pl-10 hidden md:flex">
                    <button className="hover:text-primary transition-all duration-300 hover:scale-110">
                        <span className="material-symbols-outlined text-xl font-light">search</span>
                    </button>
                    <button className="relative hover:text-primary transition-all duration-300 hover:scale-110">
                        <span className="material-symbols-outlined text-xl font-light">shopping_bag</span>
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-background-dark scale-90">2</span>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="lg:hidden hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-2xl">menu</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
