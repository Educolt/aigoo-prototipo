"use client";

// Loading da página com a barra "carregando..." da Aigoo (confirmado com a Code.Base em 30/12/2026):
// tela roxa com o selo e a barra enchendo de 0 a 100% enquanto a página carrega (entre 1 e 2,5 s);
// em 100% a tela some com um fade e aparece a entrada. Só na primeira visita da sessão.
//
// Quem liga a tela é o script inline do layout, que põe data-loader="on" no <html> antes da
// primeira pintura. Sem JavaScript, em visita repetida ou com movimento reduzido ela nem aparece.

import { useEffect, useState } from "react";
import { LOADER_KEY, asset } from "@/lib/site";

const MIN_MS = 1000;
const MAX_MS = 2500;
const HOLD_MS = 300;
const FADE_MS = 450;

export function PageLoader() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loader !== "on") return;

    let loaded = document.readyState === "complete";
    let fontsReady = false;
    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad);
    void document.fonts.ready.then(() => {
      fontsReady = true;
    });

    const start = performance.now();
    const timers: number[] = [];
    let shown = 0;
    let frame = 0;

    const finish = () => {
      try {
        sessionStorage.setItem(LOADER_KEY, "1");
      } catch {
        // sem sessionStorage (aba anônima bloqueada): só não lembra da visita
      }
      timers.push(
        window.setTimeout(() => {
          root.dataset.loader = "leaving";
          timers.push(window.setTimeout(() => root.removeAttribute("data-loader"), FADE_MS));
        }, HOLD_MS),
      );
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const ready = (loaded && fontsReady && elapsed >= MIN_MS) || elapsed >= MAX_MS;
      // até a página ficar pronta, sobe rápido no começo e desacelera perto de 90%; depois corre até 100%
      shown = ready ? Math.min(100, shown + 3) : Math.max(shown, 90 * (1 - Math.exp(-elapsed / 600)));
      setPct(Math.floor(shown));
      if (shown >= 100) return finish();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader__box">
        <img className="page-loader__selo" src={asset("/brand/aigoo-selo.webp")} alt="" width={640} height={640} />
        <div className="page-loader__track">
          <div className="page-loader__fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="page-loader__label">{pct < 100 ? `${pct}% carregando...` : "Pronto! ✨"}</p>
      </div>
    </div>
  );
}
