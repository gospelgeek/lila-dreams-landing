import { Heart } from "lucide-react";

const ParentsWords = () => {
  return (
    <section className="py-20 md:py-28" style={{background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(215,70%,93%) 50%, hsl(var(--background)) 100%)"}}>
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <p className="text-quince-rose font-elegant text-lg tracking-widest uppercase mb-2">
            Con todo nuestro amor
          </p>
          <h2 className="font-script text-4xl md:text-6xl text-foreground">
            Palabras de la Madre
          </h2>
        </div>

        <div className="relative bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border">
          {/* Decorative corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-quince-gold/40 rounded-tl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-quince-gold/40 rounded-br-lg" />

          <div className="flex justify-center mb-6">
            <Heart className="w-8 h-8 text-quince-rose opacity-60" fill="currentColor" />
          </div>

          <blockquote className="font-elegant text-lg md:text-xl text-foreground/85 leading-relaxed text-left italic space-y-4">
            <p>Mi niña hermosa,</p>
            <p>
              Hoy celebramos 15 años de tu vida, 15 años desde que llegaste a este mundo para llenar mis días de amor, de luz y de esperanza. Desde el primer momento en que te vi, supe que mi corazón ya no me pertenecía solo a mí… te pertenecía a ti.
            </p>
            <p>
              Verte crecer ha sido el regalo más grande de mi vida. He visto cómo te conviertes en una joven fuerte, noble, inteligente y con un corazón tan bonito como tu sonrisa. Me siento orgullosa de la persona que eres y de todo lo que aún vas a lograr.
            </p>
            <p>
              Quiero que nunca olvides lo valiosa que eres, que mereces amor, respeto y sueños grandes. Confía siempre en ti, en tu voz y en tu capacidad de alcanzar lo que te propongas. Yo estaré a tu lado en cada paso, en cada risa y en cada lágrima.
            </p>
          </blockquote>

          <p className="text-right mt-8 font-body text-muted-foreground tracking-wide text-sm">
            — Con amor, Mamá
          </p>
        </div>
      </div>
    </section>
  );
};

export default ParentsWords;
