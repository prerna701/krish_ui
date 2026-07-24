import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState<'collections' | 'treatments' | null>(null);
    const navigate = useNavigate();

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
            path: '/treatments',
            items: [
                { name: 'Korean Facials', path: '/treatment/korean-facials', id: 'korean-facials' },
                { name: 'Acne Treatment', path: '/treatment/acne-treatment', id: 'acne-treatment' },
                { name: 'Hydra Facials', path: '/treatment/hydra-facials', id: 'hydra-facials' },
                { name: 'Hyperpigmentation', path: '/treatment/hyperpigmentation', id: 'hyperpigmentation' }
            ]
        },

        { name: 'Rituals', href: '#', type: 'link' },
        { name: 'About', href: '#', type: 'link' },
    ];

    const handleNavigation = (path: string) => {
        if (path !== '#') {
            navigate(path);
            setIsDropdownOpen(null);
        }
    };

    return (
        <header className="fixed left-1/2 top-6 z-50 w-[calc(100%-2rem)] max-w-[1104px] -translate-x-1/2 border border-[#5d5030]/70 border-b-[#3a321f] bg-[#120f08]/88 shadow-[0_14px_42px_rgba(0,0,0,0.38)] backdrop-blur-xl transition-all duration-300">
            <div className="mx-auto flex h-[58px] items-center justify-between px-4 md:px-8 lg:px-[98px]">

                {/* Logo Section (Left on Mobile, Center on Desktop) */}
                <div
                    onClick={() => handleNavigation('/')}
                    className="group flex flex-none cursor-pointer flex-col items-start leading-none"
                >
                    <h1 className="font-serif text-2xl font-semibold tracking-normal text-[#d6b35b] transition-colors duration-300 group-hover:text-primary-light md:text-[25px]">
                        DRoyalCore
                    </h1>
                    <span className="mt-1 hidden text-[7px] font-bold uppercase tracking-[0.38em] text-[#cbb56f]/62 md:block">
                        Skin rituals
                    </span>

                </div>

                {/* Center Navigation */}
                <nav className="ml-8 hidden flex-1 items-center justify-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="group relative flex h-[58px] items-center"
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
                                className="relative flex min-h-9 items-center gap-1.5 px-3 text-[8px] font-extrabold uppercase tracking-[0.24em] text-[#d8d0b8]/70 transition-colors duration-300 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-2 focus:ring-offset-[#120f08] 2xl:text-[9px]"
                            >

                                {link.name}
                                {link.id && <span className="material-symbols-outlined text-[13px] leading-none opacity-55 transition-opacity group-hover:opacity-90">expand_more</span>}
                                <span className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-primary/80 transition-transform duration-300 group-hover:scale-x-100" />
                            </a>

                            {link.id && isDropdownOpen === link.id && (
                                <div className="animate-in fade-in slide-in-from-top-2 absolute left-1/2 top-full w-72 -translate-x-1/2 border border-primary/20 bg-[#120f08]/96 py-5 shadow-[0_28px_80px_rgba(0,0,0,0.52)] backdrop-blur-xl duration-300">
                                    <div className="space-y-2">
                                        {link.items?.map((item: any) => (
                                            <button
                                                key={typeof item === 'string' ? item : item.name}
                                                onClick={() => handleNavigation(typeof item === 'string' ? '#' : item.path)}
                                                className="w-full border-l-2 border-transparent px-8 py-3 text-left text-[9px] font-semibold uppercase tracking-[0.34em] text-white/40 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-inset"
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
                <div className="ml-4 hidden items-center gap-2 md:flex">
                    <button className="flex size-7 items-center justify-center rounded-md border border-[#6a5a33]/70 bg-white/[0.03] text-[#d8d0b8]/72 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70">
                        <span className="material-symbols-outlined text-[16px] font-light">search</span>
                    </button>
                    <button className="relative flex size-7 items-center justify-center rounded-md border border-[#6a5a33]/70 bg-white/[0.03] text-[#d8d0b8]/72 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70">
                        <span className="material-symbols-outlined text-[16px] font-light">shopping_bag</span>
                        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 scale-90 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-[#120d04]">2</span>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="flex size-8 items-center justify-center rounded-md border border-[#6a5a33]/70 bg-white/[0.03] text-white/70 transition-colors hover:border-primary/60 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/70 lg:hidden">
                    <span className="material-symbols-outlined text-2xl">menu</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
