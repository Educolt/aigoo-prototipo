import { konbini } from "@/content";
import { asset, site } from "@/lib/site";
import { Art, Idol } from "./art";
import { CameraIcon, Pin } from "./icons";

// Prévia local com a foto do display que a cliente mandou. O arquivo fica em public/referencias/
// (fora do git) e só aparece quando NEXT_PUBLIC_SPOT_FOTO é definido no build local.
// O build do GitHub Pages não define a variável e mostra o desenho.
const spotPhoto = process.env.NEXT_PUBLIC_SPOT_FOTO;

/** O que vai ter na loja (legendas dos posts de 27 e 29/12/2026) e o spot de foto da entrada. */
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

        {/* spot de foto: o display em tamanho real da entrada (idol genérico, sem a foto do artista) */}
        <div className="spot">
          {spotPhoto ? (
            <img
              className="spot__idol"
              src={asset(spotPhoto)}
              alt="Display em tamanho real na entrada da Aigoo"
              width={560}
              height={1384}
              loading="lazy"
            />
          ) : (
            <Idol className="spot__idol" />
          )}
          <div className="spot__text">
            <p className="pill">
              <CameraIcon /> Spot pra foto
            </p>
            <h3 className="spot__title">Tire sua foto com o display em tamanho real na entrada</h3>
            <p className="spot__lead">
              E marque{" "}
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}
              </a>{" "}
              <span aria-hidden="true">💜</span>
            </p>
          </div>
        </div>

        <p className="loja__where">
          <Pin className="loja__pin" />
          Em breve em Jacareí • SP. Endereço e data da inauguração saem no Instagram.
        </p>
      </div>
    </section>
  );
}
