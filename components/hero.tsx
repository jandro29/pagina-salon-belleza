export default function Hero() {
  const whatsappNumber = "34612345678" // Cambia esto por tu número de WhatsApp
  const whatsappMessage = "Hola, me gustaría conocer más sobre vuestros servicios de belleza."

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
              Tu belleza es nuestra pasión
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Descubre nuestros servicios premium de cabello, uñas y tratamientos de belleza. Nos dedicamos a realzar tu
              belleza natural con técnicas modernas y productos de calidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.335 1.236-3.356 2.192-1.048 1.007-1.954 2.14-2.602 3.365-.718 1.37-1.077 2.84-1.077 4.369 0 1.529.359 2.999 1.077 4.369.648 1.225 1.554 2.358 2.602 3.365 1.021.956 2.118 1.689 3.356 2.192a9.87 9.87 0 004.255.949h.004c1.529 0 2.999-.359 4.369-1.077 1.225-.648 2.358-1.554 3.365-2.602 1.007-1.048 1.94-2.14 2.602-3.356.718-1.37 1.077-2.84 1.077-4.369 0-1.529-.359-2.999-1.077-4.369-.648-1.225-1.554-2.358-2.602-3.365-1.021-.956-2.118-1.689-3.356-2.192a9.87 9.87 0 00-4.255-.949" />
                </svg>
                Contactar por WhatsApp
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition"
              >
                Ver Servicios
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full">
            <img
              src="/salon-de-belleza-profesional-cabello-u-as.jpg"
              alt="Salón de belleza"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
