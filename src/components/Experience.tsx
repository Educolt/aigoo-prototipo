"use client";

// Monte seu lámen: entrada → 4 passos do carrossel da Aigoo → revelação da loja.
// Interação confirmada com a Code.Base em 30/12/2026:
// - a página abre com o logo, "Algo incrível está chegando..." e o botão "Montar meu lámen";
// - a mesma área vira os 4 passos, com Voltar/Próximo e a tigela sempre à vista;
// - em "Finalizar", a cena se afasta da tigela e revela a fachada da konbini, com o combo,
//   o botão de mandar no WhatsApp para quem vai junto e a Lista VIP.

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { drinks, spices, stepsCopy, toppings } from "@/content";
import type { DrinkId, SpiceId, StepNumber, ToppingId } from "@/content";
import { capitalize, comboText, shareMessage } from "@/lib/combo";
import { whatsappShareUrl } from "@/lib/site";
import { BowlSvg, DrinkIcon, IceIcon, Lightstick, Onigiri, PackArt, PouchDrink, Scene, Storefront, ToppingIcon } from "./art";
import type { Water } from "./art";
import { ArrowLeft, ArrowRight, Heart, Heat, Sparkle, WhatsAppIcon } from "./icons";
import { LoadingBar } from "./LoadingBar";
import { Logo } from "./Logo";
import { VipForm } from "./Vip";

type Phase = "intro" | StepNumber | "reveal";

