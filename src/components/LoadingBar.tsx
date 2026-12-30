import type { CSSProperties } from "react";
import { Sparkle } from "./icons";

/** A barra "85% carregando..." do post de 27/12: enche uma vez ao abrir a página. */
export function LoadingBar({ value }: { value: number }) {
  return (
    <div className="loading" role="img" aria-label={`Inauguração ${value}% carregando`} style={{ "--p": `${value}%` } as CSSProperties}>
      <div className="loading__track">
        <div className="loading__fill" />
        <span className="loading__label" aria-hidden="true">
          {value}% carregando...
        </span>
      </div>
      <Sparkle className="loading__spark" />
    </div>
  );
}
