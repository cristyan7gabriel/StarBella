import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star } from 'lucide-react';

const ReviewCard = ({ name, date, text, avatar }) => {
  return (
    <div className="bg-white rounded-[2rem] p-8 flex flex-col justify-between shadow-xl border border-accent/10 min-h-[300px] transition-all duration-500 hover:shadow-2xl hover:border-accent/30 group">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-drama italic text-accent text-2xl uppercase overflow-hidden">
            {avatar ? <img src={avatar} alt={name} className="w-full h-full object-cover" /> : name.charAt(0)}
          </div>
          <div>
            <h4 className="font-drama italic text-xl text-primary">{name}</h4>
            <div className="flex gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
              ))}
            </div>
          </div>
        </div>
        <p className="font-data text-primary/60 text-base leading-relaxed mb-6 font-light italic">
          "{text}"
        </p>
      </div>
      <div className="flex items-center justify-between pt-6 border-t border-accent/5">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true" fill="#4285F4"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
          <span className="font-data text-[10px] uppercase tracking-widest text-primary/40 font-bold">Google Review</span>
        </div>
        <span className="font-data text-[10px] text-primary/30 uppercase tracking-tighter">{date}</span>
      </div>
    </div>
  );
};

export default function Reviews() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const reviews = [
    {
      name: "Janete Barra Souza Santana",
      date: "Há 6 anos",
      text: "Amo. Atendimento de excelência! Ambiente moderno e aconchegante. O cliente se sente bem acolhido pela equipe. Parabéns!",
    },
    {
      name: "Sonia Mfreitas",
      date: "Há 4 anos",
      text: "Sou cliente fidelizada, excelente equipe de profissionais e muito educados. E seguem as recomendações das organizações de saúde que é muito importante!!!",
    },
    {
      name: "Vanessa Miranda",
      date: "Há 5 anos",
      text: "Perfeito da entrada até a saída, recepção nota mil, trabalho perfeito 😍😍 pessoas Maravilhosas.",
    }
  ];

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

  return (
    <section ref={sectionRef} id="avaliacao" className="w-full py-24 md:py-32 px-4 md:px-8 bg-surface/30 relative overflow-hidden">
      {/* Dynamic Gold element */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[120px] -translate-x-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 border border-accent/20 rounded-full mb-6 bg-white/50 backdrop-blur-sm">
            <span className="font-data text-[10px] uppercase tracking-[0.4em] text-accent font-black">Feedback das Clientes</span>
          </div>
          <h2 className="font-drama italic text-5xl md:text-8xl text-primary mb-8 tracking-tight">Experiências Estrelares</h2>
          <div className="flex items-center justify-center gap-4 mb-4">
             <span className="font-heading font-black text-4xl text-primary drop-shadow-sm">5.0</span>
             <div className="flex items-center gap-1">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} className="w-6 h-6 fill-accent text-accent" />
               ))}
             </div>
          </div>
          <p className="font-data text-primary/40 max-w-2xl mx-auto text-lg leading-relaxed font-light italic">Depoimentos reais de quem viveu a transformação Star Bella.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {reviews.map((review, index) => (
            <div key={index} ref={el => cardsRef.current[index] = el} className="h-full">
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
        
        <div className="flex justify-center">
          <a 
            href="https://www.google.com/maps/place/Star+Bella+Studio+Hair" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-magnetic bg-primary text-white font-data text-xs font-bold uppercase tracking-[0.2em] px-12 py-5 rounded-full shadow-2xl hover:bg-black transition-all"
          >
            Ver todas as avaliações
          </a>
        </div>

      </div>
    </section>
  );
}
