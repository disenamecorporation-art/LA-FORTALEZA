import { Truck, ShieldCheck, Headphones } from 'lucide-react';

export function TopUtilityBar() {
  return (
    <div className="w-full bg-gradient-to-r from-[#EEF4FD] via-[#F7FAFF] to-[#EEF4FD] border-b border-[#E5EAF3]/70">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] sm:text-xs font-medium text-[#0A1F5C]">
        <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
          <Truck className="h-3.5 w-3.5 text-[#0B3C9E]" strokeWidth={2.2} />
          <span>Envíos a todo el país</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 whitespace-nowrap shrink-0">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0B3C9E]" strokeWidth={2.2} />
          <span>Compra segura</span>
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
          <Headphones className="h-3.5 w-3.5 text-[#0B3C9E]" strokeWidth={2.2} />
          <span>Soporte 24/7</span>
        </div>
      </div>
    </div>
  );
}
