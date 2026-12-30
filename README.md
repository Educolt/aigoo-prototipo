# Aigoo! Asian · protótipo interativo

Protótipo de apresentação do site da **Aigoo! Asian**, a konbini asiática com estação de lámen self-service que vai abrir em Jacareí (SP), no Vale do Paraíba. O visual segue o design system tirado dos posts do Instagram [@aigooasian](https://www.instagram.com/aigooasian/) (ver `DESIGN.md`).

Feito por [Code.Base](https://code-base.site/).

## A ideia

O site é uma experiência, não uma vitrine de seções: o visitante **monta o próprio lámen** seguindo os mesmos 4 passos do carrossel da marca e, no fim, a cena se afasta da tigela e **revela a fachada da loja**, com o lámen dele no balcão. É ali que ele manda o combo no WhatsApp para quem vai junto e entra na Lista VIP da inauguração.

Por que isso ajuda a Aigoo agora (pré-inauguração, perfil novo):

- **Ensina o formato da loja** antes da abertura: lámen self-service ainda é novidade na região, e o visitante chega sabendo como funciona.
- **Gera conversa e alcance**: o combo pronto vira mensagem para mandar no WhatsApp, o mesmo "mande para quem vai junto" das legendas.
- **Cria uma lista própria** de contatos para avisar a data e entregar a "surpresa para os primeiros clientes", sem depender do algoritmo do Instagram.

## O fluxo

1. **Entrada**: logo, "Algo incrível está chegando..." e a barra "85% carregando..." do post de 27/12, que enche uma vez ao abrir a página. Botão "Montar meu lámen" e o link "Só quero ver a loja".
2. **Passo 1**: escolher um pacote na prateleira (Suave, Médio, Picante, Ultra picante). O bloco de lámen cai na tigela com o sachê na cor do pacote.
3. **Passo 2**: "Colocar água quente". A estação de água aparece, a água cai, o caldo sobe na cor da picância e sai vapor.
4. **Passo 3**: toppings (ovo, queijo, cebolinha, kimchi, milho, alga), que caem na tigela.
5. **Passo 4**: bebida (pouch drink com gelo, refri asiático ou nenhuma) e sorvete asiático, que aparecem ao lado da tigela.
6. **Revelação**: zoom-out da tigela para a fachada ilustrada da konbini; combo por escrito, botão de mandar no WhatsApp (o app pede o contato) e Lista VIP.

Abaixo da experiência: o que vai ter na loja, a Lista VIP (lime) e o rodapé com o Instagram. Os dois formulários da Lista VIP compartilham o estado: entrou em um, os dois mostram a confirmação.

Interação confirmada com a Code.Base em 30/12/2026: cabeçalho no topo que rola junto com a página (sem fixar, sem auto-hide), sem modais. Tudo respeita `prefers-reduced-motion` (as animações vão direto ao estado final).

## Rodar localmente

Requer Node 20 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
npm start        # serve o out/
```

## Publicar no GitHub Pages

Mesmo esquema do workflow `.github/workflows/deploy.yml`: crie o repositório, envie o código para a `main`, e em **Settings → Pages** escolha **GitHub Actions** como fonte. O workflow preenche `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL` sozinho.

A página sai com `noindex` (fora do Google) enquanto for protótipo com a marca de outra empresa.

## Antes de virar o site da Aigoo

- **Logo**: recriado em texto (Fredoka + Jua). Trocar pelo vetor oficial.
- **Cardápio**: picâncias, toppings e bebidas são ilustrativos (`src/content.ts`). Entram os itens reais, e dá para trocar os desenhos dos pacotes por fotos dos produtos.
- **Lista VIP**: hoje não envia nada. Ligar o `onSubmit` de `src/components/Vip.tsx` a um destino (planilha, banco ou WhatsApp da loja) e incluir política de privacidade (LGPD).
- **Dados da loja**: endereço, data de inauguração, horário e WhatsApp ainda não foram divulgados. Nada disso foi inventado.
- **Compartilhamento**: criar a imagem de Open Graph (prévia no WhatsApp) e trocar o link da mensagem do combo pelo endereço do site.
- **Rodapé e `noindex`**: tirar "Protótipo de apresentação" e liberar a indexação em `src/app/layout.tsx`.

## Créditos

- Identidade visual: posts do Instagram da Aigoo! Asian (27 e 29/12/2026). As ilustrações deste protótipo são desenhos novos em SVG na mesma linguagem; nenhuma imagem dos posts foi copiada.
- Fontes: [Fredoka](https://fonts.google.com/specimen/Fredoka) e [Nunito](https://fonts.google.com/specimen/Nunito) via `next/font`; subconjunto da [Jua](https://fonts.google.com/specimen/Jua) só com "아이구!" em `src/app/fonts/` (todas SIL OFL; licença da Jua em `src/app/fonts/Jua-OFL.txt`).
- Ícone do WhatsApp: [Tabler Icons](https://tabler.io/icons) (MIT).
