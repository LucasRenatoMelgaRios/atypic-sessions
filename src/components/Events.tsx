import { Calendar, MapPin, Ticket } from 'lucide-react';

const atypicColors = {
  neonPink: '#FF006E',
  violet: '#8338EC'
};

function Events() {
  const events = [
    {
      title: 'Atypic Sessions Vol. 1',
      description: 'El inicio de la experiencia Atypic. Un showcase de artistas locales que marcó el nacimiento del movimiento.',
      gradient: 'from-atypic-violet/20 to-atypic-neon-pink/20'
    },
    {
      title: 'Atypic Sessions Vol. 2',
      description: 'Una noche mágica con talento nacional, sorteos, merch y comunidad. Una celebración de la música alternativa.',
      gradient: 'from-atypic-neon-pink/20 to-atypic-violet/20'
    },
    {
      title: 'Atypic Stars',
      description: 'Edición especial dedicada a nuevas voces y talentos emergentes.',
      gradient: 'from-atypic-violet/20 to-atypic-neon-pink/20'
    },
    {
      title: 'Acústicos Atypic',
      description: 'Sesiones íntimas grabadas en espacios únicos con artistas invitados.',
      gradient: 'from-atypic-neon-pink/20 to-atypic-violet/20'
    }
  ];

  return (
    <section id="eventos" className="py-24 bg-atypic-graphite relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-atypic-neon-pink rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-atypic-violet mb-4">EVENTOS</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-atypic-violet to-atypic-neon-pink mx-auto"></div>
        </div>

        <div className="bg-gradient-to-br from-atypic-neon-pink/10 to-atypic-violet/10 border-2 border-atypic-neon-pink rounded-2xl p-8 md:p-12 mb-16 text-center">
          <Ticket className="w-16 h-16 text-atypic-neon-pink mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold mb-4">PRÓXIMO EVENTO</h3>
          <p className="text-xl text-atypic-smoke/80 mb-6">Atypic Sessions Vol. 3</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-atypic-neon-pink" />
              <span>Próximamente</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-atypic-neon-pink" />
              <span>Huánuco, Perú</span>
            </div>
          </div>
          <button className="px-8 py-4 bg-atypic-neon-pink hover:bg-atypic-neon-pink/90 text-white font-bold rounded-lg transition-all transform hover:scale-105">
            Preventa Disponible
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${event.gradient} backdrop-blur-sm border border-atypic-metallic rounded-xl overflow-hidden hover:border-atypic-neon-pink transition-all group cursor-pointer`}
            >
              <div className={`h-48 bg-gradient-to-br ${event.gradient} flex items-center justify-center`}>
                <div className="text-6xl font-black text-atypic-smoke/20 group-hover:text-atypic-smoke/40 transition-colors">
                  {index + 1}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-atypic-neon-pink">{event.title}</h3>
                <p className="text-atypic-smoke/70 leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Events;
