import { CheckCircle, Guitar, Lightbulb, Users, Flame } from 'lucide-react';

function WhyUs() {
  const reasons = [
    {
      icon: CheckCircle,
      title: 'Experiencia comprobada',
      description: 'Más de dos ediciones exitosas con artistas locales y nacionales.'
    },
    {
      icon: Guitar,
      title: 'Identidad cultural',
      description: 'Promovemos la escena musical independiente de Huánuco.'
    },
    {
      icon: Lightbulb,
      title: 'Creatividad y estética',
      description: 'Cuidamos cada detalle visual y sensorial de la experiencia.'
    },
    {
      icon: Users,
      title: 'Red de aliados',
      description: 'Colaboramos con marcas, medios e instituciones culturales.'
    },
    {
      icon: Flame,
      title: 'Pasión real',
      description: 'Somos artistas produciendo para artistas.'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-atypic-violet/10 via-atypic-graphite to-atypic-neon-pink/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-atypic-neon-pink rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-atypic-violet rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-atypic-violet mb-4">¿POR QUÉ ELEGIRNOS?</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-atypic-violet to-atypic-neon-pink mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-atypic-smoke/80 max-w-4xl mx-auto leading-relaxed">
            En Atypic Sessions no solo producimos eventos: creamos comunidad, impulsamos talento y damos
            visibilidad a quienes tienen algo que decir a través de su música.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-atypic-metallic/50 backdrop-blur-sm p-8 rounded-xl border border-atypic-metallic hover:border-atypic-violet transition-all group"
              >
                <Icon className="w-12 h-12 text-atypic-neon-pink mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3 text-atypic-violet">
                  {reason.title}
                </h3>
                <p className="text-atypic-smoke/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
