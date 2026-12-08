import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  CreditCard,
  Building2,
  Smartphone,
  DollarSign,
  Truck,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import {
  calculateCartTotals,
  useStore,
  type StoredOrder,
} from '../store/useStore';
import { usePageMeta } from '../hooks/usePageMeta';

type ShippingMethod = 'estandar' | 'express' | 'retiro';
type PaymentMethod = 'transferencia' | 'pago-movil' | 'zelle' | 'tarjeta';

const SHIPPING_OPTIONS: {
  id: ShippingMethod;
  title: string;
  eta: string;
  extraCost: number;
}[] = [
  { id: 'estandar', title: 'Envío Nacional Estándar (MRW / Zoom)', eta: '24–48 horas hábiles', extraCost: 0 },
  { id: 'express', title: 'Envío Express Prioritario', eta: 'Mismo día / 24h garantizado', extraCost: 8.5 },
  { id: 'retiro', title: 'Retiro en Tienda LA FORTALEZA', eta: 'Listo en 2 horas', extraCost: 0 },
];

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  desc: string;
  Icon: typeof CreditCard;
}[] = [
  { id: 'pago-movil', label: 'Pago Móvil', desc: 'Confirmación inmediata con referencia', Icon: Smartphone },
  { id: 'zelle', label: 'Zelle', desc: 'Transferencia en dólares sin comisiones', Icon: DollarSign },
  { id: 'transferencia', label: 'Transferencia Bancaria', desc: 'Banesco / Mercantil / Provincial', Icon: Building2 },
  { id: 'tarjeta', label: 'Tarjeta de Crédito / Débito', desc: 'Visa o Mastercard', Icon: CreditCard },
];

