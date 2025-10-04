import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './Components/Header';
import { HeroSection } from './Components/HeroSection';
import { How } from './Components/How';
import { Testimonial } from './Components/Testimonial';
import { Contact } from './Components/Contacts';
import { Footer } from './Components/Footer';
import TrackingPage from './Components/TrackingPage';

// Home page component
const HomePage = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <How />
        <Testimonial />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tracking" element={<TrackingPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;