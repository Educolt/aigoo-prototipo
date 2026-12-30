import { konbini } from "@/content";
import { Art } from "./art";
import { Pin } from "./icons";

/** O que vai ter na loja (legendas dos posts de 27 e 29/12/2026). */
export function StoreSection() {
  return (
    <section className="section loja" id="loja" aria-labelledby="loja-title">
      <div className="container">
        <div className="section__head">
          <p className="pill">Novidade em Jacareí • SP</p>
          <h2 id="loja-title" className="h2">
            <span className="lime">A 1ª konbini asiática</span> do Vale do Paraíba!
          </h2>
          <p className="lead">A 1ª estação de lámen self-service & conveniência asiática. Viva a experiência dos doramas sem sair do Vale!</p>
        </div>
        <ul className="loja__grid">
          {konbini.map((item) => (
            <li className="sticker-card" key={item.title}>
              <Art id={item.art} className="sticker-card__art" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="loja__where">
          <Pin className="loja__pin" />
          Em breve em Jacareí • SP. Endereço e data da inauguração saem no Instagram.
        </p>
      </div>
    </section>
  );
}
