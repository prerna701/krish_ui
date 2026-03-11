import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandVideo from './components/BrandVideo';
import Features from './components/Features';
import Footer from './components/Footer';
import SkinTreatments from './components/SkinTreatments';
import BookingConfirmation from './components/BookingConfirmation';
import TreatmentsList from './components/TreatmentsList';
import TreatmentsPreview from './components/TreatmentsPreview';



import { treatmentsData } from './data/treatmentsData';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | null>(null);
  const [userData, setUserData] = useState<{name: string, phone: string, email?: string} | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleBookingConfirm = (data: {name: string, phone: string, email?: string}) => {
    setUserData(data);
    setCurrentPage('confirmation');
  };

  const handleNavigate = (path: string, treatmentId?: string) => {
    if (treatmentId) setSelectedTreatmentId(treatmentId);
    setCurrentPage(path);
  };

  const currentTreatment = selectedTreatmentId ? treatmentsData[selectedTreatmentId] : null;

  const renderPage = () => {
    switch(currentPage) {
      case 'treatments-list':
        return (
          <TreatmentsList 
            onSelectTreatment={(id) => handleNavigate('skin-treatments', id)}
          />
        );
      case 'skin-treatments':
        return currentTreatment ? (
          <SkinTreatments 
            treatment={currentTreatment}
            onConfirm={handleBookingConfirm} 
            onBack={() => {
              setCurrentPage('treatments-list');
            }}
          />
        ) : null;

      case 'confirmation':
        return (
          <BookingConfirmation 
            userData={userData}
            treatment={currentTreatment}
            onBackToHome={() => {
              setUserData(null);
              setSelectedTreatmentId(null);
              setCurrentPage('home');
            }} 
          />
        );
      case 'home':
      default:
        return (
          <>
            <Hero 
              title="THE RADIANCE ARCHIVE"
              subtitle="INTRODUCING THE GOLD STANDARD"
              description="A scientific fusion of 24K gold and rare alpine botanicals, engineered for eternal illumination."
              onCtaClick={() => handleNavigate('treatments-list')}
            />
            <BrandVideo />
            <TreatmentsPreview 
              onSelect={(id) => handleNavigate('skin-treatments', id)}
              onViewAll={() => handleNavigate('treatments-list')}
            />
            <Features />
          </>
        );

    }
  };

  return (
    <div className="dark bg-background-dark selection:bg-primary/30 selection:text-white min-h-screen">
      {currentPage === 'home' && <Header onNavigate={handleNavigate} />}
      <main>
        {renderPage()}
      </main>
      {currentPage === 'home' && <Footer />}
    </div>
  );
}

export default App;