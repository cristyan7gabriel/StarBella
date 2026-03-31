import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo(imageRef.current,
        { scale: 1.1, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        { 
          scale: 1, 
          opacity: 1, 
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.5, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );

      // Text stagger reveal
      gsap.fromTo(titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
          }
        }
      );

      const paragraphs = textContainerRef.current.querySelectorAll('p');
      gsap.fromTo(paragraphs,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textContainerRef.current,
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experiencia" className="w-full py-24 md:py-32 px-4 md:px-8 bg-primary text-background overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left: Beautiful Styling Photo */}
        <div className="w-full md:w-1/2 flex items-center justify-center md:justify-start">
          <div ref={imageRef} className="relative w-full max-w-sm md:max-w-md lg:max-w-lg aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-accent/20 group">
            <img 
              src="/images/philosophy-img.png" 
              alt="Star Bella Studio" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            {/* Soft gold overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
              <span className="font-drama italic text-2xl md:text-3xl tracking-wide text-white">Eleve sua autoestima</span>
              <div className="w-16 h-[2px] bg-accent mt-3"></div>
            </div>
          </div>
        </div>

        {/* Right: Dynamic Profile Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
          <div className="mb-6 inline-block md:mx-0 mx-auto px-4 py-1 bg-accent/10 border border-accent/20 rounded-full">
            <span className="font-data text-[10px] uppercase tracking-[0.3em] text-accent font-black">Nossa Essência</span>
          </div>
          <h2 ref={titleRef} className="font-drama italic text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-10 text-white">
            Onde a beleza encontra o <span className="text-accent underline decoration-[2px] underline-offset-[12px]">cuidado real.</span>
          </h2>
          
          <div ref={textContainerRef} className="flex flex-col gap-8 font-data text-background/60 text-lg md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0 font-light">
            <p>
              No <strong>Star Bella Studio Hair</strong>, acreditamos que a verdadeira beleza nasce da confiança. Nossa missão é proporcionar uma experiência de transformação que vai além do espelho.
            </p>
            <p>
              Com um ambiente sofisticado e uma equipe apaixonada pela arte de cuidar, cada detalhe foi pensado para que você se sinta única e acolhida desde o primeiro instante.
            </p>
            <p>
              Seja para um novo loiro deslumbrante, uma maquiagem marcante ou um tratamento restaurador, trazemos o que há de mais moderno em técnicas internacionais para realçar a sua melhor versão.
            </p>
          </div>
          
          <div className="mt-12">
            <a 
              href="https://wa.me/5562983011514"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic border border-accent/50 text-accent hover:bg-accent hover:text-white transition-all font-data text-sm font-bold uppercase tracking-widest px-10 py-4 rounded-full inline-block"
            >
              <span>Conhecer o Studio</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
