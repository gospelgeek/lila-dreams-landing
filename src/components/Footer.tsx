import { MapPin, Clock, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 bg-gradient-to-b from-background to-quince-sky/30">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="font-script text-3xl md:text-5xl text-foreground mb-8">
          ¡Te esperamos!
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-10">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5 text-quince-rose" />
            <span className="font-body text-sm">
              Salón "La Rosa", Av. Reforma 123, CDMX
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="w-5 h-5 text-quince-rose" />
            <span className="font-body text-sm">6:00 PM</span>
          </div>
        </div>

        {/* Google Maps embed placeholder */}
        <div className="rounded-xl overflow-hidden border border-border shadow-md mb-10 aspect-video max-w-2xl mx-auto bg-muted flex items-center justify-center">
          <p className="text-muted-foreground text-sm font-body">
            📍 Aquí puedes insertar un mapa de Google Maps
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs">
          <span>Hecho con</span>
          <Heart className="w-3 h-3 text-quince-rose" fill="currentColor" />
          <span>para Valentina</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
