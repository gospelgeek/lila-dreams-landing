import { Heart } from "lucide-react";
import melanyPhoto from "@/assets/melany-rostro.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-quince-sky via-secondary to-quince-indigo">
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-3 h-3 rounded-full bg-quince-gold opacity-60 animate-pulse" />
        <div className="absolute top-40 right-20 w-2 h-2 rounded-full bg-quince-rose opacity-40 animate-pulse delay-700" />
        <div className="absolute bottom-32 left-1/4 w-4 h-4 rounded-full bg-quince-gold opacity-30 animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-quince-rose opacity-50 animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center relative z-10">
        {/* Photo placeholder */}
        <div className="relative mb-8">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-quince-gold/40 overflow-hidden shadow-2xl">
            <img
              src="/placeholder.svg"
              alt="Foto de la quinceañera"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-quince-rose rounded-full p-2 shadow-lg">
            <Heart className="w-5 h-5 text-accent-foreground" fill="currentColor" />
          </div>
        </div>

        {/* Name */}
        <p className="text-muted-foreground font-elegant text-lg md:text-xl tracking-widest uppercase mb-2">
          Mis XV Años
        </p>
        <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-foreground leading-tight">
          Melany Vanessa
        </h1>
        <p className="font-elegant text-base md:text-lg text-foreground/60 tracking-widest mb-4">
          Llanos Bocanegra
        </p>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-16 h-px bg-quince-gold/60" />
          <span className="text-quince-gold text-xl">✦</span>
          <div className="w-16 h-px bg-quince-gold/60" />
        </div>

        {/* Event details */}
        <p className="font-elegant text-xl md:text-2xl text-foreground/80 italic mb-2">
          Sábado 21 de Marzo, 2026
        </p>
        <p className="text-muted-foreground font-body text-sm md:text-base tracking-wide">
          Salón de Eventos Casa Dival · Barrio Colseguros
        </p>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
          <path d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
