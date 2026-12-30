type IconProps = { className?: string };

/** Brilho de quatro pontas dos posts da Aigoo. */
export function Sparkle({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12C7.5 10.2 11.1 6.6 12 0z" fill="currentColor" />
    </svg>
  );
}

export function Heart({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21.5s-9.5-5.7-9.5-12.1C2.5 5.9 5 3.5 8 3.5c1.9 0 3.2 1 4 2.4.8-1.4 2.1-2.4 4-2.4 3 0 5.5 2.4 5.5 5.9 0 6.4-9.5 12.1-9.5 12.1z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Chili({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.5 8.5c2.2-1.6 5.6-.9 6.8 2.2 1.3 3.4 3.8 6 8.2 7-5 3.6-12.6 2-15.3-3.3-1-2-.9-4.5.3-5.9z"
        fill="#E4572E"
        stroke="#2A0D6E"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d="M7 8.2c-.3-2 .6-3.6 2.6-4.4" stroke="#5DB548" strokeWidth={2} strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Pimentas de picância (0 a 3), com texto para leitor de tela. */
export function Heat({ n }: { n: number }) {
  if (n <= 0) return null;
  return (
    <span className="heat">
      <span className="heat__icons" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <Chili key={i} />
        ))}
      </span>
      <span className="sr-only">, picância {n} de 3</span>
    </span>
  );
}

export function Pin({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 22.5s7.5-6.6 7.5-12.6a7.5 7.5 0 1 0-15 0c0 6 7.5 12.6 7.5 12.6zm0-9.6a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CameraIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.6" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Ícone "brand-whatsapp" do Tabler Icons (licença MIT). */
export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
