export default function Contact() {
  const whatsappNumber = "34612345678" // Cambia esto por tu número
  const whatsappMessage = "Hola, me gustaría agendar una cita en vuestro salón."

  return (
    <section id="contacto" className="py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Ponte en Contacto</h2>
          <p className="text-lg text-muted-foreground">¿Listo para transformar tu belleza? Contáctanos hoy mismo</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card rounded-xl p-8 text-center border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Email</h3>
            <p className="text-muted-foreground">info@bellezaelegante.com</p>
          </div>

          <div className="bg-card rounded-xl p-8 text-center border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Teléfono</h3>
            <p className="text-muted-foreground">+34 612 345 678</p>
          </div>

          <div className="bg-card rounded-xl p-8 text-center border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Ubicación</h3>
            <p className="text-muted-foreground">Calle Principal 123, Madrid</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-12 text-center border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-4">¿Listo para agendar tu cita?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Haz clic en el botón de abajo para contactarnos directamente por WhatsApp y reservar tu turno
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition text-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.335 1.236-3.356 2.192-1.048 1.007-1.954 2.14-2.602 3.365-.718 1.37-1.077 2.84-1.077 4.369 0 1.529.359 2.999 1.077 4.369.648 1.225 1.554 2.358 2.602 3.365 1.021.956 2.118 1.689 3.356 2.192a9.87 9.87 0 004.255.949h.004c1.529 0 2.999-.359 4.369-1.077 1.225-.648 2.358-1.554 3.365-2.602 1.007-1.048 1.94-2.14 2.602-3.356.718-1.37 1.077-2.84 1.077-4.369 0-1.529-.359-2.999-1.077-4.369-.648-1.225-1.554-2.358-2.602-3.365-1.021-.956-2.118-1.689-3.356-2.192a9.87 9.87 0 00-4.255-.949" />
            </svg>
            Agendar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
