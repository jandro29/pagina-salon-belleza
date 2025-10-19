export default function Gallery() {
  const images = [
    { id: 1, query: "peinado profesional cabello largo" },
    { id: 2, query: "manicura uñas diseño moderno" },
    { id: 3, query: "coloración cabello profesional" },
    { id: 4, query: "pedicura uñas decoradas" },
    { id: 5, query: "corte cabello moderno" },
    { id: 6, query: "tratamiento capilar profesional" },
  ]

  return (
    <section id="galeria" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Galería de Trabajos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mira algunos de nuestros trabajos realizados con dedicación y profesionalismo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition group"
            >
              <img
                src={`/.jpg?height=300&width=300&query=${image.query}`}
                alt={`Trabajo ${image.id}`}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
