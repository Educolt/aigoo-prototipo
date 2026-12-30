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

0. **Loading** (só na 1ª visita da sessão): tela roxa com o selo e a barra "carregando..." enchendo de 0 a 100% enquanto a página carrega (1 a 2,5 s); em 100% some com um fade. Quem recarrega, volta na mesma sessão, está sem JavaScript ou com movimento reduzido entra direto. Se algo falhar, uma trava em CSS esconde a tela depois de 4 s.
1. **Entrada**: selo oficial da marca, "Algo incrível está chegando..." e a barra "85% carregando..." do post de 27/12, que enche uma vez quando a página aparece. Botão "Montar meu lámen" e o link "Só quero ver a loja".
2. **Passo 1**: escolher um pacote na prateleira (Suave, Médio, Picante, Ultra picante). O bloco de lámen cai na tigela com o sachê na cor do pacote.
3. **Passo 2**: "Colocar água quente". A estação de água aparece, a água cai, o caldo sobe na cor da picância e sai vapor.
4. **Passo 3**: toppings (ovo, queijo, cebolinha, kimchi, milho, alga), que caem na tigela.
5. **Passo 4**: bebida (pouch drink com gelo, refri asiático ou nenhuma) e sorvete asiático, que aparecem ao lado da tigela.
6. **Revelação**: zoom-out da tigela para a fachada ilustrada da konbini, com o display em tamanho real do idol na calçada ao lado da porta e o balão "Te espero na entrada! 📸"; combo por escrito, botão de mandar no WhatsApp (o app pede o contato) e Lista VIP.

Abaixo da experiência: o que vai ter na loja, o bloco "Spot pra foto" (o idol grande + "Tire sua foto com o display em tamanho real na entrada e marque @aigooasian"), a Lista VIP (limão) e o rodapé com o Instagram.

O idol é um personagem genérico no estilo kawaii dos adesivos (rostinho de pontinhos, camiseta roxa com o selinho, copo de lámen e coração de dedo), desenhado em `src/components/art.tsx` (`IdolGroup`). Não tem traço, tatuagem nem roupa de nenhuma pessoa real.

**Lista VIP = grupo do WhatsApp** (pedido da Paula, 30/12/2026): o botão "Entrar no grupo VIP" abre o link de convite do grupo da Aigoo. Não tem formulário nem servidor. Enquanto `vipGroupUrl` (em `src/lib/site.ts`) estiver vazio, o botão mostra um aviso de protótipo na própria página.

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

- **Logo**: o selo oficial em `public/brand/aigoo-selo.webp` (e na prévia `public/og.jpg`) veio da versão do WhatsApp, comprimida. Trocar pelo arquivo do e-mail. O logo pequeno do cabeçalho, do rodapé e do letreiro segue recriado em texto (Fredoka + Jua).
- **Cardápio**: picâncias, toppings e bebidas são ilustrativos (`src/content.ts`). Entram os itens reais, e dá para trocar os desenhos dos pacotes por fotos dos produtos.
- **Grupo VIP**: colar o link de convite em `vipGroupUrl`. Num grupo, os participantes veem o número uns dos outros e o limite é de 1.024 pessoas; vale a Aigoo deixar só administradores mandando mensagem.
- **Display na entrada**: o site mostra um idol genérico de propósito. A foto do display com o artista não é usada, porque passaria a ideia de endosso e esbarra em direito de imagem.
- **Dados da loja**: endereço, data de inauguração, horário e WhatsApp ainda não foram divulgados. Nada disso foi inventado.
- **Compartilhamento**: trocar o link da mensagem do combo pelo endereço do site quando ele tiver domínio próprio.
- **Rodapé e `noindex`**: tirar "Protótipo de apresentação" e liberar a indexação em `src/app/layout.tsx`.

## Créditos

- Identidade visual: posts do Instagram da Aigoo! Asian (27 e 29/12/2026). As ilustrações deste protótipo são desenhos novos em SVG na mesma linguagem; nenhuma imagem dos posts foi copiada.
- Fontes: [Fredoka](https://fonts.google.com/specimen/Fredoka) e [Nunito](https://fonts.google.com/specimen/Nunito) via `next/font`; subconjunto da [Jua](https://fonts.google.com/specimen/Jua) só com "아이구!" em `src/app/fonts/` (todas SIL OFL; licença da Jua em `src/app/fonts/Jua-OFL.txt`).
- Ícone do WhatsApp: [Tabler Icons](https://tabler.io/icons) (MIT).
