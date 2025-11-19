import { Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-amber-500/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">
              ALU <span className="text-amber-400">Salón Eventos</span>
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              El escenario perfecto para tus momentos inolvidables en Monterrey, Nuevo León.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Menú</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-amber-400 transition-colors text-sm"
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-amber-400 transition-colors text-sm"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-amber-400 transition-colors text-sm"
                >
                  Paquetes
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-amber-400 transition-colors text-sm"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:8123467880" className="text-slate-400 hover:text-amber-400 transition-colors">
                  81 2346 7880
                </a>
              </li>
              <li>
                <a href="https://wa.me/528111230266" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                  WhatsApp: 81 1123 0266
                </a>
              </li>
              <li className="text-slate-400">
                Av. Abraham Lincoln 5862<br />Monterrey, N.L., México
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center hover:bg-amber-500 text-amber-400 hover:text-white transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center hover:bg-amber-500 text-amber-400 hover:text-white transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} ALU Salón Eventos. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
