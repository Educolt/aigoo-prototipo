// Configuração do protótipo. Tudo aqui saiu dos posts do Instagram da Aigoo (27 e 29/12/2026).
// Endereço, data de inauguração, WhatsApp da loja e cardápio ainda não foram divulgados: não inventar.

export const site = {
  name: "Aigoo! Asian",
  shortName: "Aigoo",
  city: "Jacareí • SP",
  instagramUrl: "https://www.instagram.com/aigooasian/",
  instagramHandle: "@aigooasian",
  madeBy: { name: "Code.Base", url: "https://code-base.site/" },
} as const;

/** Endereço público, sem barra no fim. O workflow do GitHub Pages preenche NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://educolt.github.io/aigoo-prototipo").replace(/\/+$/, "");

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const seo = {
  title: "Aigoo! Asian · Konbini asiática e lámen na hora em Jacareí",
  description:
    "Monte seu lámen e conheça a 1ª konbini asiática do Vale do Paraíba: lámen coreano na hora, onigiri, pouch drinks, sorvetes asiáticos e mimos de K-pop, doramas & GL. Em breve em Jacareí, SP.",
  shareTitle: "Aigoo! Asian · Monte seu lámen antes da inauguração",
  shareDescription: "Algo incrível está chegando em Jacareí: lámen coreano na hora, conveniência asiática, K-pop, doramas & GL.",
} as const;

/** Compartilhar no WhatsApp sem número: o próprio app pede para escolher o contato. */
export function whatsappShareUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
