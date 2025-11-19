'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-amber-500/10 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection('hero')}
            className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight hover:text-amber-400 transition-colors"
          >
            ALU <span className="text-amber-400">Salón Eventos</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Inicio
            </button>
            <button onClick={() => scrollToSection('about')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Sobre Nosotros
            </button>
            <button onClick={() => scrollToSection('services')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Servicios
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Galería
            </button>
            <button onClick={() => scrollToSection('packages')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Paquetes
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm">
              Contacto
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:bg-amber-500/20 hover:text-amber-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-3 bg-slate-800/50 rounded-lg px-4 py-4 mb-4">
            <button onClick={() => scrollToSection('hero')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Inicio
            </button>
            <button onClick={() => scrollToSection('about')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Sobre Nosotros
            </button>
            <button onClick={() => scrollToSection('services')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Servicios
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Galería
            </button>
            <button onClick={() => scrollToSection('packages')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Paquetes
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-slate-300 hover:text-amber-400 transition-colors text-left py-2 font-medium">
              Contacto
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
