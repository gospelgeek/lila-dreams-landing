import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";

const photos = [
  { id: 1, src: gallery1, alt: "Melany bebé" },
  { id: 2, src: gallery2, alt: "Melany sonriendo de bebé" },
  { id: 3, src: gallery3, alt: "Melany de niña" },
  { id: 4, src: gallery4, alt: "Melany pequeña sonriendo" },
  { id: 5, src: gallery5, alt: "Melany con sombrero" },
  { id: 6, src: gallery6, alt: "Melany elegante" },
  { id: 7, src: gallery8, alt: "Melany con lentes" },
  { id: 8, src: gallery9, alt: "Melany en vestido lila" },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % photos.length);
    }
  };

  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <section className="py-20 md:py-28" style={{background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(215,60%,94%) 40%, hsl(218,55%,91%) 60%, hsl(var(--background)) 100%)"}}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-quince-rose font-elegant text-lg tracking-widest uppercase mb-2">
            Momentos especiales
          </p>
          <h2 className="font-script text-4xl md:text-6xl text-foreground">
            Galería
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 max-w-5xl mx-auto">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border shadow-md bg-card cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={selectedIndex !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 bg-foreground/95 border-none overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedIndex !== null ? photos[selectedIndex].alt : "Imagen"}
          </DialogTitle>
          {selectedIndex !== null && (
            <div className="relative flex items-center justify-center min-h-[50vh] md:min-h-[70vh]">
              <img
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].alt}
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />

              {/* Navigation */}
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/20 hover:bg-background/40 rounded-full p-2 text-primary-foreground transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/20 hover:bg-background/40 rounded-full p-2 text-primary-foreground transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Counter */}
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary-foreground/70 text-sm font-body">
                {selectedIndex + 1} / {photos.length}
              </span>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
