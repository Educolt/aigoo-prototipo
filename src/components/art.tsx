// Ilustrações do protótipo, desenhadas em SVG no estilo dos posts da Aigoo:
// traço grosso violeta-escuro, cores chapadas, rostinhos kawaii, brilhos e corações.
// Nenhuma imagem dos posts foi copiada; são desenhos novos na mesma linguagem.

import type { ReactNode } from "react";
import { spices } from "@/content";
import type { ArtId, DrinkId, SpiceId, StepNumber, ToppingId } from "@/content";

/** Cores das ilustrações (as mesmas do DESIGN.md). */
export const C = {
  ink: "#2A0D6E",
  roxo: "#6622E4",
  roxoFundo: "#3A0F9E",
  lime: "#A6E443",
  lav: "#C9B5FF",
  lavLight: "#EEE8FF",
  glass: "#EFE9FF",
  wood: "#E8B77A",
  nori: "#1F3B2F",
  blush: "#FF9EC7",
  yolk: "#FDB833",
  noodle: "#F7D774",
  sky: "#8FD3FF",
  cheese: "#FFD54A",
  onion: "#5DB548",
  onionLight: "#DFF5C8",
  kimchi: "#E4572E",
  lemon: "#FFE066",
  white: "#FFFFFF",
} as const;

