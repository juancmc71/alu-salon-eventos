import { Sparkles, Music, Wine, Users, Palmtree, Dribbble } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const services = [
  {
    icon: Users,
    title: 'Renta de Salón',
    description: 'Espacios amplios con capacidad para eventos de todos los tamaños',
  },
  {
    icon: Sparkles,
    title: 'Montaje Temático',
    description: 'Decoración personalizada según el estilo de tu celebración',
  },
  {
    icon: Wine,
    title: 'Barra de Bebidas',
    description: 'Servicio completo de bar con bebidas premium',
  },
  {
    icon: Music,
    title: 'DJ e Iluminación',
    description: 'Sonido profesional y efectos de luz espectaculares',
  },
  {
    icon: Dribbble,
    title: 'Zona de Billar',
    description: 'Área recreativa para el entretenimiento de tus invitados',
  },
  {
    icon: Palmtree,
    title: 'Terraza al Aire Libre',
    description: 'Espacios exteriores para cócteles y convivencia',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Servicios Completos</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
            Lo Que <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">Ofrecemos</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Servicios de clase mundial para cada aspecto de tu celebración
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 border border-slate-200 hover:border-amber-400/30">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-amber-500/10 rounded-xl transition-all duration-300" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-amber-100 to-amber-50 mb-6 group-hover:from-amber-200 group-hover:to-amber-100 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
