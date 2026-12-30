import { site } from "@/lib/site";
import { InstagramIcon, Pin } from "./icons";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer grid-bg grid-bg--deep">
      <div className="container">
        <div className="site-footer__cta">
          <p className="pill">
            <Pin /> Em breve em Jacareí • SP
          </p>
          <h2 className="site-footer__title">
            Siga para spoilers e abertura! <span aria-hidden="true">🔔</span>
          </h2>
          <a className="btn btn--lime" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Seguir {site.instagramHandle}
          </a>
        </div>
        <div className="site-footer__bottom">
          <p>
            <span className="sr-only">Aigoo! Asian</span>
            <Logo size="sm" />
          </p>
          <p className="site-footer__tags">#aigooasian #jacarei #lamencoreano #konbini #kpop #doramas</p>
          <p className="site-footer__credit">
            Protótipo de apresentação feito por{" "}
            <a href={site.madeBy.url} target="_blank" rel="noopener noreferrer">
              {site.madeBy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
