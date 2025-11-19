'use client'

import { Button } from '@/components/ui/button'
import { Phone } from 'lucide-react'

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="/elegant-event-hall-with-chandeliers-and-luxurious-.jpg"
          alt="ALU Salón Eventos"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/95 z-1" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="mb-8 inline-block">
          <span className="text-amber-400/80 text-sm font-semibold tracking-widest uppercase">✨ Experiencias Extraordinarias</span>
        </div>
        
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
          Tu Evento{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">Perfecto</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Espacios de ensueño en Monterrey para tus celebraciones más memorables
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 hover:from-amber-400 hover:to-amber-300 font-semibold text-base px-10 py-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/50 hover:shadow-2xl"
            onClick={scrollToContact}
          >
            Agenda tu Evento
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-amber-400/50 text-white hover:bg-amber-400/10 text-base px-8 py-6 rounded-lg transition-all duration-300"
            asChild
          >
            <a href="tel:8123467880">
              <Phone className="mr-2 h-5 w-5" />
              Llamar Ahora
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
