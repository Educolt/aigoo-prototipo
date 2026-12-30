// Logo recriado em texto a partir dos posts (Fredoka + Jua no "아이구!").
// Trocar pelo arquivo oficial quando a Aigoo enviar o vetor.

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`logo logo--${size}`} aria-hidden="true">
      <span className="logo__main">
        Aigoo<span className="logo__bang">!</span>
      </span>
      <span className="logo__sub">
        <span className="logo__ko" lang="ko">
          아이구!
        </span>
        <span className="logo__asian">ASIAN</span>
      </span>
    </span>
  );
}
