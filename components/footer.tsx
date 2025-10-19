export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">✨</span>
              </div>
              <span className="font-bold">Belleza Elegante</span>
            </div>
            <p className="text-background/70">Tu salón de belleza de confianza desde 2014</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#servicios" className="hover:text-background transition">
                  Cabello
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-background transition">
                  Uñas
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-background transition">
                  Tratamientos
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-background transition">
                  Depilación
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#nosotros" className="hover:text-background transition">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-background transition">
                  Galería
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-background transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition"
              >
                <span className="text-sm">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition"
              >
                <span className="text-sm">📷</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition"
              >
                <span className="text-sm">𝕏</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/70">
          <p>&copy; 2025 Belleza Elegante. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
