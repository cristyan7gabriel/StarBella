import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Switch navbar style after scrolling down 50px
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    // Call once to set initial state
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav 
        className={`flex items-center justify-between px-8 py-3 transition-all duration-500 rounded-[2rem] w-full max-w-6xl mx-auto shadow-sm border ${
          isScrolled 
            ? 'bg-background/90 backdrop-blur-xl border-accent/20 text-primary'
            : 'bg-black/20 backdrop-blur-md border-white/10 text-white'
        }`}
      >
        <div className="font-drama italic text-2xl tracking-wide shrink-0">
          Star Bella <span className="font-heading font-bold text-sm not-italic ml-1 opacity-80 uppercase tracking-widest text-accent">Studio Hair</span>
        </div>
        
        <div className="hidden md:flex gap-10 lg:gap-14 font-data text-xs font-semibold uppercase tracking-widest">
          <a href="#servicos" className="hover:text-accent transition-colors">Serviços</a>
          <a href="#experiencia" className="hover:text-accent transition-colors">Experiência</a>
          <a href="#avaliacao" className="hover:text-accent transition-colors">Avaliações</a>
        </div>

        <a 
          href="https://wa.me/5562983011514" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-magnetic bg-accent text-white font-data text-sm font-bold px-8 py-2.5 rounded-full hidden md:block shrink-0 shadow-lg hover:shadow-gold/20 transition-all"
        >
          <span>Agendar Agora</span>
        </a>
      </nav>
    </div>
  );
}
