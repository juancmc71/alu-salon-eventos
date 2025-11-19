export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-amber-500 text-sm font-semibold tracking-widest uppercase">Quiénes Somos</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mt-2">
              Hacemos Realidad Tus <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-400">Sueños</span>
            </h2>
          </div>
          
          <div className="space-y-6 text-center">
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto">
              En <strong>ALU Salón Eventos</strong>, somos especialistas en transformar tus visiones en experiencias inolvidables. Con más de una década de excelencia, nuestras instalaciones de clase mundial están diseñadas para superar expectativas.
            </p>
            
            <div className="pt-6">
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-500">15+</div>
                  <p className="text-slate-600 text-sm mt-1">Años de Experiencia</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-500">2000+</div>
                  <p className="text-slate-600 text-sm mt-1">Eventos Exitosos</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-500">500k+</div>
                  <p className="text-slate-600 text-sm mt-1">Invitados Felices</p>
                </div>
              </div>
            </div>
            
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto">
              Bodas de ensueño, quinceañeras mágicas, cumpleaños memorables, eventos corporativos de impacto. Todo con la dedicación y profesionalismo que mereces.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
