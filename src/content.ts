// Conteúdo do protótipo. Os textos de marca saíram dos posts do Instagram da Aigoo (27 e 29/12/2026):
// os 4 passos são os do carrossel "4 passos para viver a experiência coreana em Jacareí!".
// Os itens do "Monte seu lámen" (picâncias, toppings, bebidas) são ilustrativos até a Aigoo passar o cardápio.

export type SpiceId = "suave" | "medio" | "picante" | "ultra";
export type ToppingId = "ovo" | "queijo" | "cebolinha" | "kimchi" | "milho" | "alga";
export type DrinkId = "pouch" | "lata" | "nenhuma";
export type StepNumber = 1 | 2 | 3 | 4;

export type Spice = {
  id: SpiceId;
  label: string;
  phrase: string;
  heat: number;
  /** cor do caldo na tigela */
  broth: string;
  /** cor do pacote na prateleira e faixa de destaque */
  pack: string;
  accent: string;
};

export const spices: Spice[] = [
  { id: "suave", label: "Suave", phrase: "suave", heat: 0, broth: "#F2C14E", pack: "#FFF3CF", accent: "#FDB833" },
  { id: "medio", label: "Médio", phrase: "médio", heat: 1, broth: "#EE9536", pack: "#FFB45C", accent: "#FFFFFF" },
  { id: "picante", label: "Picante", phrase: "picante", heat: 2, broth: "#E0592A", pack: "#FF5A4E", accent: "#FFD54A" },
  { id: "ultra", label: "Ultra picante", phrase: "ultra picante", heat: 3, broth: "#B8201A", pack: "#2A0D6E", accent: "#FF3B2F" },
];

export const toppings: { id: ToppingId; label: string }[] = [
  { id: "ovo", label: "Ovo" },
  { id: "queijo", label: "Queijo" },
  { id: "cebolinha", label: "Cebolinha" },
  { id: "kimchi", label: "Kimchi" },
  { id: "milho", label: "Milho" },
  { id: "alga", label: "Alga" },
];

export const drinks: { id: DrinkId; label: string; phrase: string }[] = [
  { id: "pouch", label: "Pouch drink com gelo", phrase: "pouch drink com copo de gelo" },
  { id: "lata", label: "Refri asiático", phrase: "refri asiático" },
  { id: "nenhuma", label: "Sem bebida", phrase: "" },
];

export const stepsCopy: Record<StepNumber, { title: string; note: string }> = {
  1: { title: "Escolha seu lámen favorito nas prateleiras", note: "do suave ao ultra picante!" },
  2: { title: "Prepare na hora na estação de água quente", note: "com o bowl coreano" },
  3: { title: "Personalize com os toppings", note: "toppings livres e adicionais da geladeira" },
  4: { title: "Complete com bebida e sorvete asiático", note: "e os snacks te esperam na loja!" },
};

export type ArtId = "ramen" | "onigiri" | "pouch" | "icecream" | "can" | "lightstick";

/** O que vai ter na loja, segundo as legendas dos posts. */
export const konbini: { title: string; text: string; art: ArtId }[] = [
  { title: "Lámen coreano na hora", text: "Do suave ao ultra picante, montado com adicionais.", art: "ramen" },
  { title: "Onigiri", text: "O bolinho de arroz clássico, para provar junto.", art: "onigiri" },
  { title: "Pouch drink com copo de gelo", text: "O queridinho das conveniências coreanas.", art: "pouch" },
  { title: "Sorvetes asiáticos", text: "Para fechar com um docinho gelado.", art: "icecream" },
  { title: "Snacks e bebidas", text: "Salgadinhos e latinhas asiáticas para levar.", art: "can" },
  { title: "Mimos de K-pop, doramas & GL", text: "Para quem vive o fandom.", art: "lightstick" },
];
