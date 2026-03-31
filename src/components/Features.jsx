import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ServiceCard = ({ title, description, image }) => {
  return (
    <div className="bg-white rounded-3xl p-4 border border-accent/10 shadow-xl min-h-[420px] flex flex-col group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-accent/30">
      <div className="relative h-72 w-full rounded-2xl overflow-hidden mb-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
      </div>
      <div className="px-4 pb-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-drama italic text-2xl mb-3 text-primary group-hover:text-accent transition-colors tracking-tight">{title}</h3>
          <p className="font-data text-sm text-primary/60 leading-relaxed">{description}</p>
        </div>
        <a 
          href="https://wa.me/5562983011514" 
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-accent font-data text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all duration-300"
        >
          Agendar horário <span className="text-xl">→</span>
        </a>
      </div>
    </div>
  );
};

export default function Features() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "Cabelos & Mechas",
      description: "Especialistas em loiros deslumbrantes e morenas iluminadas, utilizando as melhores técnicas e produtos do mercado.",
      image: "/images/service-hair.png"
    },
    {
      title: "Maquiagem Social",
      description: "Realçando sua beleza natural com glams sofisticados e técnicas de alta durabilidade para seus momentos especiais.",
      image: "/images/service-makeup.png"
    },
    {
      title: "Nails & Estética",
      description: "Cuidado completo para suas mãos com esmaltações modernas e tratamentos que elevam sua autoestima.",
      image: "/images/service-nails.png"
    }
  ];

  return (
    <section ref={sectionRef} id="servicos" className="w-full py-24 md:py-32 px-4 md:px-8 bg-background relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 border border-accent/30 rounded-full mb-6">
            <span className="font-data text-[10px] uppercase tracking-[0.4em] text-accent font-black">Excelência em cada detalhe</span>
          </div>
          <h2 className="font-drama italic text-5xl md:text-7xl text-primary mb-6 drop-shadow-sm">Serviços Premium</h2>
          <p className="font-data text-primary/50 max-w-2xl mx-auto text-lg leading-relaxed font-light italic">
            Uma curadoria exclusiva de tratamentos feitos para transformar não apenas seu visual, mas como você se sente.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div key={index} ref={el => cardsRef.current[index] = el}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
