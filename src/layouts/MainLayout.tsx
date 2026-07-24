import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ThankYouSection from '../components/ui/ThankYouSection';
import ContactOverlay from '../components/ui/ContactOverlay';

const MainLayout: React.FC = () => {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="dark bg-background-dark selection:bg-primary/30 selection:text-white min-h-screen">
            <Header />
            <main>
                <Outlet />
            </main>
            <ThankYouSection onContactClick={() => setIsContactOpen(true)} />
            <Footer />
            <ContactOverlay isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </div>
    );
};

export default MainLayout;