function buildWhatsAppOrderMessage(order: StoredOrder, couponCode: string | null): string {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}*${item.variant ? ` (${item.variant})` : ''}\n   Cant: ${item.quantity} × $${item.price.toFixed(2)} = *$${(item.quantity * item.price).toFixed(2)}*`
    )
    .join('\n');

  const lines = [
    `🏍️ *NUEVO PEDIDO — LA FORTALEZA SUZUKI*`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🧾 *Orden:* #${order.orderNumber}`,
    `📅 *Fecha:* ${order.createdAt}`,
    ``,
    `👤 *DATOS DEL CLIENTE*`,
    `• Nombre: ${order.customerName}`,
    `• Teléfono: ${order.phone}`,
    `• Correo: ${order.email}`,
    `• Ciudad / Estado: ${order.city}`,
    `• Dirección: ${order.address}`,
    ...(order.notes ? [`• Notas: ${order.notes}`] : []),
    ``,
    `🛒 *REPUESTOS SOLICITADOS (${order.itemsCount})*`,
    itemLines,
    ``,
    `📦 *ENVÍO Y PAGO*`,
    `• Envío: ${order.shippingLabel} (${order.shippingCost === 0 ? 'GRATIS' : `$${order.shippingCost.toFixed(2)}`})`,
    `• Método de pago: ${order.paymentLabel}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `• Subtotal: $${order.subtotal.toFixed(2)}`,
    ...(order.discount > 0
      ? [`• Descuento (${couponCode ?? 'Cupón'}): -$${order.discount.toFixed(2)}`]
      : []),
    `💰 *TOTAL A PAGAR: $${order.total.toFixed(2)}*`,
    ``,
    `Quedo atento para confirmar el pago y despacho. ¡Gracias!`,
  ];

  return lines.join('\n');
}

export function CheckoutPage() {
  usePageMeta('Finalizar Compra', 'Completa tu pedido y envíalo directo por WhatsApp en LA FORTALEZA.');

  const cart = useStore((s) => s.cart);
  const couponCode = useStore((s) => s.couponCode);
  const whatsappNumber = useStore((s) => s.whatsappNumber);
  const clearCart = useStore((s) => s.clearCart);
  const addOrder = useStore((s) => s.addOrder);
  const addToast = useStore((s) => s.addToast);

  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    estado: '',
    ciudad: '',
    direccion: '',
    notas: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('estandar');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pago-movil');
  const [receipt, setReceipt] = useState<{ order: StoredOrder; messageText: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const { subtotal, discount, shipping, itemCount } = calculateCartTotals(
    cart,
    couponCode
  );
  const activeShippingObj = SHIPPING_OPTIONS.find((s) => s.id === shippingMethod)!;
  const effectiveShipping =
    shippingMethod === 'retiro' ? 0 : shipping + activeShippingObj.extraCost;
  const grandTotal = Math.max(0, subtotal - discount) + effectiveShipping;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.nombre.trim()) nextErrors.nombre = 'Ingresa tu nombre completo.';
    if (!form.correo.includes('@')) nextErrors.correo = 'Correo electrónico inválido.';
    if (form.telefono.trim().length < 7) nextErrors.telefono = 'Ingresa un teléfono válido.';
    if (!form.estado.trim()) nextErrors.estado = 'Indica tu estado o región.';
    if (!form.ciudad.trim()) nextErrors.ciudad = 'Indica tu ciudad.';
    if (!form.direccion.trim()) nextErrors.direccion = 'Ingresa la dirección de entrega.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const triggerWhatsAppLink = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Revisa los campos obligatorios del formulario.', 'error');
      return;
    }

    const orderNumber = `LF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentObj = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)!;
    const createdAt = new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    const draftOrder: StoredOrder = {
      orderNumber,
      createdAt,
      customerName: form.nombre.trim(),
      email: form.correo.trim(),
      phone: form.telefono.trim(),
      city: `${form.ciudad.trim()}, ${form.estado.trim()}`,
      address: form.direccion.trim(),
      notes: form.notas.trim() || undefined,
      shippingLabel: activeShippingObj.title,
      paymentLabel: paymentObj.label,
      subtotal,
      discount,
      shippingCost: effectiveShipping,
      total: grandTotal,
      itemsCount: itemCount,
      items: cart.map((item) => ({
        name: item.name,
        variant: item.variant,
        quantity: item.quantity,
        price: item.price,
      })),
      status: 'Pendiente',
      whatsappUrl: '',
    };

    const messageText = buildWhatsAppOrderMessage(draftOrder, couponCode);
    const digitsOnly = (whatsappNumber || '584123085281').replace(/[^\d]/g, '');
    const cleanPhone =
      digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? `58${digitsOnly.slice(1)}`
        : digitsOnly || '584123085281';
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;

    const finalOrder: StoredOrder = {
      ...draftOrder,
      whatsappUrl,
    };

    addOrder(finalOrder);
    setReceipt({ order: finalOrder, messageText });
    clearCart();
    addToast('Pedido completado. Redirigiendo a WhatsApp...', 'success');

    // Automatically open WhatsApp with the full pre-filled order message
    triggerWhatsAppLink(whatsappUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyMessage = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.messageText);
      setCopied(true);
      addToast('Resumen del pedido copiado al portapapeles', 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      addToast('No se pudo copiar automáticamente', 'error');
    }
  };

  if (receipt) {
    const { order } = receipt;
    return (
      <div className="bg-[#F6F8FC]/70 min-h-[75vh] py-14 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl rounded-[28px] bg-white p-8 sm:p-10 text-center shadow-fortaleza border border-[#E5EAF3] relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-10 -right-8 h-36 w-12 -skew-x-[25deg] bg-[#E10600]/90" />
          <div className="pointer-events-none absolute -top-10 right-6 h-36 w-7 -skew-x-[25deg] bg-[#0B3C9E]/90" />

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-5"
          >
            <CheckCircle2 className="h-11 w-11" />
          </motion.div>

          <h1 className="font-display text-3xl font-extrabold text-[#0A1F5C]">
            ¡Pedido listo, {order.customerName}!
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Tu orden <strong className="text-[#0A1F5C]">#{order.orderNumber}</strong> fue generada con éxito. Si WhatsApp no se abrió automáticamente, pulsa el botón verde para enviar tu pedido ahora mismo.
          </p>

          {/* Primary WhatsApp Action Button */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(37,211,102,0.35)] hover:bg-[#1fb858] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Enviar Pedido por WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E] transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copiado' : 'Copiar resumen'}</span>
            </button>
          </div>

          <div className="mt-6 rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Número de pedido</span>
              <span className="font-mono-num font-bold text-[#0B3C9E]">#{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Artículos</span>
              <span className="font-bold text-[#0F172A]">{order.itemsCount} repuestos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Destino</span>
              <span className="font-bold text-[#0F172A]">{order.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Método de envío</span>
              <span className="font-bold text-[#0F172A]">{order.shippingLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Método de pago</span>
              <span className="font-bold text-[#0F172A]">{order.paymentLabel}</span>
            </div>
            <div className="flex justify-between border-t border-[#E5EAF3] pt-2.5 font-display text-lg font-extrabold text-[#0A1F5C]">
              <span>Total</span>
              <span className="text-[#0B3C9E] tabular-nums">${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/tienda"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-7 py-3 text-sm font-bold text-white hover:bg-[#0B3C9E]"
            >
              Seguir comprando
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center rounded-full border border-[#CBD5E1] px-6 py-3 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E]"
            >
              Volver al inicio
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#F6F8FC]/70 min-h-[70vh] py-16 px-4 text-center">
        <div className="mx-auto max-w-md rounded-[26px] bg-white p-10 shadow-fortaleza border border-[#E5EAF3]">
          <h1 className="font-display text-2xl font-extrabold text-[#0A1F5C]">
            Tu carrito está vacío
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Agrega al menos un repuesto Suzuki antes de finalizar tu compra.
          </p>
          <Link
            to="/tienda"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B3C9E] px-6 py-3 text-sm font-bold text-white"
          >
            Ir a la Tienda
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F8FC]/70 min-h-screen py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
            Finalizar <span className="text-[#0B3C9E]">Compra</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Billing, Shipping & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Customer & Address */}
            <div className="rounded-[24px] bg-white p-6 sm:p-7 shadow-fortaleza border border-[#E5EAF3]">
              <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-5">
                1. Datos de Facturación y Envío
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Nombre y apellido *
                  </label>
                  <input
                    type="text"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="Ej. Carlos Mendoza"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.nombre ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.nombre && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.nombre}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.correo ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.correo && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.correo}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    placeholder="+58 412 555-0192"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.telefono ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.telefono && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.telefono}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Estado / Provincia *
                  </label>
                  <input
                    type="text"
                    value={form.estado}
                    onChange={(e) => setForm({ ...form, estado: e.target.value })}
                    placeholder="Ej. Miranda / Carabobo"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.estado ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.estado && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.estado}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Ciudad *
                  </label>
                  <input
                    type="text"
                    value={form.ciudad}
                    onChange={(e) => setForm({ ...form, ciudad: e.target.value })}
                    placeholder="Ej. Caracas / Valencia"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.ciudad ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.ciudad && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.ciudad}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Dirección exacta o agencia de envíos *
                  </label>
                  <input
                    type="text"
                    value={form.direccion}
                    onChange={(e) => setForm({ ...form, direccion: e.target.value })}
                    placeholder="Avenida, edificio, oficina MRW/Zoom o punto de referencia"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white ${
                      errors.direccion ? 'border-[#E10600]' : 'border-[#E5EAF3]'
                    }`}
                  />
                  {errors.direccion && (
                    <p className="text-xs text-[#E10600] mt-1">{errors.direccion}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Notas del pedido (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.notas}
                    onChange={(e) => setForm({ ...form, notas: e.target.value })}
                    placeholder="Modelo y año exacto de tu Suzuki o indicaciones para el envío"
                    className="w-full rounded-xl border border-[#E5EAF3] px-4 py-2.5 text-sm bg-[#F6F8FC] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Method */}
            <div className="rounded-[24px] bg-white p-6 sm:p-7 shadow-fortaleza border border-[#E5EAF3]">
              <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-[#0B3C9E]" />
                2. Método de Envío
              </h2>

              <div className="space-y-3">
                {SHIPPING_OPTIONS.map((opt) => {
                  const active = shippingMethod === opt.id;
                  const priceLabel =
                    opt.id === 'retiro'
                      ? 'Gratis'
                      : opt.id === 'estandar'
                        ? shipping === 0
                          ? 'Gratis'
                          : `$${shipping.toFixed(2)}`
                        : `+$${(shipping + opt.extraCost).toFixed(2)}`;

                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between gap-4 rounded-2xl border p-4 cursor-pointer transition-all ${
                        active
                          ? 'border-[#0B3C9E] bg-[#EEF4FD]/60'
                          : 'border-[#E5EAF3] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={active}
                          onChange={() => setShippingMethod(opt.id)}
                          className="h-4 w-4 accent-[#0B3C9E]"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#0A1F5C]">{opt.title}</p>
                          <p className="text-xs text-[#64748B]">{opt.eta}</p>
                        </div>
                      </div>
                      <span className="font-display text-sm font-extrabold text-[#0B3C9E] tabular-nums">
                        {priceLabel}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="rounded-[24px] bg-white p-6 sm:p-7 shadow-fortaleza border border-[#E5EAF3]">
              <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0B3C9E]" />
                3. Método de Pago
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_OPTIONS.map(({ id, label, desc, Icon }) => {
                  const active = paymentMethod === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#0B3C9E] bg-[#EEF4FD]/70 ring-1 ring-[#0B3C9E]'
                          : 'border-[#E5EAF3] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B3C9E] border border-[#E5EAF3]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#0A1F5C]">
                          {label}
                        </p>
                        <p className="text-[11px] text-[#64748B] mt-0.5">{desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl bg-emerald-50/75 border border-emerald-200 p-4 text-xs text-emerald-950 flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-900 mb-0.5">
                    Confirmación directa por WhatsApp
                  </p>
                  <p>
                    Al confirmar tu pedido, se abrirá WhatsApp automáticamente con el detalle completo de tus repuestos, envío y total para coordinar tu pago ({PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.label}) y despacho al instante.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Order Summary */}
          <aside className="lg:col-span-5 rounded-[24px] bg-white p-6 sm:p-7 shadow-fortaleza border border-[#E5EAF3] lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-4">
              Resumen de tu Pedido ({itemCount})
            </h2>

            <ul className="divide-y divide-[#E5EAF3] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="flex items-center gap-3 py-3">
                  <div className="h-14 w-14 rounded-xl bg-[#F6F8FC] border border-[#E5EAF3] p-1.5 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#0A1F5C] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#64748B]">
                      Cant: {item.quantity} {item.variant ? `· ${item.variant}` : ''}
                    </p>
                  </div>
                  <span className="font-display text-sm font-extrabold text-[#0B3C9E] tabular-nums">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 border-t border-[#E5EAF3] pt-4 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>Subtotal</span>
                <span className="font-bold text-[#0F172A] tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Cupón {couponCode}</span>
                  <span className="tabular-nums">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#475569]">
                <span>Envío</span>
                <span className="font-bold text-[#0F172A] tabular-nums">
                  {effectiveShipping === 0 ? 'GRATIS' : `$${effectiveShipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5EAF3] pt-3 font-display text-2xl font-extrabold text-[#0A1F5C]">
                <span>Total a pagar</span>
                <span className="text-[#0B3C9E] tabular-nums">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-shimmer mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-4 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(37,211,102,0.34)] hover:bg-[#1fb858] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              Completar y Enviar por WhatsApp · ${grandTotal.toFixed(2)}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
