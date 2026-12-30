import { Logo } from "./Logo";

/** Cabeçalho simples no topo: rola junto com a página (sem fixar, sem auto-hide). */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__row">
        <a className="site-header__brand" href="#experiencia">
          <span className="sr-only">Aigoo! Asian, voltar ao início</span>
          <Logo size="sm" />
        </a>
        <div className="site-header__actions">
          <span className="pill pill--outline site-header__city">Jacareí • SP</span>
          <a className="btn btn--lime btn--sm" href="#lista-vip">
            Lista VIP
          </a>
        </div>
      </div>
    </header>
  );
}
