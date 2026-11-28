/**
 * Centralización de imágenes de LA FORTALEZA.
 * Reemplaza fácilmente cualquier URL aquí para actualizar el hero, banners o productos.
 */

export const BRAND_LOGO_URL = 'https://i.postimg.cc/wTYYMwc8/logoweblafortaleza.png';

export const HERO_IMAGES = {
  slide1: '/src/assets/images/hero_gsxr_cutout.png',
  slide2: '/src/assets/images/hero_hayabusa_cutout.png',
  slide3: '/src/assets/images/hero_gsxs_cutout.png',
} as const;

export const BANNER_IMAGES = {
  calidadSuzuki: '/src/assets/images/banner_calidad_suzuki_1795812471082.jpg',
  rendimientoLuz: '/src/assets/images/banner_rendimiento_luz_1795812471749.jpg',
  darkShowcase: '/src/assets/images/suzuki_black_wallpaper.jpg',
} as const;

// Helper to create crisp, studio-rendered SVG data URIs on pure white backgrounds
const svgToDataUri = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

// Realistic studio-grade vector renders for spare parts without generated photos
export const STUDIO_SVGS = {
  aceiteBidon: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="jugBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E6BF1"/>
          <stop offset="45%" stop-color="#0B3C9E"/>
          <stop offset="100%" stop-color="#061D59"/>
        </linearGradient>
        <linearGradient id="jugSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.35"/>
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.02"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.18"/>
        </linearGradient>
        <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0A1F5C" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0A1F5C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="264" rx="76" ry="14" fill="url(#shadow)"/>
      <!-- Cap -->
      <rect x="172" y="34" width="38" height="22" rx="4" fill="#E10600"/>
      <rect x="170" y="52" width="42" height="7" rx="2" fill="#B50500"/>
      <!-- Neck -->
      <path d="M176 59 L206 59 L210 74 L172 74 Z" fill="#0B3C9E"/>
      <!-- Body with handle cutout -->
      <path d="M150 74 L218 74 C244 74 260 90 264 118 L272 240 C273 254 262 262 248 262 L144 262 C130 262 122 252 124 238 L134 106 C136 86 142 74 150 74 Z" fill="url(#jugBlue)"/>
      <path d="M150 74 L218 74 C244 74 260 90 264 118 L272 240 C273 254 262 262 248 262 L144 262 C130 262 122 252 124 238 L134 106 C136 86 142 74 150 74 Z" fill="url(#jugSheen)"/>
      <!-- Handle hole -->
      <path d="M226 96 C238 96 246 105 248 119 L252 152 C253 160 247 166 239 166 L232 166 C225 166 221 160 220 152 L218 110 C217 101 220 96 226 96 Z" fill="#FFFFFF"/>
      <!-- Label -->
      <rect x="142" y="118" width="96" height="114" rx="10" fill="#F8FAFC"/>
      <path d="M142 128 C142 122 146 118 152 118 L228 118 C234 118 238 122 238 128 L238 148 L142 160 Z" fill="#0A1F5C"/>
      <path d="M142 158 L238 146 L238 154 L142 166 Z" fill="#E10600"/>
      <text x="190" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="13" fill="#FFFFFF" letter-spacing="0.8">ECSTAR</text>
      <text x="190" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="22" fill="#0A1F5C">10W-40</text>
      <text x="190" y="204" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="#E10600">R9000 FULL SYNTH</text>
      <rect x="158" y="213" width="64" height="8" rx="4" fill="#DCE9FB"/>
    </svg>
  `),

  aceiteGold: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="goldJug" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
        <radialGradient id="shG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0A1F5C" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0A1F5C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="264" rx="76" ry="14" fill="url(#shG)"/>
      <rect x="172" y="34" width="38" height="22" rx="4" fill="#E10600"/>
      <path d="M150 74 L218 74 C244 74 260 90 264 118 L272 240 C273 254 262 262 248 262 L144 262 C130 262 122 252 124 238 L134 106 C136 86 142 74 150 74 Z" fill="url(#goldJug)"/>
      <path d="M226 96 C238 96 246 105 248 119 L252 152 C253 160 247 166 239 166 L232 166 C225 166 221 160 220 152 L218 110 C217 101 220 96 226 96 Z" fill="#FFFFFF"/>
      <rect x="142" y="118" width="96" height="114" rx="10" fill="#FFFFFF"/>
      <rect x="142" y="118" width="96" height="34" rx="8" fill="#E10600"/>
      <text x="190" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="14" fill="#FFFFFF">7100 4T</text>
      <text x="190" y="184" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="20" fill="#0F172A">10W-50</text>
      <text x="190" y="203" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="#0B3C9E">ESTER SINTÉTICO</text>
    </svg>
  `),

  discoFreno: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="35%" stop-color="#94A3B8"/>
          <stop offset="65%" stop-color="#CBD5E1"/>
          <stop offset="100%" stop-color="#64748B"/>
        </linearGradient>
        <linearGradient id="hub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
        <radialGradient id="shD" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0A1F5C" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0A1F5C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="264" rx="88" ry="12" fill="url(#shD)"/>
      <g transform="translate(200,148)">
        <circle r="106" fill="url(#steel)" stroke="#475569" stroke-width="3"/>
        <circle r="70" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
        <!-- Inner spider -->
        <circle r="66" fill="url(#hub)"/>
        <circle r="34" fill="#FFFFFF"/>
        <!-- Spokes cutouts -->
        ${[0, 60, 120, 180, 240, 300]
          .map(
            (a) =>
              `<g transform="rotate(${a})">
                <rect x="-8" y="-58" width="16" height="18" rx="6" fill="#FFFFFF"/>
                <circle cx="0" cy="-70" r="6" fill="#E10600" stroke="#991B1B" stroke-width="1.5"/>
                <circle cx="0" cy="-42" r="4" fill="#CBD5E1"/>
                <circle cx="0" cy="-84" r="3.2" fill="#334155"/>
                <circle cx="14" cy="-91" r="3.2" fill="#334155"/>
                <circle cx="28" cy="-84" r="3.2" fill="#334155"/>
                <circle cx="22" cy="-97" r="2.8" fill="#334155"/>
              </g>`
          )
          .join('')}
      </g>
    </svg>
  `),

  bujiaNGK: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="ceramic" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="50%" stop-color="#F1F5F9"/>
          <stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F8FAFC"/>
          <stop offset="35%" stop-color="#94A3B8"/>
          <stop offset="65%" stop-color="#E2E8F0"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="thread" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CBD5E1"/>
          <stop offset="50%" stop-color="#64748B"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <radialGradient id="shP" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0A1F5C" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#0A1F5C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="202" cy="242" rx="108" ry="15" fill="url(#shP)"/>
      <g transform="translate(200,150) rotate(-32)">
        <!-- Terminal nut -->
        <rect x="108" y="-9" width="22" height="18" rx="4" fill="url(#chrome)"/>
        <rect x="96" y="-6" width="14" height="12" fill="#94A3B8"/>
        <!-- Ceramic insulator with ribs -->
        <rect x="18" y="-17" width="80" height="34" rx="6" fill="url(#ceramic)" stroke="#CBD5E1" stroke-width="1"/>
        <rect x="66" y="-18" width="6" height="36" rx="3" fill="#E2E8F0"/>
        <rect x="76" y="-18" width="6" height="36" rx="3" fill="#E2E8F0"/>
        <rect x="86" y="-18" width="6" height="36" rx="3" fill="#E2E8F0"/>
        <!-- Blue NGK lettering band -->
        <text x="42" y="5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="13" fill="#0B3C9E">NGK</text>
        <rect x="20" y="-16" width="4" height="32" fill="#0B3C9E"/>
        <!-- Hex nut shell -->
        <rect x="-22" y="-25" width="40" height="50" rx="4" fill="url(#chrome)" stroke="#64748B" stroke-width="1.5"/>
        <line x1="-22" y1="-10" x2="18" y2="-10" stroke="#475569" stroke-width="1.2"/>
        <line x1="-22" y1="10" x2="18" y2="10" stroke="#475569" stroke-width="1.2"/>
        <!-- Gasket washer -->
        <rect x="-30" y="-27" width="8" height="54" rx="2" fill="#64748B"/>
        <!-- Threaded shaft -->
        <rect x="-102" y="-16" width="72" height="32" rx="2" fill="url(#thread)"/>
        ${Array.from({ length: 11 })
          .map(
            (_, i) =>
              `<line x1="${-98 + i * 6.4}" y1="-16" x2="${-94 + i * 6.4}" y2="16" stroke="#1E293B" stroke-width="2"/>`
          )
          .join('')}
        <!-- Center & Ground Electrode -->
        <rect x="-114" y="-6" width="12" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="-121" y="-2" width="8" height="4" fill="#0B3C9E"/>
        <path d="M-102 12 L-124 12 L-124 2 L-116 2" fill="none" stroke="#475569" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>
  `),

  bujiasPar: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="c2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
        <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F1F5F9"/>
          <stop offset="50%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="252" rx="92" ry="13" fill="#0A1F5C" fill-opacity="0.14"/>
      <g transform="translate(172,145) rotate(-42) scale(0.8)">
        <rect x="92" y="-8" width="20" height="16" rx="3" fill="url(#m2)"/>
        <rect x="16" y="-15" width="76" height="30" rx="5" fill="url(#c2)" stroke="#CBD5E1"/>
        <text x="48" y="5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="12" fill="#0B3C9E">NGK</text>
        <rect x="-22" y="-22" width="38" height="44" rx="4" fill="url(#m2)" stroke="#64748B"/>
        <rect x="-94" y="-14" width="72" height="28" fill="#64748B"/>
        <path d="M-94 10 L-112 10 L-112 2" fill="none" stroke="#334155" stroke-width="4"/>
      </g>
      <g transform="translate(232,162) rotate(-42) scale(0.8)">
        <rect x="92" y="-8" width="20" height="16" rx="3" fill="url(#m2)"/>
        <rect x="16" y="-15" width="76" height="30" rx="5" fill="url(#c2)" stroke="#CBD5E1"/>
        <text x="48" y="5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="12" fill="#E10600">IRIDIUM</text>
        <rect x="-22" y="-22" width="38" height="44" rx="4" fill="url(#m2)" stroke="#64748B"/>
        <rect x="-94" y="-14" width="72" height="28" fill="#64748B"/>
        <path d="M-94 10 L-112 10 L-112 2" fill="none" stroke="#334155" stroke-width="4"/>
      </g>
    </svg>
  `),

  filtroAceite: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="canDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0F172A"/>
          <stop offset="30%" stop-color="#334155"/>
          <stop offset="65%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="pleatRed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B91C1C"/>
          <stop offset="50%" stop-color="#EF4444"/>
          <stop offset="100%" stop-color="#991B1B"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="252" rx="95" ry="15" fill="#0A1F5C" fill-opacity="0.16"/>
      <!-- Red cartridge filter left -->
      <g transform="translate(148,148)">
        <rect x="-46" y="-68" width="92" height="136" rx="10" fill="url(#pleatRed)"/>
        ${Array.from({ length: 8 })
          .map((_, i) => `<rect x="${-40 + i * 11}" y="-62" width="5" height="124" fill="#7F1D1D" fill-opacity="0.5"/>`)
          .join('')}
        <ellipse cx="0" cy="-68" rx="46" ry="12" fill="#1E293B"/>
        <ellipse cx="0" cy="-68" rx="22" ry="6" fill="#0F172A"/>
        <ellipse cx="0" cy="68" rx="46" ry="12" fill="#1E293B"/>
      </g>
      <!-- Black spin-on oil filter right -->
      <g transform="translate(245,168) rotate(14)">
        <rect x="-36" y="-58" width="72" height="116" rx="10" fill="url(#canDark)"/>
        <rect x="-36" y="-12" width="72" height="24" fill="#0B3C9E"/>
        <text x="0" y="4" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="11" fill="#FFFFFF">SUZUKI</text>
        <ellipse cx="0" cy="-58" rx="36" ry="10" fill="#475569"/>
        <ellipse cx="0" cy="-58" rx="14" ry="4" fill="#0F172A"/>
      </g>
    </svg>
  `),

  bateriaAGM: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="batBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#090D16"/>
        </linearGradient>
        <linearGradient id="batLid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#EF4444"/>
          <stop offset="100%" stop-color="#B91C1C"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="256" rx="104" ry="15" fill="#0A1F5C" fill-opacity="0.18"/>
      <!-- Terminals -->
      <rect x="128" y="66" width="26" height="22" rx="3" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <rect x="246" y="66" width="26" height="22" rx="3" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <circle cx="141" cy="77" r="4" fill="#E10600"/>
      <circle cx="259" cy="77" r="4" fill="#0F172A"/>
      <!-- Red top cover -->
      <rect x="108" y="84" width="184" height="26" rx="6" fill="url(#batLid)"/>
      <!-- Main black casing -->
      <rect x="112" y="106" width="176" height="142" rx="8" fill="url(#batBody)"/>
      <!-- Label sticker -->
      <rect x="130" y="128" width="140" height="84" rx="6" fill="#0A1F5C"/>
      <rect x="130" y="128" width="140" height="20" rx="4" fill="#E10600"/>
      <text x="200" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="11" fill="#FFFFFF" letter-spacing="1">YUASA AGM 12V</text>
      <text x="200" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="22" fill="#FFFFFF">YTZ10S</text>
      <text x="200" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="10" fill="#93C5FD">LIBRE DE MANTENIMIENTO</text>
    </svg>
  `),

  faroLED: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <radialGradient id="lensGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="40%" stop-color="#DBEAFE"/>
          <stop offset="78%" stop-color="#3B82F6"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </radialGradient>
        <linearGradient id="housing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="252" rx="92" ry="14" fill="#0A1F5C" fill-opacity="0.16"/>
      <!-- Side mounting bracket & turn indicator -->
      <path d="M254 134 L296 122 C304 120 310 126 310 135 L310 155 C310 163 304 169 296 167 L254 156 Z" fill="#1E293B"/>
      <ellipse cx="298" cy="144" rx="8" ry="12" fill="#F59E0B"/>
      <!-- Housing -->
      <rect x="116" y="76" width="152" height="142" rx="34" fill="url(#housing)" stroke="#475569" stroke-width="3"/>
      <!-- DRL Halo Ring -->
      <rect x="130" y="90" width="124" height="114" rx="26" fill="#090D16" stroke="#93C5FD" stroke-width="4"/>
      <!-- Dual LED Projectors -->
      <circle cx="192" cy="126" r="24" fill="url(#lensGlow)" stroke="#60A5FA" stroke-width="2"/>
      <circle cx="192" cy="126" r="10" fill="#FFFFFF"/>
      <rect x="156" y="160" width="72" height="24" rx="12" fill="url(#lensGlow)"/>
      <circle cx="174" cy="172" r="6" fill="#FFFFFF"/>
      <circle cx="192" cy="172" r="6" fill="#FFFFFF"/>
      <circle cx="210" cy="172" r="6" fill="#FFFFFF"/>
    </svg>
  `),

  cadenaDorada: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="goldLink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="50%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#92400E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="248" rx="108" ry="14" fill="#0A1F5C" fill-opacity="0.16"/>
      <g transform="translate(200,150)">
        <ellipse rx="108" ry="62" fill="none" stroke="#1E293B" stroke-width="22"/>
        <ellipse rx="108" ry="62" fill="none" stroke="url(#goldLink)" stroke-width="14" stroke-dasharray="18 8"/>
        <ellipse rx="108" ry="62" fill="none" stroke="#451A03" stroke-width="4" stroke-dasharray="4 22"/>
        <circle cx="0" cy="0" r="36" fill="#0A1F5C"/>
        <text x="0" y="5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="15" fill="#FDE047">D.I.D 525</text>
      </g>
    </svg>
  `),

  embragueKit: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="256" rx="96" ry="14" fill="#0A1F5C" fill-opacity="0.16"/>
      <g transform="translate(175,152)">
        <circle r="76" fill="#334155" stroke="#0F172A" stroke-width="4"/>
        <circle r="50" fill="#FFFFFF"/>
        ${Array.from({ length: 12 })
          .map((_, i) => `<rect x="-6" y="-82" width="12" height="10" rx="2" fill="#1E293B" transform="rotate(${i * 30})"/>`)
          .join('')}
      </g>
      <g transform="translate(228,158)">
        <circle r="72" fill="#92400E" stroke="#451A03" stroke-width="4"/>
        <circle r="48" fill="#F8FAFC"/>
        ${Array.from({ length: 12 })
          .map((_, i) => `<rect x="-7" y="-74" width="14" height="22" rx="3" fill="#B45309" transform="rotate(${i * 30})"/>`)
          .join('')}
      </g>
    </svg>
  `),

  bobinaEncendido: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="252" rx="88" ry="14" fill="#0A1F5C" fill-opacity="0.16"/>
      <g transform="translate(200,150) rotate(-18)">
        <rect x="-26" y="-96" width="52" height="34" rx="8" fill="#0A1F5C"/>
        <rect x="-14" y="-62" width="28" height="122" rx="6" fill="#1E293B"/>
        <rect x="-18" y="-20" width="36" height="16" rx="4" fill="#E10600"/>
        <rect x="-18" y="60" width="36" height="34" rx="6" fill="#334155"/>
        <text x="0" y="-75" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="10" fill="#FFFFFF">DENSO</text>
      </g>
    </svg>
  `),

  liquidoFrenos: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#FFFFFF"/>
      <ellipse cx="200" cy="258" rx="66" ry="12" fill="#0A1F5C" fill-opacity="0.16"/>
      <rect x="176" y="42" width="48" height="22" rx="4" fill="#0F172A"/>
      <rect x="150" y="64" width="100" height="184" rx="16" fill="#E10600"/>
      <rect x="156" y="102" width="88" height="106" rx="8" fill="#FFFFFF"/>
      <text x="200" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="16" fill="#0A1F5C">DOT 4</text>
      <text x="200" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="11" fill="#E10600">RACING FLUID</text>
      <text x="200" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="#64748B">500 ML · 312°C</text>
    </svg>
  `),
} as const;

export const PRODUCT_IMAGES = {
  filtroAire: '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
  pastillasFreno: '/src/assets/images/prod_pastillas_freno_1795812473475.jpg',
  kitArrastre: '/src/assets/images/prod_kit_arrastre_1795812474577.jpg',
  bujiaNGK: STUDIO_SVGS.bujiaNGK,
  bujiasPar: STUDIO_SVGS.bujiasPar,
  aceiteBidon: STUDIO_SVGS.aceiteBidon,
  aceiteGold: STUDIO_SVGS.aceiteGold,
  discoFreno: STUDIO_SVGS.discoFreno,
  filtroAceite: STUDIO_SVGS.filtroAceite,
  bateriaAGM: STUDIO_SVGS.bateriaAGM,
  faroLED: STUDIO_SVGS.faroLED,
  cadenaDorada: STUDIO_SVGS.cadenaDorada,
  embragueKit: STUDIO_SVGS.embragueKit,
  bobinaEncendido: STUDIO_SVGS.bobinaEncendido,
  liquidoFrenos: STUDIO_SVGS.liquidoFrenos,
} as const;
