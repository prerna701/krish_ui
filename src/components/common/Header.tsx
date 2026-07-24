import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState<'collections' | 'treatments' | null>(null);
    const navigate = useNavigate();

    const navLinks = [
        {
            name: 'Treatments',
            id: 'treatments',
            path: '/treatments',
            items: [
                { name: 'Pigmentation & Melasma', path: '/treatment/pigmentation' },
                { name: 'Korean Glass Skin', path: '/treatment/korean-glass-skin' },
                { name: 'Permanent Whitening', path: '/treatment/permanent-whitening' },
                { name: 'Tanning Removal', path: '/treatment/tanning-removal' },
                { name: 'Acne Removal', path: '/treatment/acne-removal' },
                { name: 'Open Pores', path: '/treatment/open-pores' },
                { name: 'Uneven Skin Tone', path: '/treatment/uneven-skin-tone' },
                { name: 'Blemishes Removal', path: '/treatment/blemishes-removal' },
                { name: 'Body Pigmentation', path: '/treatment/body-pigmentation' },
                { name: 'Body Whitening & Glow', path: '/treatment/body-whitening' },
                { name: 'Intimate Area Whitening', path: '/treatment/intimate-whitening' }
            ]
        },
        { name: 'Gallery', href: '/gallery', type: 'link' },
        { name: 'Results', href: '/results', type: 'link' },
        { name: 'Pricing', href: '/pricing', type: 'link' },
        { name: 'Offers', href: '/offers', type: 'link' },
        { name: 'About', href: '/about', type: 'link' },
        { name: 'AI Analysis', href: '/ai-analysis', type: 'link' },
        { name: 'Contact', href: '/contact', type: 'link' }
    ];

    const handleNavigation = (path: string) => {
        if (path !== '#') {
            navigate(path);
            setIsDropdownOpen(null);
        }
    };

    return (
        <header className="sticky top-0 z-50 border-b border-[#DDD0B8] bg-[#F2E9D8]/95 backdrop-blur-md">
            <div className="mx-auto flex h-[88px] max-w-[1600px] items-center justify-between px-6 md:px-10 lg:px-20">

                {/* Logo Section (Left on Mobile, Center on Desktop) */}
                <div
                    onClick={() => handleNavigation('/')}
                    className="group flex flex-none cursor-pointer flex-col items-start leading-none"
                >
                    <h1 className="font-serif text-[30px] font-semibold tracking-tight text-[#8A6423] transition-colors duration-300 hover:text-[#B88A2F]">
                        DRoyalCore
                    </h1>
                    <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.45em] text-[#8B7A66] md:block">
                        Skin rituals
                    </span>
                </div>

                {/* Center Navigation */}
                <nav className="ml-8 hidden flex-1 items-center justify-center gap-10 lg:flex">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="group relative flex h-[88px] items-center"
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
                                className="relative flex min-h-9 items-center gap-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D4634] transition-colors duration-300 hover:text-[#B88932] focus:outline-none focus:ring-2 focus:ring-[#B88932]/70 focus:ring-offset-2 focus:ring-offset-[#F2E9D8]"
                            >
                                {link.name}
                                {link.id && <span className="material-symbols-outlined text-[13px] leading-none opacity-55 transition-opacity group-hover:opacity-90">expand_more</span>}
                                <span className="absolute bottom-[-28px] left-4 right-4 h-[2px] origin-left scale-x-0 bg-[#C89B3C] transition-transform duration-300 group-hover:scale-x-100" />
                            </a>

                            {link.id && isDropdownOpen === link.id && (
                                <div className="animate-in fade-in slide-in-from-top-2 absolute left-1/2 top-full w-72 -translate-x-1/2 border border-[#E7D8BF] bg-[#FFFDF9] py-5 shadow-[0_20px_60px_rgba(43,31,18,.12)] duration-300">
                                    <div className="space-y-2">
                                        {link.items?.map((item: any) => (
                                            <button
                                                key={typeof item === 'string' ? item : item.name}
                                                onClick={() => handleNavigation(typeof item === 'string' ? '#' : item.path)}
                                                className="w-full border-l-2 border-transparent px-8 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5D4634] transition-all duration-300 hover:border-[#C89B3C] hover:bg-[#F8F1E6] hover:text-[#B88932] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/70 focus:ring-inset"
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
                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C8AC] bg-white/70 text-[#5D4634] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-[#C89B3C] hover:bg-[#FBF6EF] hover:text-[#B88932] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/70">
                        <span className="material-symbols-outlined text-[16px] font-light">search</span>
                    </button>
                    <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C8AC] bg-white/70 text-[#5D4634] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-[#C89B3C] hover:bg-[#FBF6EF] hover:text-[#B88932] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/70">
                        <span className="material-symbols-outlined text-[16px] font-light">shopping_bag</span>
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 scale-90 items-center justify-center rounded-full bg-[#C89B3C] text-[9px] font-bold text-white">2</span>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C8AC] bg-white/70 text-[#5D4634] transition-colors hover:border-[#C89B3C] hover:bg-[#FBF6EF] hover:text-[#B88932] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/70 lg:hidden">
                    <span className="material-symbols-outlined text-2xl">menu</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
