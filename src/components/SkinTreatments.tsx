import React, { useState } from 'react';
import type { Treatment } from '../data/treatmentsData';

interface SkinTreatmentsProps {
    treatment: Treatment;
    onConfirm: (userData: { name: string; phone: string; email?: string }) => void;
    onBack?: () => void;
}

const SkinTreatments: React.FC<SkinTreatmentsProps> = ({ treatment, onConfirm, onBack }) => {
    const [step, setStep] = useState(0); // Start at 0 for detailed info
    const [selectedDate, setSelectedDate] = useState(15);
    const [selectedTime, setSelectedTime] = useState('10:30 AM');
    
    // User Details State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    });

    const calendarDays = [
        { day: 10, current: false }, { day: 11, current: false }, 
        { day: 12, current: true }, { day: 13, current: true }, 
        { day: 14, current: true }, { day: 15, current: true }, 
        { day: 16, current: true }, { day: 17, current: true }, 
        { day: 18, current: true }, { day: 19, current: true },
        { day: 20, current: true }, { day: 21, current: true },
        { day: 22, current: true }, { day: 23, current: true },
        { day: 24, current: true }, { day: 25, current: true }
    ];

    const timeSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM'];

    const handleBack = () => {
        if (step === 0) {
            if (onBack) onBack();
        } else {
            setStep(step - 1);
        }
    };

    const handleContinue = () => {
        if (step < 2) setStep(step + 1);
        else {
            if (formData.name && formData.phone) {
                onConfirm(formData);
            }
        }
    };

    if (step === 0) {
        return (
            <div className="bg-[#0D0B08] text-white h-screen flex flex-col font-sans selection:bg-primary/30 overflow-hidden relative">
                
                {/* Slim Persistence Nav */}
                <header className="flex items-center bg-[#0D0B08] p-3 border-b border-white/5 h-14 shrink-0 px-6">
                    <button 
                        onClick={handleBack}
                        className="text-white flex items-center justify-center transition-all hover:text-primary p-1.5 rounded-full border border-white/5"
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                    </button>
                    <div className="flex-1 flex justify-center">
                        <h1 className="text-[10px] font-aurum font-bold tracking-[0.4em] uppercase text-primary">
                            RITUAL <span className="text-white/20 font-light ml-1">DISCOVERY</span>
                        </h1>
                    </div>
                    <div className="w-8"></div>
                </header>

                <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative bg-[#0A0A0A]/50 backdrop-blur-3xl">
                    
                    {/* Header Info */}
                    <div className="p-8 md:p-12 border-b border-white/5 shrink-0 flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-6">
                        <div className="space-y-4">
                            <span className="text-primary text-[10px] 2xl:text-xs font-bold uppercase tracking-[0.6em] block">{treatment.subtitle}</span>
                            <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-aurum font-bold leading-tight tracking-tight">{treatment.title}</h2>
                        </div>
                        <div className="2xl:w-1/3 border-l-2 border-primary/40 pl-6">
                            <p className="text-white/60 text-xs 2xl:text-sm leading-relaxed tracking-wide italic">
                                {treatment.about}
                            </p>
                        </div>
                    </div>

                    {/* Dashboard Area (100%) */}
                    <div className="flex-1 flex flex-col lg:flex-row min-h-0">
                        
                        {/* Column 2: Process (Left/Center) */}
                        <div className="flex-[3] p-8 md:p-12 lg:border-r border-white/5 overflow-y-auto custom-scrollbar">
                            <div className="flex items-center gap-3 mb-10">
                                <span className="text-primary font-aurum font-bold text-sm">01</span>
                                <h3 className="text-white/40 text-[9px] 2xl:text-[10px] font-bold tracking-[0.3em] uppercase">The Ritual Process</h3>
                                <div className="h-px flex-1 bg-white/5"></div>
                            </div>

                            <div className="space-y-12">
                                {treatment.process.map((item, idx) => (
                                    <div key={idx} className="flex gap-6 group">
                                        <div className="flex flex-col items-center">
                                            <div className="size-10 2xl:size-12 rounded-full border border-primary/20 text-primary flex items-center justify-center font-aurum font-bold text-xs 2xl:text-sm group-hover:bg-primary group-hover:text-black transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                                                {idx + 1}
                                            </div>
                                            {idx < treatment.process.length - 1 && <div className="w-[2px] h-full bg-gradient-to-b from-primary/30 to-transparent mt-4"></div>}
                                        </div>
                                        <div className="pt-2">
                                            <h4 className="text-base 2xl:text-xl font-aurum font-bold text-white tracking-wide mb-2">{item.title}</h4>
                                            <p className="text-white/40 text-xs 2xl:text-sm leading-relaxed font-light">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Column 3: Outcomes (Right) */}
                        <div className="flex-[2] flex flex-col min-h-0 overflow-y-auto custom-scrollbar bg-black/20">
                            
                            {/* Benefits */}
                            <div className="p-8 md:p-12 border-b border-white/5">
                                <div className="flex items-center gap-3 mb-8">
                                    <span className="text-primary font-aurum font-bold text-sm">02</span>
                                    <h3 className="text-white/40 text-[9px] 2xl:text-[10px] font-bold tracking-[0.3em] uppercase">Ritual Benefits</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-5">
                                    {treatment.benefits.map((benefit, idx) => (
                                        <div key={idx} className="p-6 rounded-2xl bg-white/[0.04] border border-white/5 flex items-start gap-5 hover:border-primary/20 transition-all shadow-lg hover:-translate-y-1">
                                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                <span className="material-symbols-outlined text-primary text-2xl font-light">{benefit.icon}</span>
                                            </div>
                                            <div>
                                                <h5 className="text-sm 2xl:text-base font-aurum font-bold text-white tracking-wide mb-2">{benefit.title}</h5>
                                                <p className="text-xs 2xl:text-sm text-white/40 leading-relaxed font-light">{benefit.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Aftercare & Image */}
                            <div className="p-8 md:p-12 flex flex-col gap-10">
                                <div>
                                    <div className="flex items-center gap-3 mb-8">
                                        <span className="text-primary font-aurum font-bold text-sm">03</span>
                                        <h3 className="text-white/40 text-[9px] 2xl:text-[10px] font-bold tracking-[0.3em] uppercase">Aftercare Protocol</h3>
                                    </div>
                                    <ul className="space-y-5">
                                        {treatment.aftercare.map((tip, idx) => (
                                            <li key={idx} className="flex items-start gap-4 text-xs 2xl:text-sm text-white/60 italic font-light leading-relaxed">
                                                <span className="material-symbols-outlined text-base text-primary">verified</span>
                                                <span className="pt-0.5">{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Included Treatment Image */}
                                <div className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl mt-auto">
                                    <img 
                                        src={treatment.image} 
                                        alt={treatment.title}
                                        className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-1000 opacity-80"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </main>

                {/* Footer Toolbar */}
                <div className="bg-[#14120F] border-t border-white/10 p-4 md:p-6 px-10 shrink-0 flex items-center justify-between h-24 md:h-28 z-40">
                    <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-white/40 text-[10px] uppercase tracking-[0.5em] font-bold mb-1">Ritual Duration: {treatment.duration}</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-primary font-bold text-sm">$</span>
                                <span className="text-white text-5xl font-aurum font-bold tracking-tighter">{treatment.price}</span>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => setStep(1)}
                            className="bg-primary hover:bg-[#C5A059] text-[rgb(13,11,8)] h-16 px-12 rounded-2xl font-aurum font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl active:scale-95 flex items-center gap-4"
                        >
                            <span>Reserve Ritual</span>
                            <span className="material-symbols-outlined text-xl">calendar_month</span>
                        </button>
                    </div>
                </div>

                <style>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 2px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: rgba(208, 187, 149, 0.1);
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: rgba(208, 187, 149, 0.3);
                    }
                `}</style>

            </div>
        );
    }

    // Step 1 & 2 (Booking Flow)
    return (
        <div className="bg-[#0D0B08] text-white h-screen flex flex-col font-sans selection:bg-primary/30 overflow-hidden">
            {/* Ultra-Compact Header */}
            <header className="flex items-center bg-[#0D0B08] p-3 border-b border-white/5 h-14 shrink-0 px-6">
                <button 
                    onClick={handleBack}
                    className="text-white flex items-center justify-center transition-all hover:text-primary p-1.5 rounded-full border border-white/5"
                >
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                </button>
                <div className="flex-1 flex justify-center">
                    <h1 className="text-[10px] font-aurum font-bold tracking-[0.4em] uppercase text-primary">
                        AURUM <span className="text-white/20 font-light ml-1">{step === 1 ? 'BOOKING' : 'DETAILS'}</span>
                    </h1>
                </div>
                <div className="w-8"></div>
            </header>

            <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden relative">
                
                {/* 1. Ritual Info (Left Panel) */}
                <div className={`lg:w-1/3 h-1/4 lg:h-full relative overflow-hidden shrink-0 transition-all duration-700 ${step === 2 ? 'lg:w-[15%] opacity-40 grayscale' : ''}`}>
                    <img 
                        src={treatment.image} 
                        alt={treatment.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0D0B08] via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 lg:p-10 space-y-2 z-10 w-full">
                        <span className="text-primary text-[9px] font-bold uppercase tracking-[0.4em]">{treatment.subtitle}</span>
                        <h2 className={`font-aurum font-bold leading-tight transition-all duration-700 ${step === 2 ? 'text-sm' : 'text-2xl md:text-4xl'}`}>{treatment.title}</h2>
                    </div>
                </div>

                {/* 2. Selection Panels */}
                <div className="flex-1 flex flex-col md:flex-row min-h-0 p-4 lg:p-12 gap-4 lg:gap-12 relative overflow-hidden bg-[#0A0A0A]/30 backdrop-blur-xl">
                    
                    {/* STEP 1: DATE & TIME */}
                    {step === 1 && (
                        <div className="flex-1 flex flex-col md:flex-row gap-6 lg:gap-12 animate-in fade-in slide-in-from-right-1 duration-700">
                            {/* Date Picker */}
                            <div className="flex-1 min-h-0 flex flex-col">
                                <div className="flex items-center gap-3 mb-4 shrink-0">
                                    <span className="text-primary font-aurum font-bold text-sm">01</span>
                                    <h3 className="text-white/40 text-[9px] font-bold tracking-[0.2em] uppercase">Select Date</h3>
                                    <div className="h-px flex-1 bg-white/5"></div>
                                </div>
                                <div className="flex-1 bg-white/[0.03] rounded-3xl p-6 border border-white/10 flex flex-col justify-center min-h-0 shadow-2xl">
                                    <div className="flex items-center justify-between mb-4 shrink-0">
                                        <button className="hover:text-primary transition-all p-1.5"><span className="material-symbols-outlined text-base">chevron_left</span></button>
                                        <p className="text-white text-[10px] font-aurum font-bold uppercase tracking-[0.3em]">November 2024</p>
                                        <button className="hover:text-primary transition-all p-1.5"><span className="material-symbols-outlined text-base">chevron_right</span></button>
                                    </div>
                                    <div className="grid grid-cols-7 gap-1 text-center text-[9px]">
                                        {['S','M','T','W','T','F','S'].map(d => (
                                            <p key={d} className="text-white/20 font-bold uppercase tracking-widest h-6 flex items-center justify-center">{d}</p>
                                        ))}
                                        <div className="col-span-1 h-6"></div>
                                        {calendarDays.map((d, i) => (
                                            <button 
                                                key={i} 
                                                onClick={() => d.current && setSelectedDate(d.day)}
                                                className={`h-8 w-8 mx-auto transition-all flex items-center justify-center rounded-xl font-bold
                                                    ${!d.current ? 'text-white/5 cursor-not-allowed' : 
                                                    selectedDate === d.day ? 'bg-primary text-[#0D0B08] shadow-lg shadow-primary/20' : 'text-white/40 hover:bg-white/10 hover:text-primary'}`}
                                                disabled={!d.current}
                                            >
                                                {d.day}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            {/* Time Slots */}
                            <div className="flex-1 min-h-0 flex flex-col">
                                <div className="flex items-center gap-3 mb-4 shrink-0">
                                    <span className="text-primary font-aurum font-bold text-sm">02</span>
                                    <h3 className="text-white/40 text-[9px] font-bold tracking-[0.2em] uppercase">Available Time</h3>
                                    <div className="h-px flex-1 bg-white/5"></div>
                                </div>
                                <div className="flex-1 bg-white/[0.03] rounded-3xl p-6 border border-white/10 flex flex-col justify-center min-h-0 shadow-2xl">
                                    <div className="grid grid-cols-2 gap-3">
                                        {timeSlots.map(time => (
                                            <button 
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                className={`py-4 rounded-2xl border transition-all text-[9px] font-bold uppercase tracking-[0.2em]
                                                    ${selectedTime === time ? 'bg-primary/10 border-primary text-primary shadow-lg shadow-primary/10' : 'bg-white/[0.02] border-white/5 text-white/40 hover:border-primary/30 hover:text-white'}`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: USER DETAILS */}
                    {step === 2 && (
                        <div className="flex-1 flex flex-col max-w-xl mx-auto items-center justify-center animate-in fade-in slide-in-from-right-1 duration-700">
                           <div className="w-full space-y-6">
                                <div className="text-center space-y-2">
                                    <h3 className="text-3xl font-aurum font-bold text-white tracking-tight">Final Step</h3>
                                    <p className="text-white/40 text-[10px] uppercase tracking-[0.4em]">Personalize your ritual</p>
                                </div>

                                <div className="space-y-4 bg-white/[0.02] p-8 md:p-10 rounded-[2.5rem] border border-white/10 backdrop-blur-3xl shadow-3xl">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-primary uppercase tracking-[0.4em] font-bold ml-1">Full Name</label>
                                        <input 
                                            type="text" 
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            placeholder="Enter your name"
                                            className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/40 transition-all font-sans text-xs"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-primary uppercase tracking-[0.4em] font-bold ml-1">Phone Number</label>
                                        <input 
                                            type="tel" 
                                            value={formData.phone}
                                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                            placeholder="+91 00000 00000"
                                            className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/40 transition-all font-sans text-xs"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-bold ml-1 flex justify-between">
                                            Email Address
                                            <span className="text-[7px] font-normal lowercase tracking-widest">(optional)</span>
                                        </label>
                                        <input 
                                            type="email" 
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            placeholder="your@email.com"
                                            className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary/20 transition-all font-sans text-xs"
                                        />
                                    </div>
                                </div>
                           </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Bottom Checkout */}
            <div className="bg-[#14120F] border-t border-white/10 p-5 md:p-8 shrink-0 flex justify-center h-28 md:h-32">
                <div className="max-w-5xl w-full flex items-center justify-between gap-6 md:gap-12">
                    <div className="flex flex-col">
                        <span className="text-[8px] text-white/30 uppercase tracking-[0.4em] mb-1 font-bold">Checkout Summary</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-primary text-sm font-bold">$</span>
                            <span className="text-3xl md:text-5xl font-aurum font-bold text-white tracking-tighter">{treatment.price}</span>
                        </div>
                    </div>
                    <button 
                        onClick={handleContinue}
                        disabled={step === 2 && (!formData.name || !formData.phone)}
                        className={`flex-1 max-w-[320px] h-16 md:h-20 rounded-[1.5rem] md:rounded-[2rem] font-aurum font-black text-xs md:text-sm shadow-2xl transition-all active:scale-95 uppercase flex items-center justify-center gap-3 md:gap-4 px-6
                            ${step === 2 && (!formData.name || !formData.phone) ? 'bg-white/10 text-white/20 cursor-not-allowed shadow-none' : 'bg-primary hover:bg-[#C5A059] text-[rgb(13,11,8)] shadow-primary/20'}`}
                    >
                        <span className="tracking-[0.3em] ml-[0.3em]">{step === 1 ? 'Next Step' : 'Confirm Ritual'}</span>
                        <span className="material-symbols-outlined text-xl md:text-2xl">{step === 1 ? 'arrow_forward' : 'check_circle'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SkinTreatments;
