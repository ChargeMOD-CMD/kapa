import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from '@/routes';
import { OpticalLoader } from '@/components/ui/OpticalLoader';


const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {/* Film grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Custom camera cursor */}


        {/* Cinematic preloader */}
        {!loaded && <OpticalLoader onComplete={() => setLoaded(true)} />}

        {/* App routes */}
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
