'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Send } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Construir el mensaje para WhatsApp
    const phoneNumber = '528111230266' // Número con código de país (52 = México)
    const message = `Hola, me contacto desde el sitio web de ALU Salón Eventos\n\n*Datos de contacto:*\nNombre: ${formData.name}\nEmail: ${formData.email}\nTeléfono: ${formData.phone}\n\n*Mensaje:*\n${formData.message}`
    
    // Crear URL de WhatsApp Web
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    
    // Abrir WhatsApp en una nueva ventana
    window.open(whatsappUrl, '_blank')
    
    // Limpiar el formulario
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    })
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Ubicación & Contacto</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
            Comunícate con <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">Nosotros</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Estamos listos para hacer realidad el evento de tus sueños
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Location */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl hover:border-amber-400/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">Ubicación</h3>
                  <p className="text-slate-600 text-sm">
                    Av. Abraham Lincoln 5862<br />
                    Monterrey, Nuevo León, México
                  </p>
                  <a
                    href="https://waze.com/ul?q=Av.%20Abraham%20Lincoln%205862%2C%20Monterrey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-600 hover:text-amber-700 text-sm font-semibold mt-2 inline-flex items-center gap-1 transition-colors"
                  >
                    Abrir en Waze →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl hover:border-amber-400/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">Teléfono</h3>
                  <a
                    href="tel:8123467880"
                    className="text-slate-600 hover:text-amber-600 transition-colors font-semibold"
                  >
                    81 2346 7880
                  </a>
                  <br />
                  <a
                    href="https://wa.me/528123467880"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-600 hover:text-amber-700 text-sm font-semibold mt-2 inline-flex items-center gap-1 transition-colors"
                  >
                    Enviar WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.2744867456374!2d-100.43!3d25.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQxJzI0LjAiTiAxMDDCsDI1JzQ4LjAiVw!5e0!3m2!1sen!2smx!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-xl border border-slate-200 p-8">
            <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">Envíanos un Mensaje</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="Tu teléfono"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Cuéntanos sobre tu evento..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  required
                  className="border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-amber-500"
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-400 text-white hover:from-amber-400 hover:to-amber-300 font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/50">
                <Send className="mr-2 h-4 w-4" />
                Enviar por WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
