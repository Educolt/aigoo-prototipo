# Design system · Aigoo! Asian

Tirado dos três primeiros posts do Instagram [@aigooasian](https://www.instagram.com/aigooasian/) (27 e 29/12/2026): "Algo incrível está chegando...", "A 1ª Konbini Asiática do Vale do Paraíba!" e o carrossel "4 passos para viver a experiência coreana em Jacareí!". As cores foram medidas nos próprios posts; os tokens vivem em `src/app/globals.css` (`:root`) e as cores das ilustrações em `src/components/art.tsx` (`C`).

## Cores

| Token | Valor | Onde aparece nos posts | Uso |
|---|---|---|---|
| `--roxo` | `#6622E4` | fundo de todos os posts (medido: `#6522E4`, `#6821E4`, `#6B2CD5`) | fundo principal |
| `--roxo-medio` | `#5A1BD2` | variação do fundo | seções alternadas |
| `--roxo-fundo` | `#3A0F9E` | sombras do roxo | rodapé, platibanda da fachada |
| `--ink` | `#2A0D6E` | contorno das ilustrações, texto das pílulas | contornos, texto sobre limão e branco, sombra "adesivo" |
| `--lime` | `#A6E443` | pílulas, "ESTÁ CHEGANDO...", "!" do logo, molduras (medido: `#A3E545`–`#B4E950`) | destaque, botões, pílulas |
| `--lavanda` | `#C9B5FF` | corações e detalhes lilás | corações, tábuas da prateleira |
| `--lavanda-clara` | `#EEE8FF` | brilhos claros das ilustrações | campos de formulário, vidro |
| branco | `#FFFFFF` | títulos e ilustrações | texto principal, cards |

Contraste: branco sobre `--roxo` ≈ 7,2:1; limão sobre `--roxo` ≈ 4,7:1; `--ink` sobre limão ≈ 8,2:1.

## Tipografia

- **Títulos**: arredondada e pesada, em caixa alta nos chamados de hype. Usamos [Fredoka](https://fonts.google.com/specimen/Fredoka) 600/700 como equivalente livre.
- **Texto**: arredondada e leve. [Nunito](https://fonts.google.com/specimen/Nunito).
- **Coreano** ("아이구!" do logo): [Jua](https://fonts.google.com/specimen/Jua), em subconjunto só com esses glifos.
- Primeira linha em branco e segunda em limão ("ALGO INCRÍVEL / ESTÁ CHEGANDO...", "A 1ª konbini asiática / do Vale do Paraíba!").

## Logo

"Aigoo" em branco com o "!" em limão levemente inclinado; embaixo, "아이구!" em limão à esquerda e "ASIAN" em limão à direita. No post há também a versão selo (círculo roxo com borda limão, tigela em cima e "EM BREVE • JACAREÍ • SP" em volta). No protótipo o logo foi recriado em texto (`src/components/Logo.tsx`) até chegar o vetor oficial.

## Formas e componentes

- **Pílula**: fundo limão, texto `--ink` em caixa alta espaçada ("JACAREÍ • SP", "PASSO 1", "NOVIDADE EM JACAREÍ • SP").
- **Fundo quadriculado**: grade branca a ~7,5% sobre o roxo, células de 44px (post "Algo incrível...").
- **Moldura**: borda limão fina com cantos arredondados, como nos slides do carrossel.
- **Adesivo**: card branco com contorno `--ink` de 3px e sombra sólida deslocada para baixo (`0 6px 0 --ink`). Vale para cards, botões e formulários.
- **Botão**: pílula com contorno `--ink` e sombra sólida; afunda 3px ao tocar.
- **Barra de carregamento**: trilho escuro com borda branca e brilho limão; preenchimento limão em degradê ("85% CARREGANDO...").

## Ilustrações

Kawaii e chapadas: contorno grosso `--ink`, cores lisas, rostinhos (olho piscando, bochechas rosadas `#FF9EC7`) em onigiri e sorvete. Temas dos posts: tigela de lámen com hashi e ovo, onigiri, pouch drink com copo de gelo, latinha, lightstick de K-pop com coração, prateleira de pacotes de lámen. Sempre com brilhos de quatro pontas (branco e limão) e corações (limão e lavanda) em volta.

## Voz

Animada, de fã para fã. Caixa alta nos chamados ("JACAREÍ, VOCÊS ESTÃO PRONTOS?!"), emojis pontuais (✨ 🍜 📍 🔔 👀 💜), vocabulário do público (K-pop, doramas, GL, konbini, lámen). Convites curtos: "Siga para spoilers e abertura!", "mande para quem vai junto". Sem preço, data ou endereço que a marca não divulgou.

## Movimento

Mola curta (`--mola`) para coisas que entram (estação de água, bebidas, "Pronto!"); toppings caem na tigela; o caldo sobe enquanto a água cai; vapor sobe devagar em loop; a revelação é um zoom-out da tigela para a fachada. Com `prefers-reduced-motion`, tudo vai direto ao estado final.
