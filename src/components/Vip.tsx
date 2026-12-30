"use client";

// Lista VIP da inauguração = grupo da Aigoo no WhatsApp (pedido da Paula em 30/12/2026).
// O botão abre o link de convite do grupo. Sem formulário, sem servidor: o site continua estático.
// Enquanto vipGroupUrl estiver vazio, o botão mostra um aviso de protótipo na própria página.

import { useState } from "react";
import { vipGroupUrl } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function VipJoin() {
  const [notice, setNotice] = useState(false);

  return (
    <div className="vip-join">
      {vipGroupUrl ? (
        <a className="btn btn--violet btn--block" href={vipGroupUrl} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Entrar no grupo VIP
        </a>
      ) : (
        <button type="button" className="btn btn--violet btn--block" onClick={() => setNotice(true)}>
          <WhatsAppIcon /> Entrar no grupo VIP
        </button>
      )}
      <p className="vip-join__note" role="status">
        {notice ? (
          <span className="vip-join__proto">Protótipo: aqui entra o link de convite do grupo da Aigoo no WhatsApp.</span>
        ) : (
          "Você entra pelo WhatsApp e pode sair quando quiser."
        )}
      </p>
    </div>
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
            A data sai em breve e os primeiros clientes vão ganhar uma surpresa. A Lista VIP é o grupo da Aigoo no WhatsApp: quem
            está lá fica sabendo primeiro.
          </p>
        </div>
        <div className="vip__card">
          <p className="vip__card-icon" aria-hidden="true">
            <WhatsAppIcon />
          </p>
          <h3 className="vip__card-title">Grupo VIP da Aigoo</h3>
          <p className="vip__card-text">Um toque e você entra. A data da inauguração e a surpresa dos primeiros clientes saem lá primeiro.</p>
          <VipJoin />
        </div>
      </div>
    </section>
  );
}
