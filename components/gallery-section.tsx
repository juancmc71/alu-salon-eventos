'use client'

import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'

const images = [
  {
    src: '/elegant-wedding-reception-in-event-hall-with-chand.jpg',
    alt: 'Boda elegante',
  },
  {
    src: '/quincea-era-party-with-pink-decorations-and-balloo.jpg',
    alt: 'Quinceañera',
  },
  {
    src: '/corporate-event-setup-with-stage-and-professional-.jpg',
    alt: 'Evento corporativo',
  },
  {
    src: '/outdoor-terrace-at-night-with-string-lights-and-ta.jpg',
    alt: 'Terraza al aire libre',
  },
  {
    src: '/billiards-pool-table-area-in-modern-event-venue.jpg',
    alt: 'Zona de billar',
  },
  {
    src: '/elegant-gold-birthday.png',
    alt: 'Cumpleaños',
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Galería</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
            Nuestra <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">Galería</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Descubre nuestras instalaciones y los hermosos eventos que hemos realizado
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white rounded-full p-3 shadow-lg">
                  <svg className="w-6 h-6 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 border-0 bg-slate-900">
            {selectedImage && (
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Gallery image"
                className="w-full h-auto rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
