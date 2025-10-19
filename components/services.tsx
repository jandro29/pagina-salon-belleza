import { Scissors, Sparkles, Palette } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Cortes y Peinados",
    description: "Cortes modernos y peinados personalizados adaptados a tu estilo y tipo de cabello.",
  },
  {
    icon: Sparkles,
    title: "Tratamientos Capilares",
    description: "Tratamientos profesionales para hidratar, reparar y fortalecer tu cabello.",
  },
  {
    icon: Palette,
    title: "Coloración",
    description: "Tintes y coloraciones con técnicas avanzadas para un color duradero y vibrante.",
  },
  {
    icon: Sparkles,
    title: "Manicura y Pedicura",
    description: "Diseños de uñas personalizados con productos de calidad premium.",
  },
  {
    icon: Palette,
    title: "Extensiones de Uñas",
    description: "Extensiones de gel y acrílico con acabados perfectos y duraderos.",
  },
  {
    icon: Scissors,
    title: "Depilación",
    description: "Servicios de depilación profesional con técnicas seguras y efectivas.",
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios de belleza para que te sientas radiante
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
