import { useState } from 'react';
import { Mail, Instagram, Music as TikTok, Send } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Otro',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Form submitted:', formData);
    setSubmitStatus('success');
    setIsSubmitting(false);

    setFormData({
      name: '',
      email: '',
      subject: 'Otro',
      message: ''
    });

    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contacto" className="py-24 bg-atypic-graphite relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-atypic-neon-pink rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-atypic-neon-pink mb-4">CONTÁCTANOS</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-atypic-neon-pink to-atypic-violet mx-auto mb-8"></div>
          <p className="text-lg text-atypic-smoke/80">
            ¿Tienes una idea? ¿Quieres colaborar? Escríbenos y hagamos algo increíble juntos.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold mb-2 text-atypic-smoke">
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-atypic-metallic border border-atypic-metallic rounded-lg focus:outline-none focus:border-atypic-neon-pink text-atypic-smoke transition-colors"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold mb-2 text-atypic-smoke">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-atypic-metallic border border-atypic-metallic rounded-lg focus:outline-none focus:border-atypic-neon-pink text-atypic-smoke transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-bold mb-2 text-atypic-smoke">
                  Asunto
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-atypic-metallic border border-atypic-metallic rounded-lg focus:outline-none focus:border-atypic-neon-pink text-atypic-smoke transition-colors"
                >
                  <option value="Artista">Artista</option>
                  <option value="Auspicio">Auspicio</option>
                  <option value="Evento">Evento</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold mb-2 text-atypic-smoke">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-atypic-metallic border border-atypic-metallic rounded-lg focus:outline-none focus:border-atypic-neon-pink text-atypic-smoke transition-colors resize-none"
                  placeholder="Cuéntanos sobre tu proyecto o consulta..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-atypic-neon-pink hover:bg-atypic-neon-pink/90 disabled:bg-atypic-neon-pink/50 text-white font-bold rounded-lg transition-all transform hover:scale-105 disabled:scale-100 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <span>Enviar mensaje</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-center">
                  <p className="text-green-500 font-bold">Mensaje enviado con éxito</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-center">
                  <p className="text-red-500 font-bold">Error al enviar el mensaje</p>
                </div>
              )}
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-atypic-neon-pink/10 to-atypic-violet/10 border border-atypic-metallic rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-atypic-neon-pink">Encuéntranos</h3>

              <div className="space-y-6">
                <a
                  href="mailto:atypicsessions@gmail.com"
                  className="flex items-center space-x-4 text-atypic-smoke/80 hover:text-atypic-neon-pink transition-colors group"
                >
                  <div className="p-3 bg-atypic-metallic rounded-lg group-hover:bg-atypic-neon-pink/20 transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-atypic-smoke/60">Email</p>
                    <p className="font-bold">atypicsessions@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/atypicsessions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 text-atypic-smoke/80 hover:text-atypic-neon-pink transition-colors group"
                >
                  <div className="p-3 bg-atypic-metallic rounded-lg group-hover:bg-atypic-neon-pink/20 transition-colors">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-atypic-smoke/60">Instagram</p>
                    <p className="font-bold">@atypicsessions</p>
                  </div>
                </a>

                <a
                  href="https://tiktok.com/@atypicsessions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 text-atypic-smoke/80 hover:text-atypic-neon-pink transition-colors group"
                >
                  <div className="p-3 bg-atypic-metallic rounded-lg group-hover:bg-atypic-neon-pink/20 transition-colors">
                    <TikTok className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-atypic-smoke/60">TikTok</p>
                    <p className="font-bold">@atypicsessions</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-atypic-violet/10 to-atypic-neon-pink/10 border border-atypic-metallic rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-atypic-violet">¿Eres artista?</h3>
              <p className="text-atypic-smoke/70 leading-relaxed mb-4">
                Si eres una banda o artista emergente y quieres formar parte de una futura edición de Atypic Sessions,
                contáctanos. Estamos siempre buscando nuevos talentos.
              </p>
              <button className="px-6 py-3 bg-atypic-violet hover:bg-atypic-violet/90 text-white font-bold rounded-lg transition-all">
                Postular ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
