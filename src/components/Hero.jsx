import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        [textRef1.current, textRef2.current, btnRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-[100dvh] flex items-center justify-start overflow-hidden bg-primary px-4 md:px-0">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center object-cover opacity-60 scale-105"
        style={{ backgroundImage: `url('/images/hero-bg.png')` }}
      />
      {/* Elegant Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-8 md:p-12 lg:p-20 mt-10 w-full max-w-6xl mx-auto flex flex-col justify-center">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-[1px] w-12 bg-accent" />
          <span className="font-data text-accent uppercase tracking-[0.3em] text-xs font-bold">Studio Hair & Beauty</span>
        </div>
        
        <h1 className="flex flex-col gap-1 text-surface mb-10">
          <span ref={textRef1} className="font-drama italic text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[11rem] leading-[0.8] text-white opacity-0 break-words drop-shadow-2xl">
            Star Bella
          </span>
          <span ref={textRef2} className="font-heading font-medium text-xl md:text-2xl lg:text-3xl tracking-[0.2em] uppercase text-accent/90 opacity-0 mt-4">
            Elevando sua autoestima
          </span>
        </h1>

        <div className="flex">
          <a 
            ref={btnRef} 
            href="https://wa.me/5562983011514"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic bg-accent text-white font-data text-sm md:text-base font-bold px-10 py-5 rounded-full opacity-0 shadow-2xl border border-white/10 hover:bg-gold-dark transition-all"
          >
            <span>Agendar Experiência Star Bella</span>
          </a>
        </div>
      </div>
    </section>
  );
}