/** Tempo da água caindo na tigela. */
const POUR_MS = 1700;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Experience() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [pack, setPack] = useState<SpiceId | null>(null);
  const [water, setWater] = useState<Water>("none");
  const [tops, setTops] = useState<ToppingId[]>([]);
  const [drink, setDrink] = useState<DrinkId | null>(null);
  const [sorvete, setSorvete] = useState(false);
  const [hint, setHint] = useState("");
  const areaRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  // a água cai e, no fim, a tigela fica pronta
  useEffect(() => {
    if (water !== "pouring") return;
    const timer = window.setTimeout(() => setWater("done"), reducedMotion() ? 200 : POUR_MS);
    return () => window.clearTimeout(timer);
  }, [water]);

  // a cada troca de etapa: mantém a área à vista e leva o foco para o título novo
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      return;
    }
    const area = areaRef.current;
    if (area && area.getBoundingClientRect().top < 0) {
      area.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const combo = comboText({ pack, tops, drink, sorvete });

  const go = (next: Phase) => {
    setHint("");
    setPhase(next);
  };

  function next() {
    if (phase === 1 && !pack) return setHint("Toque num pacote da prateleira para continuar 👆");
    if (phase === 2 && water !== "done") {
      return setHint(water === "pouring" ? "Quase lá, a água está caindo..." : "Toque em “Colocar água quente” primeiro 💧");
    }
    if (phase === 4) return go("reveal");
    if (phase === 1 || phase === 2 || phase === 3) go((phase + 1) as StepNumber);
  }

  function back() {
    if (phase === 1) return go("intro");
    if (phase === 2 || phase === 3 || phase === 4) go((phase - 1) as StepNumber);
  }

  function restart() {
    setPack(null);
    setWater("none");
    setTops([]);
    setDrink(null);
    setSorvete(false);
    go(1);
  }

  const sceneLabel = !pack
    ? "Tigela vazia, esperando o lámen"
    : water === "none"
      ? `Tigela com o lámen ${spices.find((s) => s.id === pack)?.phrase}, ainda sem água`
      : `Tigela: ${combo}`;

  return (
    <section className="exp grid-bg" id="experiencia" aria-label="Monte seu lámen na Aigoo">
      <div className="container exp__area" ref={areaRef}>
        {phase === "intro" && <Intro onStart={() => go(1)} />}

        {typeof phase === "number" && (
          <Stage
            step={phase}
            pack={pack}
            water={water}
            tops={tops}
            drink={drink}
            sorvete={sorvete}
            hint={hint}
            sceneLabel={sceneLabel}
            headingRef={headingRef}
            onPack={(id) => {
              setPack(id);
              setHint("");
            }}
            onPour={() => {
              setWater("pouring");
              setHint("");
            }}
            onTop={(id) => setTops((list) => (list.includes(id) ? list.filter((t) => t !== id) : [...list, id]))}
            onDrink={setDrink}
            onSorvete={() => setSorvete((value) => !value)}
            onBack={back}
            onNext={next}
          />
        )}

        {phase === "reveal" && (
          <Reveal pack={pack} tops={tops} drink={drink} sorvete={sorvete} combo={combo} headingRef={headingRef} onRestart={restart} />
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="intro">
      <div className="intro__content">
        <p className="intro__pill-row">
          <Sparkle className="spark" />
          <span className="pill">Jacareí • SP</span>
          <Sparkle className="spark" />
        </p>
        <p className="intro__logo">
          <span className="sr-only">Aigoo! Asian</span>
          <Logo size="lg" />
          <Heart className="intro__heart" />
        </p>
        <p className="intro__title">
          <span>Algo incrível</span> <span className="lime">está chegando...</span>
        </p>
        <LoadingBar value={85} />
        <p className="intro__lead">
          Conveniência asiática, lámen na hora, K-pop, doramas & GL <span aria-hidden="true">💜</span>
        </p>
        <div className="intro__ctas">
          <button type="button" className="btn btn--lime btn--big" onClick={onStart}>
            Montar meu lámen <span aria-hidden="true">🍜</span>
          </button>
          <a className="intro__skip" href="#loja">
            Só quero ver a loja ↓
          </a>
        </div>
      </div>
      <BowlSvg className="sticker sticker--ramen" />
      <Onigiri className="sticker sticker--onigiri" />
      <PouchDrink className="sticker sticker--pouch" />
      <Lightstick className="sticker sticker--lightstick" />
    </div>
  );
}

/* ------------------------------------------------------------------ */

type StageProps = {
  step: StepNumber;
  pack: SpiceId | null;
  water: Water;
  tops: ToppingId[];
  drink: DrinkId | null;
  sorvete: boolean;
  hint: string;
  sceneLabel: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onPack: (id: SpiceId) => void;
  onPour: () => void;
  onTop: (id: ToppingId) => void;
  onDrink: (id: DrinkId) => void;
  onSorvete: () => void;
  onBack: () => void;
  onNext: () => void;
};

function Stage(props: StageProps) {
  const { step, pack, water, tops, drink, sorvete, hint, sceneLabel, headingRef } = props;
  const copy = stepsCopy[step];

  return (
    <div className="stage">
      <div className="stage__scene">
        <Scene step={step} pack={pack} water={water} toppings={tops} drink={drink} sorvete={sorvete} label={sceneLabel} />
      </div>

      {/* key: cada passo entra com uma transição curta */}
      <div className="stage__panel" key={step}>
        <header className="stage__head">
          <div className="stage__progress">
            <span className="pill">
              Passo {step}
              <span className="sr-only"> de 4</span>
            </span>
            <ol className="dots" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className={n < step ? "is-done" : n === step ? "is-current" : undefined} />
              ))}
            </ol>
          </div>
          <h2 className="stage__title" ref={headingRef} tabIndex={-1}>
            {copy.title}
          </h2>
          <p className="stage__note">({copy.note})</p>
        </header>

        <div className="stage__options">
          {step === 1 && (
            <fieldset className="shelf">
              <legend className="sr-only">Escolha o pacote de lámen</legend>
              {spices.map((s) => (
                <label key={s.id} className="pack">
                  <input type="radio" name="pacote" value={s.id} checked={pack === s.id} onChange={() => props.onPack(s.id)} />
                  <span className="pack__card">
                    <PackArt spice={s.id} className="pack__art" />
                    <span className="pack__name">{s.label}</span>
                    <Heat n={s.heat} />
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 2 && (
            <div className="pour">
              {water === "done" ? (
                <p className="pill pill--big">Água no ponto ✓</p>
              ) : (
                <button type="button" className="btn btn--lime btn--big" onClick={props.onPour} disabled={water === "pouring"}>
                  {water === "pouring" ? "Enchendo a tigela..." : "💧 Colocar água quente"}
                </button>
              )}
              <p className="pour__note" aria-live="polite">
                {water === "done"
                  ? "Mais uns minutinhos e o lámen está no ponto. Na Aigoo é assim: na hora."
                  : "Na Aigoo você mesmo prepara, na hora, com o bowl coreano."}
              </p>
            </div>
          )}

          {step === 3 && (
            <fieldset className="tops">
              <legend className="sr-only">Escolha os toppings</legend>
              {toppings.map((t) => (
                <label key={t.id} className="top">
                  <input type="checkbox" checked={tops.includes(t.id)} onChange={() => props.onTop(t.id)} />
                  <span className="top__card">
                    <ToppingIcon id={t.id} className="top__icon" />
                    {t.label}
                  </span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 4 && (
            <div className="extras">
              <fieldset className="extras__group">
                <legend>Para beber</legend>
                <div className="chips">
                  {drinks.map((d) => (
                    <label key={d.id} className="chip">
                      <input type="radio" name="bebida" value={d.id} checked={drink === d.id} onChange={() => props.onDrink(d.id)} />
                      <span className="chip__body">
                        <DrinkIcon id={d.id} className="chip__icon" />
                        {d.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="extras__group">
                <legend>Sobremesa</legend>
                <div className="chips">
                  <label className="chip">
                    <input type="checkbox" checked={sorvete} onChange={props.onSorvete} />
                    <span className="chip__body">
                      <IceIcon className="chip__icon" />
                      Sorvete asiático
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>
          )}
        </div>

        <div className="stage__nav">
          <button type="button" className="btn btn--ghost btn--sm" onClick={props.onBack}>
            <ArrowLeft /> Voltar
          </button>
          <button type="button" className="btn btn--lime" onClick={props.onNext}>
            {step === 4 ? "Finalizar" : "Próximo"} <ArrowRight />
          </button>
        </div>
        <p className="stage__hint" role="status">
          {hint}
        </p>
        <p className="stage__foot">Protótipo · itens ilustrativos, o cardápio oficial sai na inauguração</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

type RevealProps = {
  pack: SpiceId | null;
  tops: ToppingId[];
  drink: DrinkId | null;
  sorvete: boolean;
  combo: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
};

function Reveal({ pack, tops, drink, sorvete, combo, headingRef, onRestart }: RevealProps) {
  return (
    <div className="reveal">
      <div className="reveal__art">
        <Storefront pack={pack} toppings={tops} drink={drink} sorvete={sorvete} />
      </div>
      <div className="reveal__text">
        <p className="pill">Lámen pronto ✓</p>
        <h2 className="reveal__title" ref={headingRef} tabIndex={-1}>
          Seu lámen está pronto! <span aria-hidden="true">🍜</span>
        </h2>
        <p className="reveal__lead">
          E ele te espera aqui: <strong>a 1ª konbini asiática do Vale do Paraíba</strong>, em breve em Jacareí • SP.
        </p>
        <p className="reveal__combo">
          <span className="reveal__combo-label">Seu combo</span>
          {capitalize(combo)}
        </p>
        <a className="btn btn--lime" href={whatsappShareUrl(shareMessage(combo))} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Mandar meu combo para quem vai junto
        </a>
        <div className="reveal__vip">
          <h3 className="reveal__vip-title">Lista VIP da inauguração</h3>
          <p>Os primeiros clientes vão ganhar surpresa. Deixe seu WhatsApp e saiba a data antes de todo mundo.</p>
          <VipForm idPrefix="revelacao" compact />
        </div>
        <div className="reveal__links">
          <button type="button" className="link-btn" onClick={onRestart}>
            Montar outro lámen
          </button>
          <a className="link-btn" href="#loja">
            Ver o que tem na loja ↓
          </a>
        </div>
      </div>
    </div>
  );
}
