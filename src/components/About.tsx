import logro from "../assets/icons/logro.svg"
import valor from "../assets/icons/valor.svg"
import vision from "../assets/icons/vision.svg"

function About() {
  return (
    <section id="nosotros" className="py-24 bg-atypic-graphite relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-atypic-violet rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-atypic-neon-pink mb-4">QUIÉNES SOMOS</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-atypic-neon-pink to-atypic-violet mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <p className="text-lg md:text-xl text-atypic-smoke/80 leading-relaxed text-center">
            Somos una productora cultural dedicada a promover el talento musical independiente en Huánuco y el Perú.
            En Atypic Sessions unimos arte, música y comunidad para crear experiencias auténticas y memorables.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Misión */}
          <div className="bg-atypic-metallic p-8 rounded-xl border border-atypic-metallic hover:border-atypic-neon-pink transition-all group">
            <img src={logro} alt="Misión" className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-atypic-neon-pink">Misión</h3>
            <p className="text-atypic-smoke/70 leading-relaxed">
              Promover el talento emergente a través de eventos culturales de alta calidad.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-atypic-metallic p-8 rounded-xl border border-atypic-metallic hover:border-atypic-violet transition-all group">
            <img src={vision} alt="Visión" className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-atypic-violet">Visión</h3>
            <p className="text-atypic-smoke/70 leading-relaxed">
              Ser la plataforma musical más influyente del centro del país.
            </p>
          </div>

          {/* Valores */}
          <div className="bg-atypic-metallic p-8 rounded-xl border border-atypic-metallic hover:border-atypic-neon-pink transition-all group">
            <img src={valor} alt="Valores" className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-atypic-neon-pink">Valores</h3>
            <p className="text-atypic-smoke/70 leading-relaxed">
              Autenticidad · Creatividad · Comunidad · Pasión · Profesionalismo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
