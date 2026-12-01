# Blog Marcelo Pinheiro — www.pormarcelopinheiro.com.br

Blog de autoridade em estratégia, gestão e liderança para empresários.
Gratuito, de acesso livre, publicado automaticamente pelo GitHub Pages.

No ar em: https://www.pormarcelopinheiro.com.br

## Como publicar um novo artigo (5 minutos, direto no navegador)

1. No GitHub, abra a pasta `src/content/artigos`.
2. Clique em **Add file → Create new file**.
3. Dê um nome ao arquivo, sem espaços nem acentos, terminando em `.md`.
   Ex.: `cultura-de-dono.md` (esse nome vira o endereço do artigo).
4. Copie o modelo de `docs/modelos/artigo.md` (ou `radar-da-semana.md`), cole e escreva.
5. Clique em **Commit changes**. Em cerca de 2 minutos o artigo está no ar.

**Agendar:** coloque uma data futura em `data:`. O site republica todo dia às 6h e o artigo aparece na data marcada.
**Rascunho:** use `rascunho: true` para salvar sem publicar.

### Formatação rápida (Markdown)

| Você escreve | Aparece como |
|---|---|
| `## Subtítulo` | Subtítulo |
| `**negrito**` | **negrito** |
| `*itálico*` | *itálico* |
| `- item` | lista com marcadores |
| `> frase` | citação em destaque |
| `[texto](https://link)` | link |
| `![](/imagens/foto.jpg)` | imagem (envie a foto para `public/imagens`) |

## Onde editar cada parte

| O quê | Arquivo |
|---|---|
| Links (newsletter, LinkedIn, YouTube, Instagram, e-mail, WhatsApp) e textos gerais | `src/config.ts` |
| Sua foto | envie para `public/marcelo.jpg` e preencha `foto: 'marcelo.jpg'` em `src/config.ts` |
| Livros recomendados | `src/data/leituras.yaml` |
| Sua ID de associado da Amazon (comissão) | `AMAZON_TAG` em `src/config.ts` |
| Podcasts recomendados | `src/data/podcasts.yaml` |
| Vídeos do YouTube em destaque | `src/data/videos.yaml` |
| Edições da newsletter do LinkedIn | `src/data/newsletter.yaml` |
| Página Sobre (semente do site institucional) | `src/pages/sobre.astro` |

## Domínio próprio (www.pormarcelopinheiro.com.br) — já configurado em 01/12/2026

O DNS fica no painel da UOL Host. Referência do que foi feito:

1. No GitHub: **Settings → Pages → Custom domain**, digite `www.pormarcelopinheiro.com.br` e salve.
2. No Registro.br (zona DNS do domínio), crie um registro **CNAME**: nome `www` apontando para `<seu-usuario>.github.io`.
3. Para o domínio sem "www" funcionar, crie registros **A** para `pormarcelopinheiro.com.br`
   apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
4. Volte em Settings → Pages e marque **Enforce HTTPS** quando ficar disponível.

## Para quem for mexer no código

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
```

Feito com [Astro](https://astro.build). O site institucional (trajetória, portfólio, resultados)
será construído neste mesmo projeto, em novas páginas dentro de `src/pages/`.
