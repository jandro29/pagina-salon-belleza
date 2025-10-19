export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96">
            <img
              src="/equipo-salon-belleza-profesional.jpg"
              alt="Nuestro equipo"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Sobre Nosotros</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Con más de 10 años de experiencia en la industria de la belleza, nuestro equipo de profesionales
              certificados se dedica a brindarte los mejores servicios.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Utilizamos productos de calidad premium y técnicas modernas para garantizar que cada cliente salga de
              nuestro salón sintiéndose hermoso y confiado.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">10+</div>
                <p className="text-muted-foreground">Años de experiencia</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <p className="text-muted-foreground">Clientes satisfechos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
