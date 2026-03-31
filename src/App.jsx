import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full bg-background min-h-screen font-data">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Reviews />
      <Footer />
    </main>
  );
}

export default App;
