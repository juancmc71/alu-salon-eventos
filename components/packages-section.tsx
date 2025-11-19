'use client'

import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const packages = [
  {
    name: 'Paquete Básico',
    price: 'Desde $15,000',
    features: [
      'Hasta 100 invitados',
      '6 horas de evento',
      'Montaje básico de mesas y sillas',
      'Iluminación estándar',
      'Acceso a zona de billar',
      'Estacionamiento gratuito',
    ],
  },
  {
    name: 'Paquete Premium',
    price: 'Desde $25,000',
    features: [
      'Hasta 200 invitados',
      '8 horas de evento',
      'Decoración temática completa',
      'DJ profesional e iluminación premium',
      'Barra de bebidas premium',
      'Acceso a terraza',
      'Personal de servicio',
      'Estacionamiento VIP',
    ],
    featured: true,
  },
  {
    name: 'Paquete Todo Incluido',
    price: 'Desde $40,000',
    features: [
      'Hasta 300 invitados',
      '10 horas de evento',
      'Diseño y decoración personalizada',
      'DJ, iluminación y efectos especiales',
      'Barra libre premium',
      'Menú de banquete completo',
      'Coordinador de eventos dedicado',
      'Uso completo de instalaciones',
      'Fotografía y video profesional',
    ],
  },
]

export function PackagesSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="packages" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Paquetes Disponibles</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
            Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">Paquetes</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Elige el paquete perfecto para tu celebración
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-xl transition-all duration-300 ${
                pkg.featured
                  ? 'md:scale-105 bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl shadow-amber-500/20 border border-amber-400/30'
                  : 'bg-white text-slate-900 shadow-lg border border-slate-200 hover:shadow-xl hover:border-amber-400/30'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  ⭐ Más Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className={`text-3xl font-bold mb-8 ${pkg.featured ? 'text-amber-300' : 'text-amber-500'}`}>
                  {pkg.price}
                </p>
                
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        pkg.featured 
                          ? 'bg-amber-400/30' 
                          : 'bg-amber-100'
                      }`}>
                        <Check className={`w-3 h-3 ${pkg.featured ? 'text-amber-300' : 'text-amber-600'}`} />
                      </div>
                      <span className={`text-sm leading-relaxed ${pkg.featured ? 'text-slate-200' : 'text-slate-700'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                <Button
                  className={`w-full font-semibold py-3 rounded-lg transition-all duration-300 ${
                    pkg.featured
                      ? 'bg-gradient-to-r from-amber-400 to-amber-300 text-slate-900 hover:from-amber-300 hover:to-amber-200 shadow-lg hover:shadow-amber-500/50'
                      : 'bg-gradient-to-r from-amber-500 to-amber-400 text-white hover:from-amber-400 hover:to-amber-300'
                  }`}
                  onClick={scrollToContact}
                >
                  Solicitar Información
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
