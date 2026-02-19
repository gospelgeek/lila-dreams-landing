import { MapPin, Clock, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16" style={{background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(218,70%,82%) 50%, hsl(225,75%,70%) 100%)"}}>
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="font-script text-3xl md:text-5xl text-foreground mb-8">
          ¡Te esperamos!
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-8">
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <MapPin className="w-5 h-5 text-quince-rose" />
            <span className="font-body text-sm font-medium text-foreground">
              Salón de Eventos Casa Dival
            </span>
            <span className="font-body text-xs text-muted-foreground">
              Diagonal 23 Autopista Sur # T9 - 12, Barrio Colseguros
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            <Clock className="w-5 h-5 text-quince-rose" />
            <span className="font-body text-sm font-medium text-foreground">Sábado 21 de Marzo, 2026</span>
            <span className="font-body text-xs text-muted-foreground">7:30 P.M.</span>
          </div>
        </div>

        {/* Dress code & details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-2 rounded-xl px-4 py-4 border border-border/50 backdrop-blur-sm" style={{background: "hsla(215,60%,75%,0.18)"}}>
            <span className="text-2xl">💌</span>
            <span className="font-elegant text-sm font-semibold text-foreground tracking-wide">Lluvia de sobres</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl px-4 py-4 border border-border/50 backdrop-blur-sm" style={{background: "hsla(215,60%,75%,0.18)"}}>
            <span className="text-2xl">🎩</span>
            <span className="font-elegant text-sm font-semibold text-foreground tracking-wide">Traje formal</span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl px-4 py-4 border border-border/50 backdrop-blur-sm" style={{background: "hsla(215,60%,75%,0.18)"}}>
            <span className="text-2xl">🎨</span>
            <span className="font-elegant text-xs font-semibold text-foreground tracking-wide text-center leading-relaxed">Agradecemos evitar el color azul y sus variaciones</span>
          </div>
        </div>

        {/* Google Maps embed */}
        <div className="rounded-xl overflow-hidden border border-border shadow-md mb-10 aspect-video max-w-2xl mx-auto">
          <iframe
            src="https://maps.google.com/maps?q=Diagonal+23+Autopista+Sur+%23+T9+-+12+Barrio+Colseguros&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Casa Dival"
          />
        </div>

        <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs">
          <span>Hecho con</span>
          <Heart className="w-3 h-3 text-quince-rose" fill="currentColor" />
          <span>para Melany Vanessa</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

