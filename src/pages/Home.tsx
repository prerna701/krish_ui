import Hero from '../components/ui/Hero';
import BrandVideo from '../components/ui/BrandVideo';
import TreatmentsPreview from '../components/ui/TreatmentsPreview';
import BeforeAfter from '../components/ui/BeforeAfter';
import AboutUsSection from '../components/ui/AboutUsSection';
import ClinicGallery from '../components/ui/ClinicGallery';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const Home: React.FC = () => {
    const navigate = useNavigate();

    useSEO({
        title: 'Home',
        description: 'Top-Rated Skin Clinic in Panipat, Karnal led by Dr. Manpreet Kaur.'
    });

    return (
        <>
            <Hero />
            
            {/* Book Appointment & WhatsApp CTA Section */}
            <section className="bg-[#3A2D23] py-16 text-center text-[#F2E9D8]">
                <h2 className="font-cinzel text-3xl font-bold sm:text-4xl mb-6">Start Your Skin Transformation Today</h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#D9A577] px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-[#251D16] shadow-lg transition-all hover:bg-[#F2E9D8] hover:-translate-y-1">
                        Book Appointment
                    </a>
                    <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border-2 border-[#D9A577] px-8 py-3 text-sm font-bold uppercase tracking-widest text-[#D9A577] shadow-lg transition-all hover:bg-[#D9A577] hover:text-[#251D16] hover:-translate-y-1">
                        <span className="material-symbols-outlined mr-2 text-[18px]">chat</span>
                        WhatsApp Now
                    </a>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-[#FDFBF7]">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="font-cinzel text-3xl font-bold text-[#3A2D23] sm:text-4xl mb-4">Why Choose Us</h2>
                    <p className="font-cormorant text-xl italic text-[#8B7A66] mb-12 max-w-2xl mx-auto">
                        We blend cutting-edge dermatological science with luxurious care to deliver unparalleled results.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-[#E7D8BF] rounded-2xl bg-white shadow-sm">
                            <span className="material-symbols-outlined text-4xl text-[#D9A577] mb-4">verified</span>
                            <h3 className="font-serif text-xl font-bold text-[#5D4634] mb-2">Expert Dermatologists</h3>
                            <p className="text-[#8B7A66] text-sm leading-relaxed">Highly qualified professionals dedicated to your skin health and aesthetic goals.</p>
                        </div>
                        <div className="p-8 border border-[#E7D8BF] rounded-2xl bg-white shadow-sm">
                            <span className="material-symbols-outlined text-4xl text-[#D9A577] mb-4">science</span>
                            <h3 className="font-serif text-xl font-bold text-[#5D4634] mb-2">Advanced Technology</h3>
                            <p className="text-[#8B7A66] text-sm leading-relaxed">We utilize FDA-approved, state-of-the-art equipment for maximum safety and efficacy.</p>
                        </div>
                        <div className="p-8 border border-[#E7D8BF] rounded-2xl bg-white shadow-sm">
                            <span className="material-symbols-outlined text-4xl text-[#D9A577] mb-4">diamond</span>
                            <h3 className="font-serif text-xl font-bold text-[#5D4634] mb-2">Luxurious Experience</h3>
                            <p className="text-[#8B7A66] text-sm leading-relaxed">A serene, hygienic environment designed to make every visit feel like a retreat.</p>
                        </div>
                    </div>
                </div>
            </section>

            <BrandVideo />
            <AboutUsSection />
            <TreatmentsPreview
                onSelect={(id) => navigate(`/treatment/${id}`)}
                onViewAll={() => navigate('/treatments')}
            />
            <BeforeAfter onViewAll={() => navigate('/results')} />
            <ClinicGallery />
            <TestimonialsSection />
        </>
    );
};

export default Home;
