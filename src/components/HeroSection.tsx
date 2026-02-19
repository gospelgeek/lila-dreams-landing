import { Heart } from "lucide-react";
import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

// Particle types: flower emojis + stars
const PARTICLES = ["🌸", "✦", "⋆", "🌺", "✿", "★", "✦", "·"];

const FallingParticles = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles: HTMLSpanElement[] = [];

    const createParticle = () => {
      const span = document.createElement("span");
      const symbol = PARTICLES[Math.floor(Math.random() * PARTICLES.length)];
      span.textContent = symbol;
      const size = Math.random() * 14 + 8; // 8–22px
      const left = Math.random() * 100;
      const duration = Math.random() * 8 + 6; // 6–14s
      const delay = Math.random() * 6;
      const opacity = Math.random() * 0.45 + 0.15;
      const drift = (Math.random() - 0.5) * 60;

      span.style.cssText = `
        position:absolute;
        top:-30px;
        left:${left}%;
        font-size:${size}px;
        opacity:${opacity};
        color: hsl(200,100%,85%);
        pointer-events:none;
        animation: fall ${duration}s ${delay}s linear infinite;
        --drift: ${drift}px;
        user-select:none;
      `;
      container.appendChild(span);
      particles.push(span);
    };

    for (let i = 0; i < 28; i++) createParticle();

    return () => particles.forEach((p) => p.remove());
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    />
  );
};

export interface HeroSectionHandle {
  playVideo: () => void;
}

const HeroSection = forwardRef<HeroSectionHandle>((_, ref) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useImperativeHandle(ref, () => ({
    playVideo: () => {
      videoRef.current?.play().catch(() => {});
    },
  }));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{background: "linear-gradient(135deg, hsl(200,95%,40%) 0%, hsl(220,85%,33%) 30%, hsl(240,75%,28%) 65%, hsl(250,70%,22%) 100%)"}}>
      <FallingParticles />
      {/* Radial glow overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{background: "radial-gradient(ellipse 70% 60% at 50% 35%, hsla(200,100%,70%,0.25) 0%, transparent 70%)"}} />
      {/* Bottom glow */}
      <div className="absolute inset-0 pointer-events-none" style={{background: "radial-gradient(ellipse 80% 40% at 50% 100%, hsla(230,80%,55%,0.3) 0%, transparent 65%)"}} />
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-3 h-3 rounded-full bg-quince-gold opacity-70 animate-pulse" />
        <div className="absolute top-40 right-20 w-2 h-2 rounded-full bg-quince-rose opacity-50 animate-pulse delay-700" />
        <div className="absolute bottom-32 left-1/4 w-4 h-4 rounded-full bg-quince-gold opacity-40 animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-quince-rose opacity-60 animate-pulse delay-500" />
        <div className="absolute top-1/2 left-16 w-2 h-2 rounded-full opacity-50 animate-pulse delay-300" style={{background: "hsl(200,95%,80%)"}} />
        <div className="absolute bottom-48 right-16 w-3 h-3 rounded-full opacity-40 animate-pulse delay-900" style={{background: "hsl(200,95%,75%)"}} />
      </div>

      <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center relative z-10">
        {/* Video */}
        <div className="relative mb-8">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-quince-gold/40 overflow-hidden shadow-2xl">
            <video
              ref={videoRef}
              src="/saludo.mp4"
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-quince-rose rounded-full p-2 shadow-lg">
            <Heart className="w-5 h-5 text-accent-foreground" fill="currentColor" />
          </div>
        </div>

        {/* Name */}
        <p className="font-elegant text-lg md:text-xl tracking-widest uppercase mb-2" style={{color: "hsla(200,100%,85%,0.9)"}}>
          Mis XV Años
        </p>
        <h1 className="font-script text-6xl md:text-8xl lg:text-9xl leading-tight" style={{color: "hsl(0,0%,100%)", textShadow: "0 2px 20px hsla(200,100%,70%,0.5)"}}>
          Melany Vanessa
        </h1>
        <p className="font-elegant text-base md:text-lg tracking-widest mb-4" style={{color: "hsla(200,80%,85%,0.75)"}}>
          Llanos Bocanegra
        </p>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-16 h-px bg-quince-gold/60" />
          <span className="text-quince-gold text-xl">✦</span>
          <div className="w-16 h-px bg-quince-gold/60" />
        </div>

        {/* Event details */}
        <p className="font-elegant text-xl md:text-2xl italic mb-2" style={{color: "hsla(0,0%,100%,0.85)"}}>
          Sábado 21 de Marzo, 2026
        </p>
        <p className="font-body text-sm md:text-base tracking-wide" style={{color: "hsla(200,80%,85%,0.7)"}}>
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
});

export default HeroSection;
