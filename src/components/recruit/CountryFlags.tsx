const flagClassName = "h-full w-full rounded-xl shadow-sm";

export function SaudiArabiaFlag() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Saudi Arabia flag" className={flagClassName}>
      <rect width="320" height="220" fill="#006C35" />
      <path d="M84 94h152v10H84z" fill="#FFFFFF" />
      <path d="M84 118h124c18 0 31 9 39 22H84z" fill="#FFFFFF" />
      <path d="M196 143h62v9h-62z" fill="#FFFFFF" />
      <path d="M250 133l28 14-28 14z" fill="#FFFFFF" />
    </svg>
  );
}

export function QatarFlag() {
  const teeth = Array.from({ length: 9 }, (_, index) => (
    <path
      key={index}
      d={`M92 ${index * 24.45}l42 12.22-42 12.23z`}
      fill="#8A1538"
    />
  ));

  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Qatar flag" className={flagClassName}>
      <rect width="320" height="220" fill="#FFFFFF" />
      <rect x="92" width="228" height="220" fill="#8A1538" />
      {teeth}
    </svg>
  );
}

export function BahrainFlag() {
  const teeth = Array.from({ length: 5 }, (_, index) => (
    <path key={index} d={`M88 ${index * 44}l48 22-48 22z`} fill="#CE1126" />
  ));

  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Bahrain flag" className={flagClassName}>
      <rect width="320" height="220" fill="#FFFFFF" />
      <rect x="88" width="232" height="220" fill="#CE1126" />
      {teeth}
    </svg>
  );
}

export function OmanFlag() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Oman flag" className={flagClassName}>
      <rect width="320" height="73.33" fill="#FFFFFF" />
      <rect y="73.33" width="320" height="73.34" fill="#DB161B" />
      <rect y="146.67" width="320" height="73.33" fill="#008000" />
      <rect width="96" height="220" fill="#DB161B" />
      <circle cx="48" cy="48" r="14" fill="#FFFFFF" />
      <path d="M34 70h28l-14 24z" fill="#FFFFFF" />
    </svg>
  );
}

export function UAEFlag() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="UAE flag" className={flagClassName}>
      <rect width="320" height="73.33" fill="#009A44" />
      <rect y="73.33" width="320" height="73.34" fill="#FFFFFF" />
      <rect y="146.67" width="320" height="73.33" fill="#000000" />
      <rect width="94" height="220" fill="#FF0000" />
    </svg>
  );
}
