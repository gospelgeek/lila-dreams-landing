const photos = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  src: "/placeholder.svg",
  alt: `Foto ${i + 1}`,
}));

const Gallery = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-quince-rose font-elegant text-lg tracking-widest uppercase mb-2">
            Momentos especiales
          </p>
          <h2 className="font-script text-4xl md:text-6xl text-foreground">
            Galería
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 max-w-5xl mx-auto">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border shadow-md bg-card"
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
    </section>
  );
};

export default Gallery;
