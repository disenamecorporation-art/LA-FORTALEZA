import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/images';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  inverted?: boolean;
  forceSvg?: boolean;
}

const sizeMap = {
  sm: 'h-12 w-12',
  md: 'h-16 w-16',
  lg: 'h-20 w-20',
  xl: 'h-24 w-24',
  '2xl': 'h-28 w-28',
};

export function BrandLogoSvg({
  className = 'h-16 w-16',
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  if (inverted) {
    // True crisp White Negative/Positive monochrome shield for dark footer
    return (
      <svg
        viewBox="0 0 120 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="LA FORTALEZA — Repuestos Suzuki"
      >
        <path
          d="M36 22 C43 13 53 9 60 9 C67 9 77 13 84 22"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M27 17 L44 26 M93 17 L76 26"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="60" cy="24" r="7" fill="#FFFFFF" />
        <path d="M54 24 L66 24" stroke="#0A1F5C" strokeWidth="2.5" strokeLinecap="round" />

        {/* Solid White Outer Shield */}
        <path
          d="M18 32 C34 29 48 27 60 27 C72 27 86 29 102 32 L98 76 C96 96 79 112 60 121 C41 112 24 96 22 76 L18 32 Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Negative/Positive Split Inner Contrast */}
        <path
          d="M25 38 C37 36 49 34 60 34 L60 113 C44 105 31 92 29 75 L25 38 Z"
          fill="#0A1F5C"
        />
        <path
          d="M60 34 C71 34 83 36 95 38 L91 75 C89 92 76 105 60 113 L60 34 Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        <path
          d="M60 34 C71 34 83 36 95 38 L91 75 C89 92 76 105 60 113 L60 34 Z"
          stroke="#0A1F5C"
          strokeWidth="3"
        />

        {/* Bold Negative/Positive S Emblem */}
        <path
          d="M78 52 L53 43 C44 45 38 51 39 59 C40 65 45 69 54 72 L67 76 C70 77 71 79 70 82 C69 84 65 85 60 84 L41 79 L36 90 L61 99 C72 98 81 91 82 81 C83 73 77 68 67 65 L54 61 C51 60 50 58 51 56 C52 54 56 53 61 54 L75 59 L78 52 Z"
          fill="#FFFFFF"
          stroke="#0A1F5C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LA FORTALEZA — Repuestos Suzuki"
    >
      <path
        d="M36 22 C43 13 53 9 60 9 C67 9 77 13 84 22"
        stroke="#0A1F5C"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M27 17 L44 26 M93 17 L76 26"
        stroke="#0A1F5C"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="24" r="7" fill="#0A1F5C" />
      <path d="M54 24 L66 24" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

      <path
        d="M18 32 C34 29 48 27 60 27 C72 27 86 29 102 32 L98 76 C96 96 79 112 60 121 C41 112 24 96 22 76 L18 32 Z"
        fill="#FFFFFF"
        stroke="#0A1F5C"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />

      <path
        d="M25 38 C37 36 49 34 60 34 L60 113 C44 105 31 92 29 75 L25 38 Z"
        fill="#E10600"
      />

      <path
        d="M60 34 C71 34 83 36 95 38 L91 75 C89 92 76 105 60 113 L60 34 Z"
        fill="#0B3C9E"
      />

      <path
        d="M78 52 L53 43 C44 45 38 51 39 59 C40 65 45 69 54 72 L67 76 C70 77 71 79 70 82 C69 84 65 85 60 84 L41 79 L36 90 L61 99 C72 98 81 91 82 81 C83 73 77 68 67 65 L54 61 C51 60 50 58 51 56 C52 54 56 53 61 54 L75 59 L78 52 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function BrandLogo({
  className = '',
  size = 'lg',
  inverted = false,
  forceSvg = false,
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const resolvedSize = className ? className : sizeMap[size];

  if (forceSvg || imgError) {
    return <BrandLogoSvg className={resolvedSize} inverted={inverted} />;
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="LA FORTALEZA — Repuestos Suzuki"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`object-contain select-none ${
        inverted
          ? 'brightness-0 invert contrast-125 drop-shadow-[0_4px_16px_rgba(255,255,255,0.18)]'
          : 'drop-shadow-[0_6px_14px_rgba(10,31,92,0.14)]'
      } ${resolvedSize}`}
    />
  );
}
