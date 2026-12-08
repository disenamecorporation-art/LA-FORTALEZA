import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'Contacto — Soporte 24/7',
    'Contáctanos para asesoría técnica sobre repuestos originales Suzuki y envíos nacionales.'
  );

  const addToast = useStore((s) => s.addToast);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    modeloMoto: '',
    mensaje: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.correo.includes('@') || !form.mensaje.trim()) {
      addToast('Por favor completa todos los campos requeridos.', 'error');
      return;
    }
    setSent(true);
    addToast('Mensaje enviado. Nuestro equipo técnico te responderá pronto.', 'success');
  };

  return (
    <div className="bg-[#F6F8FC]/70 min-h-[75vh] py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
            Estamos aquí para <span className="text-[#0B3C9E]">ayudarte</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569]">
            ¿Buscas un repuesto específico o necesitas ayuda con tu pedido? Escríbenos y un especialista te atenderá.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                Icon: MapPin,
                title: 'Tienda Física',
                line1: 'Avenida Principal de Palo Verde, Edificio La Fortaleza, Local A 01',
                line2: 'Atención directa en mostrador',
                href: undefined as string | undefined,
              },
              {
                Icon: Phone,
                title: 'Teléfono y WhatsApp',
                line1: '0412-3085281',
                line2: 'Escríbenos directo por WhatsApp',
                href: 'https://wa.me/584123085281',
              },
              {
                Icon: Mail,
                title: 'Correo Electrónico',
                line1: 'motopartes.lafortaleza2013@gmail.com',
                line2: 'Atención y consultas por correo',
                href: 'mailto:motopartes.lafortaleza2013@gmail.com',
              },
              {
                Icon: Clock,
                title: 'Horario de Atención',
                line1: 'Lunes a Sábado: 9:00 AM – 5:00 PM',
                line2: 'Domingos: Cerrado',
                href: undefined as string | undefined,
              },
            ].map(({ Icon, title, line1, line2, href }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-[22px] bg-white p-5 shadow-fortaleza border border-[#E5EAF3]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FD] text-[#0B3C9E]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-extrabold text-[#0A1F5C]">
                    {title}
                  </h2>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block text-sm font-semibold text-[#0B3C9E] hover:underline mt-0.5 break-all"
                    >
                      {line1}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-[#334155] mt-0.5">{line1}</p>
                  )}
                  <p className="text-xs text-[#64748B] mt-0.5">{line2}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-[26px] bg-white p-6 sm:p-8 shadow-fortaleza border border-[#E5EAF3]">
            {sent ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#0A1F5C]">
                  ¡Consulta recibida!
                </h2>
                <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
                  Gracias {form.nombre}. Un asesor experto en Suzuki revisará tu solicitud y se pondrá en contacto muy pronto.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ nombre: '', correo: '', modeloMoto: '', mensaje: '' });
                  }}
                  className="mt-6 rounded-full bg-[#0A1F5C] px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-2">
                  Envíanos tu consulta técnica
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Tu nombre"
                      className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.correo}
                      onChange={(e) => setForm({ ...form, correo: e.target.value })}
                      placeholder="correo@ejemplo.com"
                      className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Modelo y año de tu Suzuki (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.modeloMoto}
                    onChange={(e) => setForm({ ...form, modeloMoto: e.target.value })}
                    placeholder="Ej. Suzuki GSX-R750 2021"
                    className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    ¿Qué repuesto necesitas? *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="Indícanos el repuesto, SKU o consulta..."
                    className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-3 text-sm focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1F5C] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
