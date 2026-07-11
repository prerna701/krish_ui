import React, { useState, useMemo, useCallback, memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { treatmentsData } from '../data/treatmentsData';
import { useSEO } from '../hooks/useSEO';
import { useAppContext } from '../context/AppContext';
import { UI_STRINGS, TIME_SLOTS, CALENDAR_DAYS } from '../constants/uiContent';

const SkinTreatment: React.FC = memo(() => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { setUserData } = useAppContext();

    // Memoized treatment lookup
    const treatment = useMemo(() => (id ? treatmentsData[id] : null), [id]);

    const [step, setStep] = useState(0);
    const [selectedDate, setSelectedDate] = useState(15);
    const [selectedTime, setSelectedTime] = useState('10:30 AM');

    // User Details State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: ''
    });

    useSEO({
        title: treatment?.title || 'Skin Treatment',
        description: treatment?.about || 'Professional skin treatments at Krishi Skin Clinic'
    });

    // Memoized Handlers
    const handleBack = useCallback(() => {
        if (step === 0) {
            navigate('/treatments');
        } else {
            setStep((s) => s - 1);
        }
    }, [step, navigate]);

    const handleContinue = useCallback(() => {
        if (step < 2) {
            setStep((s) => s + 1);
        } else {
            if (formData.name && formData.phone) {
                setUserData(formData);
                navigate('/confirmation', { state: { treatmentId: id } });
            }
        }
    }, [step, formData, setUserData, navigate, id]);

    const handleStepOne = useCallback(() => setStep(1), []);

    const navigateToSubPage = useCallback((path: string) => {
        navigate(`/treatment/${id}/${path}`);
    }, [navigate, id]);

    if (!treatment) {
        return <div className="min-h-screen flex items-center justify-center text-white">Treatment not found</div>;
    }

    const { skinTreatment: ui, booking: bUi } = UI_STRINGS;

    if (step === 0) {
        return (
            <div className="bg-[#0D1023] text-white h-screen flex flex-col font-sans selection:bg-primary/30 overflow-hidden relative">
                <header className="flex items-center bg-[#0D1023] p-3 border-b border-white/5 h-14 shrink-0 px-6">
                    <button
                        onClick={handleBack}
                        className="text-white flex items-center justify-center transition-all hover:text-primary p-1.5 rounded-full border border-white/5"
                    >
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                    </button>
                    <div className="flex-1 flex justify-center">
                        <h1 className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#D3A121]">
                            {ui.headerSubtitle} <span className="text-white/20 font-light ml-1">{ui.headerMain}</span>
                        </h1>
                    </div>
                    <div className="w-8"></div>
                </header>

                <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative bg-[#0D1023] p-3 md:p-5">
                    <div className="mb-4 shrink-0 flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-4 px-2">
                        <div className="space-y-2 lg:space-y-4">
                            <span className="text-[#D3A121] text-[10px] 2xl:text-xs font-bold uppercase tracking-[0.6em] block">{treatment.subtitle}</span>
                            <h2 className="text-3xl md:text-5xl 2xl:text-6xl font-bold leading-tight tracking-tight">{treatment.title}</h2>
                        </div>
                        <div className="2xl:w-1/3 border-l-2 border-[#D3A121]/40 pl-4">
                            <p className="text-white/80 text-[10px] 2xl:text-xs leading-relaxed tracking-wide italic">
                                {treatment.about}
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col lg:flex-row min-h-0 rounded-[2rem] overflow-hidden shadow-[0_0_30px_rgba(211,161,33,0.15)] bg-gold-gradient p-[2px]">
                        <div className="w-full lg:w-[28%] shrink-0 flex flex-col p-4 lg:p-6 gap-3 bg-transparent">
                            <SidebarButton icon="spa" label={ui.sidebar.process} onClick={() => navigateToSubPage('process')} />
                            <SidebarButton icon="auto_awesome" label={ui.sidebar.benefits} onClick={() => navigateToSubPage('benefits')} />
                            <SidebarButton icon="medical_information" label={ui.sidebar.aftercare} onClick={() => navigateToSubPage('aftercare')} />
                            <SidebarButton icon="gallery_thumbnail" label={ui.sidebar.results} onClick={() => navigateToSubPage('results')} />

                            <div className="hidden lg:block mt-auto rounded-2xl overflow-hidden shadow-inner border border-[#4e4400]/10 aspect-[4/3]">
                                <img
                                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop"
                                    alt="Spa ambiance"
                                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>

                        <div className="flex-1 bg-[#FAF4E4] text-[#1a1a1a] p-4 lg:p-6 overflow-y-auto custom-scrollbar lg:rounded-l-[2rem]">
                            <div className="w-full h-full flex flex-col items-center justify-center animate-in fade-in duration-1000 p-8">
                                <div className="flex flex-col items-center gap-8 max-w-lg text-center">
                                    <div className="flex items-center gap-4">
                                        <div className="h-px w-8 bg-[#D3A121]/40"></div>
                                        <span className="text-[#D3A121] text-[10px] font-bold uppercase tracking-[0.6em]">{ui.dashboard.badge}</span>
                                        <div className="h-px w-8 bg-[#D3A121]/40"></div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-[#4e4400] font-bold text-3xl md:text-5xl tracking-tight leading-tight">
                                            {ui.dashboard.titlePrefix} <span className="text-[#D3A121] italic">{ui.dashboard.titleSuffix}</span>
                                        </h3>
                                        <p className="text-[#4e4400]/60 text-sm md:text-base font-light tracking-wide leading-relaxed">
                                            {ui.dashboard.description(treatment.title)}
                                        </p>
                                    </div>

                                    <div className="relative group">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-[#D3A121] to-[#FEDB37] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                                        <button
                                            onClick={() => navigateToSubPage('results')}
                                            className="relative btn-85 px-12 py-4"
                                        >
                                            <span className="material-symbols-outlined mr-2">gallery_thumbnail</span>
                                            {ui.dashboard.buttonText}
                                        </button>
                                    </div>

                                    <p className="text-[#4e4400]/30 text-[9px] uppercase tracking-[0.4em] font-medium border-t border-[#4e4400]/10 pt-6 w-full">
                                        {ui.dashboard.verification}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <div className="bg-[#14120F] border-t border-white/10 p-4 md:p-6 px-10 shrink-0 flex items-center justify-between h-24 md:h-28 z-40">
                    <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-white/40 text-[10px] uppercase tracking-[0.5em] font-bold mb-1">{ui.footer.durationPrefix} {treatment.duration}</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-[#D3A121] font-bold text-sm">$</span>
                                <span className="text-white text-5xl font-bold tracking-tighter">{treatment.price}</span>
                            </div>
                        </div>
                        <button onClick={handleStepOne} className="btn-85">
                            <span className="mr-3">{ui.footer.buttonText}</span>
                            <span className="material-symbols-outlined text-xl relative top-[2px]">calendar_month</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#0D1023] text-white h-screen flex flex-col font-sans selection:bg-primary/30 overflow-hidden">
            <header className="flex items-center bg-[#0D1023] p-3 border-b border-white/5 h-14 shrink-0 px-6">
                <button
                    onClick={handleBack}
                    className="text-white flex items-center justify-center transition-all hover:text-primary p-1.5 rounded-full border border-white/5"
                >
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                </button>
                <div className="flex-1 flex justify-center">
                    <h1 className="text-[10px] font-aurum font-bold tracking-[0.4em] uppercase text-primary">
                        {bUi.headerPrefix} <span className="text-white/20 font-light ml-1">{step === 1 ? bUi.headerBooking : bUi.headerDetails}</span>
                    </h1>
                </div>
                <div className="w-8"></div>
            </header>

            <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden relative">
                <div className={`lg:w-1/3 h-1/4 lg:h-full relative overflow-hidden shrink-0 transition-all duration-700 ${step === 2 ? 'lg:w-[15%] opacity-40 grayscale' : ''}`}>
                    <img src={treatment.image} alt={treatment.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0D0B08] via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 lg:p-10 space-y-2 z-10 w-full">
                        <span className="text-primary text-[9px] font-bold uppercase tracking-[0.4em]">{treatment.subtitle}</span>
                        <h2 className={`font-aurum font-bold leading-tight transition-all duration-700 ${step === 2 ? 'text-sm' : 'text-2xl md:text-4xl'}`}>{treatment.title}</h2>
                    </div>
                </div>

                <div className="flex-1 flex-col md:flex-row flex min-h-0 p-4 lg:p-12 gap-4 lg:gap-12 relative overflow-hidden bg-[#0A0A0A]/30 backdrop-blur-xl">
                    {step === 1 && (
                        <div className="flex-1 flex-col md:flex-row flex gap-6 lg:gap-12 animate-in fade-in slide-in-from-right-1 duration-700">
                            <div className="flex-1 min-h-0 flex flex-col">
                                <StepBadge number={bUi.steps.date.number} label={bUi.steps.date.label} />
                                <div className="flex-1 bg-[#232323] rounded-3xl p-6 border border-white/10 flex flex-col justify-center min-h-0 shadow-2xl">
                                    <div className="flex items-center justify-between mb-4 shrink-0">
                                        <button className="hover:text-primary transition-all p-1.5"><span className="material-symbols-outlined text-base">chevron_left</span></button>
                                        <p className="text-white text-[10px] font-aurum font-bold uppercase tracking-[0.3em]">{bUi.steps.date.monthYear}</p>
                                        <button className="hover:text-primary transition-all p-1.5"><span className="material-symbols-outlined text-base">chevron_right</span></button>
                                    </div>
                                    <div className="grid grid-cols-7 gap-1 text-center text-[9px]">
                                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                                            <p key={d} className="text-white/20 font-bold uppercase tracking-widest h-6 flex items-center justify-center">{d}</p>
                                        ))}
                                        <div className="col-span-1 h-6"></div>
                                        {CALENDAR_DAYS.map((d, i) => (
                                            <button
                                                key={i}
                                                onClick={() => d.current && setSelectedDate(d.day)}
                                                className={`h-8 w-8 mx-auto transition-all flex items-center justify-center rounded-xl font-bold
                                                    ${!d.current ? 'text-white/5 cursor-not-allowed' :
                                                        selectedDate === d.day ? 'bg-[#6E1CED] text-white shadow-lg shadow-[#6E1CED]/40' : 'text-white/80 hover:bg-[#6E1CED]/20 hover:text-white'}`}
                                                disabled={!d.current}
                                            >
                                                {d.day}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 min-h-0 flex flex-col">
                                <StepBadge number={bUi.steps.time.number} label={bUi.steps.time.label} />
                                <div className="flex-1 bg-[#232323] rounded-3xl p-6 border border-white/10 flex flex-col justify-center min-h-0 shadow-2xl">
                                    <div className="grid grid-cols-2 gap-3">
                                        {TIME_SLOTS.map(time => (
                                            <button
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                className={`py-4 rounded-2xl border transition-all text-[9px] font-bold uppercase tracking-[0.2em]
                                                    ${selectedTime === time ? 'bg-[#6E1CED] border-[#6E1CED] text-white shadow-lg shadow-[#6E1CED]/40' : 'bg-white/[0.1] border-white/20 text-white/90 hover:border-[#6E1CED] hover:bg-[#6E1CED]/20 hover:text-white'}`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex-1 flex flex-col max-w-xl mx-auto items-center justify-center animate-in fade-in slide-in-from-right-1 duration-700">
                            <div className="w-full space-y-6">
                                <div className="text-center space-y-2">
                                    <h3 className="text-3xl font-aurum font-bold text-white tracking-tight">{bUi.steps.personal.title}</h3>
                                    <p className="text-white/40 text-[10px] uppercase tracking-[0.4em]">{bUi.steps.personal.subtitle}</p>
                                </div>

                                <div className="space-y-4 bg-[#232323] p-8 md:p-10 rounded-[2.5rem] border border-white/10 backdrop-blur-3xl shadow-3xl">
                                    <InputField label={bUi.steps.personal.fields.name} value={formData.name} onChange={(v) => setFormData({ ...formData, name: v })} placeholder="Enter your name" />
                                    <InputField label={bUi.steps.personal.fields.phone} value={formData.phone} onChange={(v) => setFormData({ ...formData, phone: v })} placeholder="+91 00000 00000" type="tel" />
                                    <InputField
                                        label={bUi.steps.personal.fields.email}
                                        optional={bUi.steps.personal.fields.emailOptional}
                                        value={formData.email}
                                        onChange={(v) => setFormData({ ...formData, email: v })}
                                        placeholder="your@email.com"
                                        type="email"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <div className="bg-[#14120F] border-t border-white/10 p-5 md:p-8 shrink-0 flex justify-center h-28 md:h-32">
                <div className="max-w-5xl w-full flex items-center justify-between gap-6 md:gap-12">
                    <div className="flex flex-col">
                        <span className="text-[8px] text-white/30 uppercase tracking-[0.4em] mb-1 font-bold">{bUi.footer.summary}</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-primary text-sm font-bold">$</span>
                            <span className="text-3xl md:text-5xl font-aurum font-bold text-white tracking-tighter">{treatment.price}</span>
                        </div>
                    </div>
                    <button
                        onClick={handleContinue}
                        disabled={step === 2 && (!formData.name || !formData.phone)}
                        className="btn-85 flex-1 max-w-[320px] shadow-2xl"
                    >
                        <span className="tracking-[0.3em] ml-[0.3em]">{step === 1 ? bUi.footer.nextStep : bUi.footer.confirm}</span>
                        <span className="material-symbols-outlined text-xl md:text-2xl">{step === 1 ? 'arrow_forward' : 'check_circle'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
});

// Optimized Sub-Components
const SidebarButton = memo(({ icon, label, onClick }: { icon: string, label: string, onClick: () => void }) => (
    <button
        onClick={onClick}
        className="p-4 rounded-xl text-left font-bold transition-all flex items-center gap-3 text-[#4e4400]/70 hover:bg-[#FAF4E4]/50 hover:text-[#4e4400]"
    >
        <span className="material-symbols-outlined">{icon}</span>
        {label}
    </button>
));

const StepBadge = memo(({ number, label }: { number: string, label: string }) => (
    <div className="flex items-center gap-3 mb-4 shrink-0">
        <span className="text-primary font-aurum font-bold text-sm">{number}</span>
        <h3 className="text-white/40 text-[9px] font-bold tracking-[0.2em] uppercase">{label}</h3>
        <div className="h-px flex-1 bg-white/5"></div>
    </div>
));

const InputField = memo(({ label, optional, value, onChange, placeholder, type = "text" }: { label: string, optional?: string, value: string, onChange: (v: string) => void, placeholder: string, type?: string }) => (
    <div className="space-y-1.5">
        <label className={`text-[9px] uppercase tracking-[0.4em] font-bold ml-1 flex justify-between ${optional ? 'text-white/20' : 'text-primary'}`}>
            {label}
            {optional && <span className="text-[7px] font-normal lowercase tracking-widest">{optional}</span>}
        </label>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/40 transition-all font-sans text-xs"
        />
    </div>
));

SkinTreatment.displayName = "SkinTreatment";
SidebarButton.displayName = "SidebarButton";
StepBadge.displayName = "StepBadge";
InputField.displayName = "InputField";

export default SkinTreatment;
