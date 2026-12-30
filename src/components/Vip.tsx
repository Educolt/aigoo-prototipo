"use client";

// Lista VIP da inauguração. No protótipo nada é enviado: a confirmação aparece na própria
// página, sem modal. Em produção, o envio entra em onSubmit (planilha, banco ou WhatsApp da loja).
// O formulário aparece em dois lugares (revelação e seção da lista) e compartilha o estado.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type VipState = { joined: string | null; join: (name: string) => void };

const VipContext = createContext<VipState>({ joined: null, join: () => {} });

export function VipProvider({ children }: { children: ReactNode }) {
  const [joined, setJoined] = useState<string | null>(null);
  return <VipContext.Provider value={{ joined, join: setJoined }}>{children}</VipContext.Provider>;
}

type Errors = { nome?: string; whats?: string };

export function VipForm({ idPrefix, compact = false }: { idPrefix: string; compact?: boolean }) {
  const { joined, join } = useContext(VipContext);
  const [errors, setErrors] = useState<Errors>({});
  const doneRef = useRef<HTMLParagraphElement>(null);
  const submitted = useRef(false);

  useEffect(() => {
    if (joined && submitted.current) {
      submitted.current = false;
      doneRef.current?.focus();
    }
  }, [joined]);

  if (joined) {
    return (
      <div className={`vip-done${compact ? " vip-done--compact" : ""}`}>
        <p className="vip-done__title" ref={doneRef} tabIndex={-1}>
          Prontinho, {joined}! <span aria-hidden="true">💜</span>
        </p>
        <p>Você está na Lista VIP da Aigoo. Quando a data sair, você fica sabendo primeiro.</p>
        <p className="vip-done__proto">Protótipo: nenhum dado foi enviado.</p>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") ?? "").trim();
    const whats = String(data.get("whatsapp") ?? "").replace(/\D/g, "");
    const found: Errors = {};
    if (nome.length < 2) found.nome = "Conta pra gente seu nome.";
    if (whats.length < 10 || whats.length > 13) found.whats = "Coloque o WhatsApp com DDD, tipo (12) 99999-9999.";
    setErrors(found);
    if (found.nome || found.whats) {
      document.getElementById(found.nome ? `${idPrefix}-nome` : `${idPrefix}-whats`)?.focus();
      return;
    }
    submitted.current = true;
    join(nome.split(/\s+/)[0]);
  }

  return (
    <form className={`vip-form${compact ? " vip-form--compact" : ""}`} noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor={`${idPrefix}-nome`}>Seu nome</label>
        <input
          id={`${idPrefix}-nome`}
          name="nome"
          autoComplete="given-name"
          required
          aria-invalid={errors.nome ? true : undefined}
          aria-describedby={errors.nome ? `${idPrefix}-nome-erro` : undefined}
        />
        {errors.nome && (
          <p className="field__error" id={`${idPrefix}-nome-erro`}>
            {errors.nome}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-whats`}>WhatsApp com DDD</label>
        <input
          id={`${idPrefix}-whats`}
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(12) 99999-9999"
          required
          aria-invalid={errors.whats ? true : undefined}
          aria-describedby={errors.whats ? `${idPrefix}-whats-erro` : undefined}
        />
        {errors.whats && (
          <p className="field__error" id={`${idPrefix}-whats-erro`}>
            {errors.whats}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn--violet btn--block">
        Quero entrar na Lista VIP
      </button>
      <p className="vip-form__consent">Ao entrar, você aceita receber mensagens da Aigoo sobre a inauguração.</p>
    </form>
  );
}

export function VipSection() {
  return (
    <section className="section vip" id="lista-vip" aria-labelledby="vip-title">
      <div className="container vip__grid">
        <div className="vip__intro">
          <p className="pill pill--violet">Lista VIP</p>
          <h2 id="vip-title" className="h2">
            Saiba da inauguração antes de todo mundo
          </h2>
          <p className="vip__lead">
            A data sai em breve e os primeiros clientes vão ganhar uma surpresa. Deixe seu nome e WhatsApp para receber o aviso
            primeiro.
          </p>
        </div>
        <div className="vip__card">
          <VipForm idPrefix="lista" />
        </div>
      </div>
    </section>
  );
}
