import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 px-8 rounded-t-[4rem] text-background mt-[-2rem] relative z-20 border-t border-accent/20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 border-b border-white/10 pb-16 mb-8">
        <div className="max-w-sm">
          <h2 className="font-drama italic text-4xl tracking-wide mb-6 text-white">Star Bella <span className="text-accent font-heading font-bold text-xs uppercase tracking-widest block mt-1">Studio Hair</span></h2>
          <p className="font-data font-light italic text-xl text-background/60 mb-8 leading-relaxed">
            Elevando sua autoestima através de transformações exclusivas e cuidado real.
          </p>
          <div className="flex items-center gap-3 font-data text-[10px] text-accent border border-accent/30 rounded-full px-4 py-2 w-max bg-accent/5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse relative">
                <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-50" />
            </div>
            ESTAMOS ATENDENDO HOJE
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto font-data text-sm">
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-[10px]">Navegação</h4>
            <ul className="space-y-4 text-background/40">
              <li><a href="#servicos" className="hover:text-accent transition-colors">Serviços</a></li>
              <li><a href="#experiencia" className="hover:text-accent transition-colors">Experiência</a></li>
              <li><a href="#avaliacao" className="hover:text-accent transition-colors">Avaliações</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-[10px]">Social</h4>
            <ul className="space-y-4 text-background/40">
              <li><a href="https://www.instagram.com/starbellastudiohair/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a></li>
              <li><a href="https://wa.me/5562983011514" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-[10px]">Contato</h4>
            <ul className="space-y-4 text-background/40 font-light">
              <li>(62) 98301-1514</li>
              <li>Goiânia - GO</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center font-data text-[10px] text-background/30 uppercase tracking-[0.2em]">
        <p>&copy; {new Date().getFullYear()} Star Bella Studio Hair. Todos os direitos reservados.</p>
        <p className="mt-4 md:mt-0 font-bold text-accent/50">Designed for Excellence</p>
      </div>
    </footer>
  );
}
