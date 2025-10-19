"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">✨</span>
          </div>
          <span className="text-xl font-bold text-foreground">Belleza Elegante</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#servicios" className="text-foreground hover:text-primary transition">
            Servicios
          </a>
          <a href="#galeria" className="text-foreground hover:text-primary transition">
            Galería
          </a>
          <a href="#nosotros" className="text-foreground hover:text-primary transition">
            Nosotros
          </a>
          <a href="#contacto" className="text-foreground hover:text-primary transition">
            Contacto
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-4">
            <a href="#servicios" className="block text-foreground hover:text-primary transition">
              Servicios
            </a>
            <a href="#galeria" className="block text-foreground hover:text-primary transition">
              Galería
            </a>
            <a href="#nosotros" className="block text-foreground hover:text-primary transition">
              Nosotros
            </a>
            <a href="#contacto" className="block text-foreground hover:text-primary transition">
              Contacto
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
