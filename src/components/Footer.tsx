import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../store/useStore';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const categories = useStore((s) => s.categories);
  const addToast = useStore((s) => s.addToast);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      addToast('Por favor ingresa un correo electrónico válido.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    addToast('¡Bienvenido a LA FORTALEZA! Te suscribiste a las novedades.', 'success');
  };

  return (
    <footer className="relative bg-[#0A1F5C] text-white overflow-hidden mt-auto">
      {/* Smooth Wavy Top Edge matching screenshot */}
      <div className="w-full overflow-hidden leading-none bg-white" aria-hidden="true">
        <svg
          viewBox="0 0 1440 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-11 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 18C260 48 540 52 820 30C1080 10 1290 6 1440 16V54H0V18Z"
            fill="#0A1F5C"
          />
        </svg>
      </div>

      {/* Bottom Corner Diagonal Red & Blue Racing Stripes */}
      <div
        className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-7 -rotate-45 bg-[#E10600]/90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-2 h-56 w-5 -rotate-45 bg-[#1D5FD6]/85"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-7 rotate-45 bg-[#E10600]/90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 right-2 h-56 w-5 rotate-45 bg-[#1D5FD6]/85"
        aria-hidden="true"
      />

      {/* TOP BAND: Exact Screenshot Layout (Logo | Pasión por la ruta | Newsletter Pill) */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-6 pb-10 border-b border-white/12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-7">
          {/* Left: Shield Logo + Vertical Divider */}
          <div className="flex items-center gap-5">
            <Link to="/" aria-label="LA FORTALEZA Inicio" className="shrink-0">
              <BrandLogo inverted className="h-20 w-auto sm:h-24 max-w-[160px]" />
            </Link>
            <div className="hidden sm:block h-12 w-px bg-white/30" aria-hidden="true" />
            <div className="sm:hidden">
              <p className="font-display text-lg font-extrabold tracking-tight">LA FORTALEZA</p>
              <p className="text-xs text-sky-200/80">Repuestos Originales Suzuki</p>
            </div>
          </div>

          {/* Center: "Pasión por la ruta" + Stroke-animated Curved Red Underline */}
          <div className="text-center">
            <p className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-white">
              Pasión por la ruta
            </p>
            <svg
              viewBox="0 0 140 14"
              fill="none"
              className="mx-auto mt-1 h-3 w-32"
              aria-hidden="true"
            >
              <motion.path
                d="M6 10.5C42 4.5 92 3.5 134 7.5"
                stroke="#E10600"
                strokeWidth="4.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          {/* Right: White Pill Newsletter Input + Circular Red Paper-Plane Button */}
          <form
            onSubmit={handleSubscribe}
            className="relative flex w-full max-w-[380px] items-center rounded-full bg-white p-1.5 pl-4 shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
          >
            <Mail className="h-4 w-4 text-[#0A1F5C] shrink-0 mr-2.5" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                subscribed
                  ? '¡Gracias por suscribirte!'
                  : 'Suscríbete para recibir novedades'
              }
              aria-label="Correo electrónico para suscribirse"
              className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none pr-2"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Suscribirse al boletín"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E10600] text-white shadow-md hover:bg-[#c50500] transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4 -translate-x-[1px]" strokeWidth={2.2} />
            </motion.button>
          </form>
        </div>
      </div>

      {/* LOWER BAND: Complete E-commerce Navigation Columns */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Tienda */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-200 mb-4">
              Tienda
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/tienda" className="hover:text-white transition-colors">
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link to="/tienda?etiqueta=Oferta" className="hover:text-white transition-colors">
                  Ofertas destacadas
                </Link>
              </li>
              <li>
                <Link to="/favoritos" className="hover:text-white transition-colors">
                  Mi lista de deseos
                </Link>
              </li>
              <li>
                <Link to="/carrito" className="hover:text-white transition-colors">
                  Mi carrito de compras
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-white transition-colors">
                  Sobre LA FORTALEZA
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Panel Administrador
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Categorías */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-200 mb-4">
              Categorías
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categoria/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Ayuda */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-200 mb-4">
              Ayuda al Motociclista
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  Centro de soporte 24/7
                </Link>
              </li>
              <li>
                <Link to="/tienda" className="hover:text-white transition-colors">
                  Catálogo de repuestos
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-white transition-colors">
                  Envíos nacionales y tarifas
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-white transition-colors">
                  Garantía de repuestos originales
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  Cambios y devoluciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-sky-200 mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E10600] shrink-0 mt-0.5" />
                <span>Avenida Principal de Palo Verde, Edificio La Fortaleza, Local A 01</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E10600] shrink-0" />
                <a
                  href="https://wa.me/584123085281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-white transition-colors"
                >
                  0412-3085281
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E10600] shrink-0" />
                <a
                  href="mailto:motopartes.lafortaleza2013@gmail.com"
                  className="break-all hover:text-white transition-colors"
                >
                  motopartes.lafortaleza2013@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#E10600] shrink-0" />
                <span>Lunes a Sábado: 9:00 AM – 5:00 PM</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { label: 'Instagram', Icon: Instagram },
                { label: 'Facebook', Icon: Facebook },
                { label: 'YouTube', Icon: Youtube },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#social"
                  onClick={(e) => {
                    e.preventDefault();
                    addToast(`Síguenos en ${label}: @lafortalezasuzuki`, 'info');
                  }}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#E10600] text-white transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Methods */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>© 2025 LA FORTALEZA. Todos los derechos reservados.</p>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="h-3.5 w-3.5 text-sky-300" />
              Visa · Mastercard
            </span>
            <span className="text-white/30">·</span>
            <span>Zelle</span>
            <span className="text-white/30">·</span>
            <span>Pago Móvil</span>
            <span className="text-white/30">·</span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              SSL Seguro
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
