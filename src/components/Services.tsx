import { Mic2, Video, Handshake, Megaphone, ShoppingBag } from 'lucide-react';

const atypicColors = {
  neonPink: '#FF006E',
  violet: '#8338EC'
};

function Services() {
  const services = [
    {
      icon: Mic2,
      title: 'Producción de eventos musicales',
      description: 'Organización integral de conciertos, showcases y festivales locales.',
      color: 'text-atypic-neon-pink'
    },
    {
      icon: Video,
      title: 'Difusión y cobertura audiovisual',
      description: 'Creación de contenido profesional para artistas y marcas (videos, sesiones, entrevistas).',
      color: 'text-atypic-violet'
    },
    {
      icon: Handshake,
      title: 'Activaciones de marca y auspicios',
      description: 'Integración creativa de marcas dentro de experiencias culturales.',
      color: 'text-atypic-neon-pink'
    },
    {
      icon: Megaphone,
      title: 'Community y promoción artística',
      description: 'Apoyo en redes, campañas y estrategias para bandas y artistas emergentes.',
      color: 'text-atypic-violet'
    },
    {
      icon: ShoppingBag,
      title: 'Merchandising y stands',
      description: 'Producción y venta de artículos exclusivos del evento o del artista.',
      color: 'text-atypic-neon-pink'
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-atypic-graphite relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-atypic-violet rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-atypic-neon-pink mb-4">LO QUE HACEMOS</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-atypic-neon-pink to-atypic-violet mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-atypic-smoke/80 max-w-4xl mx-auto leading-relaxed">
            En Atypic Sessions transformamos la música en experiencias. Ofrecemos servicios que conectan
            artistas, marcas y público a través de eventos únicos y producción profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-atypic-metallic p-8 rounded-xl border border-atypic-metallic hover:border-atypic-neon-pink transition-all group"
              >
                <Icon
                  className={`w-12 h-12 mb-4 group-hover:scale-110 transition-transform ${service.color}`}
                />
                <h3 className={`text-xl font-bold mb-3 ${service.color}`}>
                  {service.title}
                </h3>
                <p className="text-atypic-smoke/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
