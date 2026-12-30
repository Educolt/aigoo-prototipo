import { drinks, spices, toppings } from "@/content";
import type { DrinkId, SpiceId, ToppingId } from "@/content";
import { site } from "@/lib/site";

export type Combo = {
  pack: SpiceId | null;
  tops: readonly ToppingId[];
  drink: DrinkId | null;
  sorvete: boolean;
};

const list = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });

/** "lámen picante com ovo e queijo + pouch drink com copo de gelo + sorvete asiático" */
export function comboText({ pack, tops, drink, sorvete }: Combo) {
  const level = spices.find((s) => s.id === pack) ?? spices[0];
  const names = toppings.filter((t) => tops.includes(t.id)).map((t) => t.label.toLowerCase());
  let text = `lámen ${level.phrase}${names.length ? ` com ${list.format(names)}` : " raiz, sem toppings"}`;
  const extras: string[] = [];
  const chosenDrink = drinks.find((d) => d.id === drink);
  if (chosenDrink?.phrase) extras.push(chosenDrink.phrase);
  if (sorvete) extras.push("sorvete asiático");
  if (extras.length) text += ` + ${extras.join(" + ")}`;
  return text;
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function shareMessage(combo: string) {
  return [
    "Bora na inauguração da Aigoo! Asian em Jacareí? 🍜",
    `Montei meu combo: ${combo}.`,
    `Segue o ${site.instagramHandle} pra saber a data: ${site.instagramUrl}`,
  ].join("\n");
}
