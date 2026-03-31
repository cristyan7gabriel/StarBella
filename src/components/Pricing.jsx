import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Pricing() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%'
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const categories = [
    {
      title: "Cabelos & Mechas",
      services: ["Mechas Criativas", "Morena Iluminada", "Coloração Premium", "Corte & Visagismo", "Cronograma Capilar"],
      featured: true
    },
    {
      title: "Beleza & Eventos",
      services: ["Maquiagem Social", "Penteados Exclusivos", "Dia da Noiva", "Sobrancelhas", "Cílios"],
      featured: false
    },
    {
      title: "Unhas & Bem-estar",
      services: ["Manicure & Pedicure", "Alongamento em Gel", "Blindagem", "Spa dos Pés", "Banho de Cristal"],
      featured: false
    }
  ];

  return (
    <section ref={sectionRef} id="servicos-lista" className="py-24 md:py-32 px-4 bg-background relative border-t border-accent/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <div className="h-12 w-[1px] bg-accent mx-auto mb-6" />
          <h2 className="font-drama italic text-5xl md:text-7xl mb-6 text-primary tracking-tight">Menu de Experiências</h2>
          <p className="font-data text-primary/50 text-lg max-w-xl mx-auto font-light leading-relaxed">
            Consulte disponibilidade e agende sua transformação exclusiva via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              ref={el => cardsRef.current[idx] = el}
              className={`rounded-[2rem] p-10 flex flex-col transition-all duration-500 border ${
                cat.featured 
                  ? 'bg-primary text-white border-accent/30 shadow-2xl scale-105 z-10' 
                  : 'bg-white text-primary border-accent/10 shadow-xl'
              }`}
            >
              <h3 className={`font-drama italic text-3xl mb-8 ${cat.featured ? 'text-accent' : 'text-primary'}`}>
                {cat.title}
              </h3>
              
              <ul className={`space-y-4 mb-12 flex-1 font-data text-sm md:text-base ${cat.featured ? 'text-white/70' : 'text-primary/60'} font-light`}>
                {cat.services.map((service, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-accent" />
                    {service}
                  </li>
                ))}
              </ul>

              <a 
                href="https://wa.me/5562983011514"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full font-data text-xs font-bold uppercase tracking-[0.2em] py-4 rounded-full text-center transition-all ${
                  cat.featured 
                    ? 'bg-accent text-white hover:bg-gold-dark shadow-lg shadow-gold/20' 
                    : 'bg-primary text-white hover:bg-black/80'
                }`}
              >
                Consultar & Agendar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
