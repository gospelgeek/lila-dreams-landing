import { Heart } from "lucide-react";

const ParentsWords = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <p className="text-quince-rose font-elegant text-lg tracking-widest uppercase mb-2">
            Con todo nuestro amor
          </p>
          <h2 className="font-script text-4xl md:text-6xl text-foreground">
            Palabras de los Padres
          </h2>
        </div>

        <div className="relative bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border">
          {/* Decorative corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-quince-gold/40 rounded-tl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-quince-gold/40 rounded-br-lg" />

          <div className="flex justify-center mb-6">
            <Heart className="w-8 h-8 text-quince-rose opacity-60" fill="currentColor" />
          </div>

          <blockquote className="font-elegant text-lg md:text-xl text-foreground/85 leading-relaxed text-center italic">
            "Hija querida, desde el momento en que llegaste a nuestras vidas, 
            cada día ha sido una bendición. Hoy celebramos no solo tus quince años, 
            sino la mujer maravillosa en la que te estás convirtiendo. 
            Que este nuevo capítulo esté lleno de sueños cumplidos, 
            risas interminables y todo el amor que mereces. 
            Te amamos con todo el corazón."
          </blockquote>

          <p className="text-center mt-8 font-body text-muted-foreground tracking-wide text-sm">
            — Con amor, Mamá y Papá
          </p>
        </div>
      </div>
    </section>
  );
};

export default ParentsWords;
