import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Card1 = () => (
  <div className="w-full h-full min-h-[400px] md:min-h-0 bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-accent/10">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 rotating-motif">
      <svg width="300" height="300" viewBox="0 0 100 100" className="animate-[spin_40s_linear_infinite]">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#B2A46C" strokeWidth="0.2" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#B2A46C" strokeWidth="0.5" />
        <path d="M50 5 L50 95 M5 50 L95 50" stroke="#B2A46C" strokeWidth="0.1" />
      </svg>
    </div>
    
    <div><span className="font-data text-xs font-black text-accent uppercase tracking-widest border-b border-accent/30 pb-1">Fase 01</span></div>
    <div className="max-w-xl z-10 relative mt-8 md:mt-0">
      <h2 className="font-drama italic text-4xl md:text-5xl lg:text-6xl mb-6 text-primary tracking-tight">Consultoria<br/><span className="text-accent">Exclusive</span></h2>
      <p className="font-data text-primary/60 text-lg md:text-xl font-light leading-relaxed">
        Cada transformação começa com uma conversa. Entendemos seu estilo, seus desejos e a saúde dos seus fios para criar um plano único e seguro.
      </p>
    </div>
  </div>
);

const Card2 = () => (
  <div className="w-full h-full min-h-[400px] md:min-h-0 bg-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-white/5">
    <div className="absolute inset-0 opacity-10">
       <div className="w-full h-full bg-[radial-gradient(#B2A46C_0.5px,transparent_0.5px)] bg-[size:24px_24px]"></div>
    </div>
    
    <div><span className="font-data text-xs font-black text-accent uppercase tracking-widest border-b border-accent/30 pb-1">Fase 02</span></div>
    <div className="max-w-xl z-10 relative mt-8 md:mt-0">
      <h2 className="font-drama italic text-4xl md:text-5xl lg:text-6xl mb-6 text-white tracking-tight">O Momento<br/><span className="text-accent font-heading not-italic uppercase text-3xl font-bold tracking-[0.2em] opacity-80">Star Bella</span></h2>
      <p className="font-data text-white/60 text-lg md:text-xl font-light leading-relaxed">
        Relaxe em nosso espaço premium enquanto utilizamos os melhores produtos do mundo para entregar o resultado impecável que você busca.
      </p>
    </div>
  </div>
);

const Card3 = () => (
  <div className="w-full h-full min-h-[400px] md:min-h-0 bg-[#F4F1EA] rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-accent/20">
    <div className="absolute inset-0 flex items-center justify-center opacity-20">
      <div className="w-full h-[1px] bg-accent/30 absolute top-1/4"></div>
      <div className="w-full h-[1px] bg-accent/30 absolute top-2/4"></div>
      <div className="w-full h-[1px] bg-accent/30 absolute top-3/4"></div>
    </div>

    <div><span className="font-data text-xs font-black text-accent uppercase tracking-widest border-b border-accent/30 pb-1">Fase 03</span></div>
    <div className="max-w-xl z-10 relative mt-8 md:mt-0">
      <h2 className="font-drama italic text-4xl md:text-5xl lg:text-6xl mb-6 text-primary tracking-tight">Finalização<br/><span className="text-accent underline decoration-1 underline-offset-8">Cinematográfica</span></h2>
      <p className="font-data text-primary/60 text-lg md:text-xl font-light leading-relaxed">
        O toque final que garante brilho, movimento e durabilidade. Você sai do studio pronta para brilhar com segurança e confiança.
      </p>
    </div>
  </div>
);

export default function Protocol() {
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollByAmount = (amount) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section id="metodo" className="bg-background relative py-20 md:py-32 overflow-hidden border-t border-accent/5">
      
      <div className="px-4 md:px-12 max-w-[1400px] mx-auto mb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-8">
        <div>
          <div className="inline-block px-4 py-1 bg-accent/5 border border-accent/10 rounded-full mb-4">
            <span className="font-data text-[10px] uppercase tracking-[0.3em] text-accent font-black">Metodologia exclusiva</span>
          </div>
          <h2 className="font-drama italic text-5xl md:text-7xl text-primary mb-4 tracking-tight drop-shadow-sm">Sua Jornada de Beleza</h2>
          <p className="font-data text-primary/50 text-lg md:text-xl max-w-xl font-light leading-relaxed">
            Um protocolo rigoroso de excelência para garantir que cada visita seja inesquecível e transformadora.
          </p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={() => scrollByAmount(-800)}
            className="w-16 h-16 rounded-full border border-accent/20 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-lg active:scale-95"
            aria-label="Anterior"
          >
            <ChevronLeft size={28} />
          </button>
          <button 
            onClick={() => scrollByAmount(800)}
            className="w-16 h-16 rounded-full border border-accent/20 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-lg active:scale-95"
            aria-label="Próximo"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-12 px-4 md:px-12 pb-16 cursor-grab active:cursor-grabbing hide-scroll-bar"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="w-[85vw] md:w-[60vw] max-w-3xl flex-shrink-0 snap-center">
          <Card1 />
        </div>
        <div className="w-[85vw] md:w-[60vw] max-w-3xl flex-shrink-0 snap-center">
          <Card2 />
        </div>
        <div className="w-[85vw] md:w-[60vw] max-w-3xl flex-shrink-0 snap-center">
          <Card3 />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html:`
        .hide-scroll-bar::-webkit-scrollbar {
          display: none;
        }
        .rotating-motif svg {
          filter: drop-shadow(0 0 10px rgba(178, 164, 108, 0.1));
        }
      `}} />
    </section>
  );
}