const ink = { stroke: C.ink, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ink2 = { ...ink, strokeWidth: 2.2 } as const;

export type Water = "none" | "pouring" | "done";

function Svg({ className, viewBox = "0 0 120 120", children }: { className?: string; viewBox?: string; children: ReactNode }) {
  return (
    <svg className={className} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Brilho de quatro pontas centrado em (x, y). */
function SparklePath({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const k = r * 0.28;
  const d = `M${x} ${y - r}C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y}C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r}C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y}C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}z`;
  return <path d={d} fill={fill} />;
}

/** Coração com largura aproximada s, centrado em (cx, cy). */
function heartPath(cx: number, cy: number, s: number) {
  const u = s / 24;
  const X = (v: number) => (cx + (v - 12) * u).toFixed(2);
  const Y = (v: number) => (cy + (v - 12.5) * u).toFixed(2);
  return [
    `M${X(12)} ${Y(21.5)}`,
    `C${X(12)} ${Y(21.5)} ${X(2.5)} ${Y(15.8)} ${X(2.5)} ${Y(9.4)}`,
    `C${X(2.5)} ${Y(5.9)} ${X(5)} ${Y(3.5)} ${X(8)} ${Y(3.5)}`,
    `C${X(9.9)} ${Y(3.5)} ${X(11.2)} ${Y(4.5)} ${X(12)} ${Y(5.9)}`,
    `C${X(12.8)} ${Y(4.5)} ${X(14.1)} ${Y(3.5)} ${X(16)} ${Y(3.5)}`,
    `C${X(19)} ${Y(3.5)} ${X(21.5)} ${Y(5.9)} ${X(21.5)} ${Y(9.4)}`,
    `C${X(21.5)} ${Y(15.8)} ${X(12)} ${Y(21.5)} ${X(12)} ${Y(21.5)}z`,
  ].join("");
}

/* ------------------------------------------------------------------ */
/* Tigela (o centro da experiência)                                    */
/* ------------------------------------------------------------------ */

type BowlProps = {
  pack: SpiceId | null;
  water: Water;
  toppings: readonly ToppingId[];
  chopsticks: boolean;
  steam?: string;
  /** anima vapor, toppings caindo e caldo subindo (só na experiência) */
  animate?: boolean;
};

/** Tigela em coordenadas 0–120. Sem <svg> para poder entrar na cena e na fachada. */
export function BowlGroup({ pack, water, toppings, chopsticks, steam = C.white, animate = false }: BowlProps) {
  const level = spices.find((s) => s.id === pack);
  const done = water === "done";
  const has = (t: ToppingId) => done && toppings.includes(t);
  const drop = animate ? "drop" : undefined;
  const fade = animate ? "fade-in" : undefined;

  return (
    <g>
      {done && (
        <g className={animate ? "steam" : undefined} stroke={steam} strokeWidth={3} strokeLinecap="round">
          <path d="M48 40c-4-4 4-7 0-11s4-7 0-11" />
          <path d="M60 36c-4-4 4-7 0-11s4-7 0-11" />
          <path d="M72 40c-4-4 4-7 0-11s4-7 0-11" />
        </g>
      )}
      {/* pé e corpo da tigela, com a faixa verde-limão */}
      <path d="M45 100h30l-2 9a3 3 0 0 1-3 2.4H50a3 3 0 0 1-3-2.4z" fill={C.white} {...ink} />
      <path d="M14 60c0 26 20 44 46 44s46-18 46-44z" fill={C.white} />
      <path d="M17.6 77c12 10 72.8 10 84.8 0" stroke={C.lime} strokeWidth={6} />
      <path d="M14 60c0 26 20 44 46 44s46-18 46-44" {...ink} />
      {/* alga fica atrás da borda */}
      {has("alga") && (
        <g className={drop}>
          <rect x="24" y="34" width="13" height="22" rx="2" fill={C.nori} {...ink2} transform="rotate(-12 30 45)" />
        </g>
      )}
      <ellipse cx="60" cy="60" rx="46" ry="11" fill={C.lavLight} {...ink} />
      {/* bloco de lámen seco + sachê na cor do pacote */}
      {pack && water === "none" && (
        <g className={drop}>
          <rect x="33" y="47" width="54" height="17" rx="7" fill={C.noodle} {...ink2} />
          <path d="M38 53q3-3 6 0t6 0 6 0 6 0 6 0 6 0 6 0" stroke="#E2B13F" strokeWidth={2} strokeLinecap="round" />
          <path d="M38 58.5q3-3 6 0t6 0 6 0 6 0 6 0 6 0 6 0" stroke="#E2B13F" strokeWidth={2} strokeLinecap="round" />
          <rect x="70" y="38" width="14" height="11" rx="2" fill={level?.pack ?? C.white} {...ink2} transform="rotate(14 77 43.5)" />
        </g>
      )}
      {water !== "none" && (
        <ellipse
          className={water === "pouring" ? "broth broth--pouring" : "broth"}
          cx="60"
          cy="60"
          rx="44.5"
          ry="9.6"
          fill={done ? (level?.broth ?? "#F2C14E") : "#FFE7B0"}
        />
      )}
      {done && (
        <g className={fade} stroke={C.noodle} strokeWidth={3.2} strokeLinecap="round">
          <path d="M32 58q4-4 8 0t8 0 8 0 8 0 8 0 8 0 8 0" />
          <path d="M38 64q4-4 8 0t8 0 8 0 8 0 8 0 8 0" />
        </g>
      )}
      {has("milho") && (
        <g className={drop} fill={C.cheese} stroke={C.ink} strokeWidth={1.2}>
          <circle cx="88" cy="63" r="2.2" />
          <circle cx="92.5" cy="61" r="2.2" />
          <circle cx="91" cy="66" r="2.2" />
          <circle cx="95.5" cy="64.5" r="2" />
        </g>
      )}
      {has("kimchi") && (
        <g className={drop}>
          <path d="M66 60c2-5 8-6 11-2 2 3-1 7-5 7-3 0-5-1-6-5z" fill={C.kimchi} {...ink2} />
        </g>
      )}
      {has("queijo") && (
        <g className={drop}>
          <path d="M50 50.5 64 52.5 62.5 62 48.5 60z" fill={C.cheese} {...ink2} />
        </g>
      )}
      {has("ovo") && (
        <g className={drop}>
          <ellipse cx="36" cy="59" rx="9.5" ry="6.2" fill={C.white} {...ink2} />
          <circle cx="37" cy="59" r="3.6" fill={C.yolk} />
        </g>
      )}
      {has("cebolinha") && (
        <g className={drop} fill={C.onionLight} stroke={C.onion} strokeWidth={2}>
          <circle cx="48" cy="66" r="2.6" />
          <circle cx="57" cy="64.5" r="2.6" />
          <circle cx="27" cy="62" r="2.4" />
          <circle cx="79" cy="65" r="2.4" />
        </g>
      )}
      {done && chopsticks && (
        <g className={fade} strokeLinecap="round">
          <path d="M80 57 112 21" stroke={C.ink} strokeWidth={7} />
          <path d="M80 57 112 21" stroke={C.wood} strokeWidth={3.4} />
          <path d="M86 60 117 29" stroke={C.ink} strokeWidth={7} />
          <path d="M86 60 117 29" stroke={C.wood} strokeWidth={3.4} />
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Peças soltas (coordenadas 0–120, salvo indicação)                   */
/* ------------------------------------------------------------------ */

/** Estação de água quente, em coordenadas 0–80 × 0–100 (bico termina em y = 93). */
function StationGroup() {
  return (
    <g>
      <rect x="8" y="4" width="64" height="78" rx="12" fill={C.white} {...ink} />
      <rect x="17" y="13" width="46" height="24" rx="6" fill={C.lavLight} {...ink2} />
      <path d="M40 17c4.5 5.5 6 8.6 6 10.8a6 6 0 0 1-12 0c0-2.2 1.5-5.3 6-10.8z" fill={C.sky} {...ink2} />
      <circle cx="27" cy="54" r="6" fill="#FF6B6B" {...ink2} />
      <circle cx="53" cy="54" r="6" fill="#6BB8FF" {...ink2} />
      <path d="M26 70h28" stroke={C.lav} strokeWidth={3} strokeLinecap="round" />
      <path d="M33 82h14v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" fill={C.ink} />
    </g>
  );
}

function OnigiriGroup() {
  return (
    <g>
      <path d="M60 14c6 0 10 4 14 11l30 55c6 12-2 24-16 24H32c-14 0-22-12-16-24l30-55c4-7 8-11 14-11z" fill={C.white} {...ink} />
      <path d="M43 76h34v28H43z" fill={C.nori} {...ink} />
      <circle cx="47" cy="56" r="3.6" fill={C.ink} />
      <path d="M68 56q5-5 10 0" {...ink} />
      <path d="M54 64q6 6 12 0" {...ink} />
      <ellipse cx="39" cy="65" rx="5.5" ry="3.2" fill={C.blush} />
      <ellipse cx="81" cy="65" rx="5.5" ry="3.2" fill={C.blush} />
      <SparklePath x={95} y={26} r={7} fill={C.lime} />
    </g>
  );
}

function PouchGroup() {
  return (
    <g>
      {/* copo de gelo */}
      <path d="M14 46h46l-6 62H20z" fill={C.lavLight} {...ink} />
      <path d="M17.6 80h38.8l-2.5 26H19.9z" fill={C.sky} opacity={0.85} />
      <g fill={C.white} {...ink2}>
        <rect x="22" y="56" width="13" height="13" rx="3" transform="rotate(-12 28.5 62.5)" />
        <rect x="37" y="62" width="13" height="13" rx="3" transform="rotate(10 43.5 68.5)" />
        <rect x="27" y="78" width="13" height="13" rx="3" transform="rotate(4 33.5 84.5)" />
      </g>
      <path d="M46 48 54 16h10" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 48 54 16h10" stroke={C.lime} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
      {/* pouch */}
      <rect x="80" y="20" width="14" height="14" rx="3" fill={C.white} {...ink} />
      <path d="M68 40c0-4 2-6 6-6h26c4 0 6 2 6 6v64c0 4-2 6-6 6H74c-4 0-6-2-6-6z" fill={C.sky} {...ink} />
      <rect x="74" y="58" width="26" height="28" rx="5" fill={C.white} {...ink2} />
      <circle cx="87" cy="72" r="7" fill={C.lemon} {...ink2} />
      <path d="M87 66v12M81 72h12" stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M74 44h26" stroke={C.white} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
  );
}

function CanGroup() {
  return (
    <g>
      <rect x="40" y="14" width="40" height="12" rx="4" fill="#E6E2F2" {...ink} />
      <rect x="34" y="22" width="52" height="86" rx="12" fill={C.lime} {...ink} />
      <path d="M34 40h52M34 92h52" stroke={C.ink} strokeWidth={2.2} />
      <circle cx="60" cy="66" r="15" fill={C.white} {...ink2} />
      <path
        d="M60 56.5c5 5.2 6.4 8.6 6.4 10.8a6.4 6.4 0 0 1-12.8 0c0-2.2 1.4-5.6 6.4-10.8z"
        fill={C.sky}
        stroke={C.ink}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <path d="M42 48v36" stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={0.55} />
    </g>
  );
}

function IceCreamGroup() {
  return (
    <g>
      <rect x="53" y="86" width="14" height="26" rx="7" fill={C.wood} {...ink} />
      <rect x="34" y="14" width="52" height="80" rx="24" fill={C.lime} {...ink} />
      <path d="M44 30v40" stroke={C.white} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      <circle cx="52" cy="56" r="3.2" fill={C.ink} />
      <circle cx="68" cy="56" r="3.2" fill={C.ink} />
      <path d="M55 63q5 5 10 0" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
      <ellipse cx="45.5" cy="63" rx="4.5" ry="2.6" fill={C.blush} />
      <ellipse cx="74.5" cy="63" rx="4.5" ry="2.6" fill={C.blush} />
    </g>
  );
}

function LightstickGroup() {
  return (
    <g>
      <g transform="rotate(-16 60 64)">
        <rect x="53" y="62" width="14" height="48" rx="7" fill={C.white} />
        <rect x="53" y="76" width="14" height="7" fill={C.lav} />
        <rect x="53" y="62" width="14" height="48" rx="7" {...ink} />
        <path d="M46 58h28l-5 9H51z" fill={C.lavLight} {...ink} />
        <circle cx="60" cy="36" r="24" fill="#F6F1FF" {...ink} />
        <path d={heartPath(60, 36.5, 22)} fill="#B48CFF" {...ink2} />
        <path d="M44 27a18 18 0 0 1 9-9" stroke={C.white} strokeWidth={3} strokeLinecap="round" />
      </g>
      <SparklePath x={98} y={24} r={8} fill={C.lime} />
      <SparklePath x={22} y={34} r={6} fill={C.lav} />
      <SparklePath x={100} y={62} r={4.5} fill={C.lav} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Versões avulsas (com <svg>)                                         */
/* ------------------------------------------------------------------ */

export function BowlSvg({ className, steam }: { className?: string; steam?: string }) {
  return (
    <Svg className={className}>
      <BowlGroup pack="picante" water="done" toppings={["ovo", "cebolinha", "alga"]} chopsticks steam={steam} />
    </Svg>
  );
}

export function Onigiri({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <OnigiriGroup />
    </Svg>
  );
}

export function PouchDrink({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <PouchGroup />
    </Svg>
  );
}

export function Lightstick({ className }: { className?: string }) {
  return (
    <Svg className={className}>
      <LightstickGroup />
    </Svg>
  );
}

/** Ilustrações dos cards "o que vai ter na loja" (fundo branco: vapor lavanda). */
export function Art({ id, className }: { id: ArtId; className?: string }) {
  switch (id) {
    case "ramen":
      return <BowlSvg className={className} steam={C.lav} />;
    case "onigiri":
      return <Onigiri className={className} />;
    case "pouch":
      return <PouchDrink className={className} />;
    case "icecream":
      return (
        <Svg className={className}>
          <IceCreamGroup />
        </Svg>
      );
    case "can":
      return (
        <Svg className={className}>
          <CanGroup />
        </Svg>
      );
    case "lightstick":
      return <Lightstick className={className} />;
  }
}

/* ------------------------------------------------------------------ */
/* Ícones das opções                                                   */
/* ------------------------------------------------------------------ */

function flamePath(cx: number, by: number) {
  return `M${cx} ${by - 9}c2.4 2.6 4 4.6 4 6.4a4 4 0 0 1-8 0c0-1.2.6-2.4 1.6-3.4.2 1.2.8 1.8 1.6 1.8-.6-1.6-.4-3.2.8-4.8z`;
}

/** Pacote de lámen da prateleira, na cor da picância. */
export function PackArt({ spice, className }: { spice: SpiceId; className?: string }) {
  const s = spices.find((x) => x.id === spice) ?? spices[0];
  const dark = spice === "ultra";
  const outline = dark ? "#14053A" : C.ink;
  const body = "M8 12l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6v74l-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6z";
  return (
    <Svg className={className} viewBox="0 0 80 100">
      <path d={body} fill={s.pack} />
      <rect x="8" y="20" width="64" height="12" fill={s.accent} />
      <rect x="18" y="40" width="44" height="32" rx="9" fill={dark ? "#3E1A8F" : C.white} stroke={outline} strokeWidth={2.2} />
      <path d="M27 54h26c0 7-5.8 12-13 12s-13-5-13-12z" fill={C.white} stroke={outline} strokeWidth={2} strokeLinejoin="round" />
      <path d="M29 51q3-3 6 0t6 0 6 0 6 0" stroke={C.noodle} strokeWidth={2.4} strokeLinecap="round" />
      {Array.from({ length: s.heat }, (_, i) => (
        <path
          key={i}
          d={flamePath(40 + (i - (s.heat - 1) / 2) * 11, 83)}
          fill={dark ? "#FF3B2F" : C.kimchi}
          stroke={outline}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      ))}
      {s.heat === 0 && <path d={heartPath(40, 78, 10)} fill={C.lime} stroke={outline} strokeWidth={1.4} />}
      <path d={body} stroke={outline} strokeWidth={3} strokeLinejoin="round" />
    </Svg>
  );
}

export function ToppingIcon({ id, className }: { id: ToppingId; className?: string }) {
  return (
    <Svg className={className} viewBox="0 0 40 40">
      {id === "ovo" && (
        <>
          <ellipse cx="20" cy="21" rx="15" ry="11" fill={C.white} {...ink2} />
          <circle cx="21" cy="21" r="6" fill={C.yolk} stroke={C.ink} strokeWidth={1.8} />
        </>
      )}
      {id === "queijo" && <path d="M8 11 33 14 31 31 6 28z" fill={C.cheese} {...ink2} />}
      {id === "cebolinha" && (
        <>
          <g fill={C.onionLight} stroke={C.ink} strokeWidth={1.8}>
            <circle cx="14" cy="15" r="6" />
            <circle cx="27" cy="19" r="5.5" />
            <circle cx="17" cy="28" r="5" />
          </g>
          <g stroke={C.onion} strokeWidth={2}>
            <circle cx="14" cy="15" r="2.4" />
            <circle cx="27" cy="19" r="2.2" />
            <circle cx="17" cy="28" r="2" />
          </g>
        </>
      )}
      {id === "kimchi" && <path d="M7 24c3-9 14-13 21-7 6 5 2 14-8 14-7 0-12-2-13-7z" fill={C.kimchi} {...ink2} />}
      {id === "milho" && (
        <g fill={C.cheese} stroke={C.ink} strokeWidth={1.6}>
          <circle cx="13" cy="16" r="4" />
          <circle cx="22" cy="12.5" r="4" />
          <circle cx="29" cy="20" r="4" />
          <circle cx="19" cy="23" r="4" />
          <circle cx="27" cy="29" r="4" />
          <circle cx="13" cy="29" r="3.6" />
        </g>
      )}
      {id === "alga" && <rect x="11" y="6" width="18" height="28" rx="2.5" fill={C.nori} {...ink2} transform="rotate(-10 20 20)" />}
    </Svg>
  );
}

export function DrinkIcon({ id, className }: { id: DrinkId; className?: string }) {
  return (
    <Svg className={className} viewBox="0 0 40 40">
      {id === "pouch" && (
        <>
          <rect x="16" y="3.5" width="8" height="7" rx="2" fill={C.white} {...ink2} />
          <path d="M9 14c0-2 1-3.5 3.5-3.5h15c2.5 0 3.5 1.5 3.5 3.5v19c0 2-1 3.5-3.5 3.5h-15C10 36.5 9 35 9 33z" fill={C.sky} {...ink2} />
          <circle cx="20" cy="24" r="5" fill={C.lemon} stroke={C.ink} strokeWidth={1.6} />
        </>
      )}
      {id === "lata" && (
        <>
          <rect x="13" y="3.5" width="14" height="5" rx="2" fill="#E6E2F2" {...ink2} />
          <rect x="11" y="6.5" width="18" height="30" rx="5" fill={C.lime} {...ink2} />
          <circle cx="20" cy="21.5" r="5" fill={C.white} stroke={C.ink} strokeWidth={1.6} />
        </>
      )}
      {id === "nenhuma" && (
        <g stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
          <circle cx="20" cy="20" r="12" />
          <path d="M11.5 28.5 28.5 11.5" />
        </g>
      )}
    </Svg>
  );
}

export function IceIcon({ className }: { className?: string }) {
  return (
    <Svg className={className} viewBox="0 0 40 40">
      <rect x="17" y="27" width="6" height="10" rx="3" fill={C.wood} {...ink2} />
      <rect x="10" y="4" width="20" height="28" rx="9" fill={C.lime} {...ink2} />
      <circle cx="16.5" cy="17" r="1.6" fill={C.ink} />
      <circle cx="23.5" cy="17" r="1.6" fill={C.ink} />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Cena da experiência                                                 */
/* ------------------------------------------------------------------ */

type SceneProps = {
  step: StepNumber;
  pack: SpiceId | null;
  water: Water;
  toppings: readonly ToppingId[];
  drink: DrinkId | null;
  sorvete: boolean;
  label: string;
};

/** A tigela sempre à vista; a estação de água aparece no passo 2 e a bandeja cresce no passo 4. */
export function Scene({ step, pack, water, toppings, drink, sorvete, label }: SceneProps) {
  return (
    <svg className="scene" viewBox="0 0 300 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label}>
      <ellipse cx="150" cy="225" rx="80" ry="4.5" fill={C.ink} opacity={0.32} />
      <SparklePath x={34} y={36} r={9} fill={C.white} />
      <SparklePath x={270} y={30} r={11} fill={C.lime} />
      <SparklePath x={258} y={100} r={5} fill={C.white} />
      <path d={heartPath(44, 104, 14)} fill={C.lav} />
      {step === 2 && (
        <g transform="translate(110 4)">
          <g className="pop">
            <StationGroup />
          </g>
        </g>
      )}
      {step === 2 && water === "pouring" && <rect className="stream" x="147" y="96" width="6" height="62" rx="3" fill={C.sky} />}
      <g transform="translate(78 92) scale(1.2)">
        <BowlGroup pack={pack} water={water} toppings={toppings} chopsticks={step >= 3} animate />
      </g>
      {sorvete && (
        <g transform="translate(10 141) scale(0.72)">
          <g className="pop">
            <IceCreamGroup />
          </g>
        </g>
      )}
      {drink === "pouch" && (
        <g transform="translate(206 134) scale(0.8)">
          <g className="pop">
            <PouchGroup />
          </g>
        </g>
      )}
      {drink === "lata" && (
        <g transform="translate(206 136) scale(0.8)">
          <g className="pop">
            <CanGroup />
          </g>
        </g>
      )}
      {step === 2 && water === "done" && (
        <g transform="translate(206 62)">
          <g className="pop">
            <rect x="0" y="0" width="84" height="30" rx="15" fill={C.lime} {...ink} />
            <text x="42" y="20.5" textAnchor="middle" className="svg-label">
              Pronto!
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fachada da konbini (a revelação do fim)                             */
/* ------------------------------------------------------------------ */

type StorefrontProps = {
  pack: SpiceId | null;
  toppings: readonly ToppingId[];
  drink: DrinkId | null;
  sorvete: boolean;
};

const SHELF_COLORS = [C.lime, "#FF5A4E", "#FFF3CF", "#FFB45C", "#2A0D6E", C.white];

/**
 * Idol genérico em display de papelão (o spot de foto da entrada), no estilo kawaii dos adesivos:
 * rostinho de pontinhos, camiseta roxa com o selinho limão, copo de lámen numa mão e coração
 * de dedo na outra. É de propósito um personagem genérico: sem tatuagem, piercing, corrente ou
 * qualquer traço de uma pessoa real. Coordenadas 0–100 × 0–220 (base em y ≈ 209).
 */
function IdolGroup() {
  const skin = "#F6D8BF";
  const hair = "#1E1433";
  const blush = "#FF9EC7";
  const torso = "M36 63h28l14 7 6 16-10 4-5-9v37H31V81l-5 9-10-4 6-16z";
  const pants = "M31 118h38l-2 78H53l-3-56-3 56H33z";
  const cup = "M2 28h24l-3 27H5z";
  const armUp = "M19 84 13 60";
  const armHeart = "M79 89q4 13-13 11";
  // a mesma silhueta em duas camadas: contorno escuro e a placa branca do display
  const board = (color: string, width: number) => (
    <g stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" fill={color}>
      <circle cx="50" cy="40" r="22" />
      <path d={cup} />
      <path d={armUp} fill="none" />
      <path d={armHeart} fill="none" />
      <path d={torso} />
      <path d={pants} />
      <ellipse cx="40" cy="200" rx="11" ry="6" />
      <ellipse cx="60" cy="200" rx="11" ry="6" />
    </g>
  );
  return (
    <g>
      <ellipse cx="50" cy="209" rx="36" ry="6" fill={C.white} stroke={C.ink} strokeWidth={1.8} />
      {board(C.ink, 14)}
      {board(C.white, 10)}

      {/* braço levantado (atrás da manga) */}
      <path d={armUp} stroke={C.ink} strokeWidth={8.4} strokeLinecap="round" />
      <path d={armUp} stroke={skin} strokeWidth={6} strokeLinecap="round" />

      {/* calça cargo e tênis */}
      <path d={pants} fill="#241B3B" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <g stroke="#4A3E73" strokeWidth={1.3} fill="none">
        <rect x="34.5" y="148" width="8" height="12" rx="1.5" />
        <rect x="57.5" y="148" width="8" height="12" rx="1.5" />
      </g>
      <g fill={C.white} stroke={C.ink} strokeWidth={1.6}>
        <ellipse cx="40" cy="200" rx="11" ry="6" />
        <ellipse cx="60" cy="200" rx="11" ry="6" />
      </g>
      <path d="M33 199q7-3 14 0M53 199q7-3 14 0" stroke={C.lime} strokeWidth={1.8} strokeLinecap="round" />

      {/* pescoço, camiseta e selinho */}
      <rect x="45" y="57" width="10" height="9" fill={skin} stroke={C.ink} strokeWidth={1.2} />
      <path d={torso} fill="#7B3FF2" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M44 63l6 6.5 6-6.5" fill={skin} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <circle cx="59.5" cy="80" r="4.6" fill={C.lime} stroke={C.white} strokeWidth={1.4} />
      <path d="M59.5 77.4v3.2M59.5 82.4v.1" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />

      {/* braço do coração de dedo */}
      <path d={armHeart} stroke={C.ink} strokeWidth={8.4} strokeLinecap="round" fill="none" />
      <path d={armHeart} stroke={skin} strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx="65.5" cy="100" r="4.6" fill={skin} stroke={C.ink} strokeWidth={1.3} />
      <path d={heartPath(69, 91, 8)} fill="#FF7EB6" stroke={C.ink} strokeWidth={0.9} />

      {/* cabeça: orelhas, rosto kawaii e cabelo com franja */}
      <circle cx="28.5" cy="45" r="4" fill={skin} stroke={C.ink} strokeWidth={1.4} />
      <circle cx="71.5" cy="45" r="4" fill={skin} stroke={C.ink} strokeWidth={1.4} />
      <circle cx="50" cy="40" r="22" fill={skin} stroke={C.ink} strokeWidth={1.8} />
      <path
        d="M28 46C26 26 37 15 50 15C64 15 75 26 72 46C70 38 66 33 60 31C58 35 54 37 48 37C51 34 51 32 50 30C45 33 39 34 34 33C31 36 29 41 28 46Z"
        fill={hair}
        stroke={C.ink}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <circle cx="42" cy="47" r="2.8" fill={C.ink} />
      <circle cx="58" cy="47" r="2.8" fill={C.ink} />
      <circle cx="43" cy="46" r="0.9" fill={C.white} />
      <circle cx="59" cy="46" r="0.9" fill={C.white} />
      <path d="M45.5 53.5q4.5 4 9 0" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <ellipse cx="36.5" cy="52.5" rx="4" ry="2.3" fill={blush} />
      <ellipse cx="63.5" cy="52.5" rx="4" ry="2.3" fill={blush} />

      {/* copo de lámen com hashi, seguro pela mão */}
      <path d="M9 28 13 15M15 28 20 14" stroke={C.ink} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M9 28 13 15M15 28 20 14" stroke={C.wood} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M5 27q2.5-3 5 0t5 0 5 0" stroke={C.noodle} strokeWidth={2.2} strokeLinecap="round" />
      <path d={cup} fill={C.lime} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M3.4 35h21.2" stroke={C.ink} strokeWidth={1.2} />
      <circle cx="14" cy="44" r="5.2" fill={C.white} stroke={C.ink} strokeWidth={1.2} />
      <path d="M14 41.4v3.4M14 46.6v.1" stroke={C.roxo} strokeWidth={1.4} strokeLinecap="round" />
      <circle cx="13.5" cy="58" r="5.2" fill={skin} stroke={C.ink} strokeWidth={1.3} />

      {/* brilhos e coração soltos, como adesivos */}
      <path d={heartPath(89, 60, 12)} fill={C.lav} stroke={C.ink} strokeWidth={1} />
      <SparklePath x={88} y={30} r={6.5} fill={C.lime} />
      <SparklePath x={8} y={100} r={4.5} fill={C.lime} />
    </g>
  );
}

/** O idol do spot de foto como imagem avulsa (tela de entrada e seção da loja). */
export function Idol({ className }: { className?: string }) {
  return (
    <Svg className={className} viewBox="0 0 100 220">
      <IdolGroup />
    </Svg>
  );
}

/** Fachada ilustrada com o lámen do visitante no balcão (em x≈112, y≈192 de 400×300: origem do zoom). */
export function Storefront({ pack, toppings, drink, sorvete }: StorefrontProps) {
  const stripes = Array.from({ length: 8 }, (_, i) => 36 + i * 25.5);
  return (
    <svg
      className="storefront"
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fachada ilustrada da Aigoo! Asian, com o seu lámen no balcão da vitrine e o display em tamanho real ao lado da porta"
    >
      {/* calçada */}
      <rect x="0" y="268" width="400" height="32" fill="#5216C6" />
      <path d="M44 268v32M104 268v32M164 268v32M224 268v32M284 268v32M344 268v32" stroke="#4510B0" strokeWidth={2} />
      <path d="M0 268h400" stroke={C.ink} strokeWidth={3} />

      {/* prédio, platibanda e toldo listrado */}
      <rect x="24" y="52" width="312" height="216" fill={C.white} {...ink} />
      <rect x="16" y="40" width="328" height="24" rx="8" fill={C.roxoFundo} {...ink} />
      {stripes.map((x, i) => (
        <path
          key={x}
          d={`M${x} 64h25.5v22a12.75 9 0 0 1-25.5 0z`}
          fill={i % 2 ? C.white : C.lime}
          stroke={C.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      ))}

      {/* vitrine: prateleiras de lámen, geladeira e balcão */}
      <rect x="40" y="102" width="200" height="140" rx="6" fill={C.glass} {...ink} />
      <rect x="50" y="138" width="124" height="5" rx="2" fill={C.lav} />
      <rect x="50" y="176" width="124" height="5" rx="2" fill={C.lav} />
      {SHELF_COLORS.map((fill, i) => (
        <rect key={`a${i}`} x={54 + i * 20} y={118} width={14} height={20} rx={2} fill={fill} stroke={C.ink} strokeWidth={1.8} />
      ))}
      {SHELF_COLORS.map((_, i) => (
        <rect
          key={`b${i}`}
          x={54 + i * 20}
          y={156}
          width={14}
          height={20}
          rx={2}
          fill={SHELF_COLORS[(i + 3) % SHELF_COLORS.length]}
          stroke={C.ink}
          strokeWidth={1.8}
        />
      ))}
      <rect x="184" y="112" width="46" height="128" rx="5" fill={C.white} {...ink2} />
      <rect x="189" y="117" width="36" height="118" rx="3" fill="#DDF3FF" stroke={C.ink} strokeWidth={1.6} />
      <path d="M189 146h36M189 175h36M189 204h36" stroke={C.ink} strokeWidth={1.6} />
      {[193, 203, 213].map((x) => (
        <g key={x} stroke={C.ink} strokeWidth={1.4}>
          <rect x={x} y={127} width={8} height={18} rx={2} fill={C.sky} />
          <rect x={x} y={157} width={8} height={17} rx={2} fill={C.lime} />
          <rect x={x} y={185} width={8} height={18} rx={4} fill={x === 203 ? C.blush : C.lime} />
          <rect x={x} y={214} width={8} height={19} rx={2} fill={C.lav} />
        </g>
      ))}
      <rect x="40" y="214" width="144" height="28" fill={C.roxo} stroke={C.ink} strokeWidth={3} />
      <path d="M41.5 214.5h141" stroke={C.lime} strokeWidth={3} />
      <path d={heartPath(58, 114, 12)} fill={C.lime} stroke={C.ink} strokeWidth={1.4} />

      {/* o lámen do visitante no balcão */}
      {sorvete && (
        <g transform="translate(66 187) scale(0.24)">
          <IceCreamGroup />
        </g>
      )}
      <g transform="translate(90 172) scale(0.36)">
        <BowlGroup pack={pack ?? "picante"} water="done" toppings={toppings} chopsticks steam="#A98BFF" />
      </g>
      {drink === "pouch" && (
        <g transform="translate(132 183) scale(0.28)">
          <PouchGroup />
        </g>
      )}
      {drink === "lata" && (
        <g transform="translate(134 184) scale(0.28)">
          <CanGroup />
        </g>
      )}

      {/* porta com a plaquinha EM BREVE */}
      <rect x="252" y="102" width="72" height="166" rx="5" fill={C.white} {...ink} />
      <rect x="260" y="110" width="56" height="122" rx="4" fill={C.glass} stroke={C.ink} strokeWidth={2.4} />
      <rect x="303" y="178" width="5" height="26" rx="2.5" fill={C.ink} />
      <path d="M274 124 288 113 302 124" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <rect x="263" y="123" width="50" height="22" rx="6" fill={C.lime} stroke={C.ink} strokeWidth={2.4} />
      <text x="288" y="137.5" textAnchor="middle" className="svg-label svg-label--sm">
        EM BREVE
      </text>
      <circle cx="288" cy="80" r="15" fill={C.lav} {...ink2} />
      <path d={heartPath(288, 80.5, 15)} fill={C.white} stroke={C.ink} strokeWidth={1.6} />

      {/* spot de foto na entrada: display em tamanho real do idol genérico, na calçada ao lado da porta */}
      <g transform="translate(331 134) scale(0.68)">
        <IdolGroup />
      </g>
      <g transform="translate(310 92)">
        <path
          d="M8 0h72a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H54l-6 7-2-7H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z"
          fill={C.white}
          stroke={C.ink}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <text x="44" y="14.5" textAnchor="middle" className="svg-bubble">
          Te espero
        </text>
        <text x="44" y="27" textAnchor="middle" className="svg-bubble">
          na entrada! 📸
        </text>
      </g>

      {/* letreiro */}
      <rect x="100" y="4" width="160" height="56" rx="14" fill={C.roxo} {...ink} />
      <text x="180" y="37" textAnchor="middle" className="svg-logo">
        Aigoo<tspan fill={C.lime}>!</tspan>
      </text>
      <text x="137" y="52" className="svg-logo-sub svg-ko" fill={C.lime}>
        아이구!
      </text>
      <text x="223" y="52" textAnchor="end" className="svg-logo-sub" fill={C.lime}>
        ASIAN
      </text>

      {/* brilhos */}
      <SparklePath x={78} y={20} r={9} fill={C.lime} />
      <SparklePath x={286} y={22} r={7} fill={C.white} />
      <SparklePath x={12} y={92} r={6} fill={C.white} />
    </svg>
  );
}
