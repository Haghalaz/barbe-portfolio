# Bárbara · Design Portfolio

Portfólio da Bárbara Demarchi, designer criativa: identidade visual, social media, publicidade, ilustração, editorial, audiovisual e UI/UX.

Estética **retrô editorial**, com paleta quente (coral, rosa, amarelo, creme e marrom), tipografia display arredondada e microinterações.

> _Less rush. More wonder._

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [TanStack Router](https://tanstack.com/router): rotas por arquivo em `src/routes`
- [Tailwind CSS v4](https://tailwindcss.com): tokens de design em `src/styles.css`
- [Motion](https://motion.dev) (`motion/react`): animações
- [Lucide](https://lucide.dev): ícones
- [Biome](https://biomejs.dev): lint e formatação

## Rodando o projeto

O projeto usa **pnpm**.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Script | O que faz |
| --- | --- |
| `pnpm dev` | Servidor de desenvolvimento na porta 3000 |
| `pnpm build` | Build de produção (`dist/`) + checagem de tipos |
| `pnpm preview` | Serve o build localmente |
| `pnpm check` | Lint + formatação (Biome) |
| `pnpm lint` / `pnpm format` | Só lint / só formatação |

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, projetos em destaque e áreas de atuação |
| `/projetos` | Galeria com filtros por categoria (`?categoria=branding`) |
| `/projetos/$slug` | Case do projeto: ficha, textos, galeria com lightbox e vídeos |
| `/sobre` | Perfil, experiência, habilidades e o Doc 🐶 |
| `/contato` | Canais de contato e serviços |

## Estrutura

```
src/
├── config/
│   ├── site.ts          # nome, navegação, redes sociais, localidades
│   └── motion.ts        # durações, easings e variantes de animação
├── data/
│   ├── projects.ts      # todos os projetos (fonte única)
│   └── profile.ts       # bio, experiência, habilidades, áreas, Doc
├── components/
│   ├── layout/          # sidebar, menu mobile, página, 404
│   ├── projects/        # card, grade, filtros, hero, galeria, lightbox...
│   ├── home/ about/ contact/
│   └── ui/              # botão, tag, reveal, decorações
├── hooks/
├── lib/                 # utilitários (cn, galeria)
├── routes/              # rotas do TanStack Router
└── styles.css           # tokens de design (cores, fontes, espaçamentos)

public/
└── projects/<slug>/     # imagens de cada projeto (WebP)
```

## Editando o conteúdo

### Dados pessoais e contato

- **Redes, e-mail e telefone:** `src/config/site.ts`. E-mail e telefone só aparecem no site quando o `href` estiver preenchido (ex.: `mailto:...`, `tel:+55...`).
- **Bio, experiência e habilidades:** `src/data/profile.ts`.

### Adicionando um projeto

1. **Imagens:** crie `public/projects/<slug>/` com:
   - `cover.webp`: capa, com 808px de largura;
   - `01.webp`, `02.webp`…: imagens da galeria, com até 1400px de largura;
   - `01-sm.webp`, `02-sm.webp`…: miniaturas de cada imagem, com 640px de largura.

   Use WebP com qualidade entre 70 e 80.

2. **Dados:** adicione um item em `projectData` em `src/data/projects.ts`:

```ts
{
  slug: "meu-projeto",
  title: "Nome do projeto · subtítulo", // o trecho após " · " vira a 2ª linha
  client: "Cliente",
  year: 2025,
  categories: ["Branding", "Social Media"],
  summary: "Uma frase sobre o projeto.",
  role: ["Identidade visual", "Direção de arte"], // "Meu papel"
  overview: {               // todos opcionais
    context: ["..."],
    goal: ["..."],
    challenge: ["..."],
    solution: ["..."],
  },
  credits: ["..."],         // opcional
  notes: ["..."],           // opcional ("Informações complementares")
  tags: ["..."],
  tools: ["Adobe Illustrator"],
  accent: "coral",          // cor de fundo enquanto carrega
  gallery: [
    group(
      "Identidade visual",  // etapa
      img("01", 1.5, { featured: true, caption: "Logotipo" }),
      img("02", 1.333),
    ),
    group("Aplicações", img("03", 1.777)),
  ],
  videos: [video("ID_DO_VIDEO")], // opcional (player do Behance/Adobe)
  behanceUrl: behance("123456/Nome-do-Projeto"),
  featured: true,           // aparece na Home
}
```

- `img(nome, proporção)`: a proporção é **largura ÷ altura** da imagem original. A grade usa esse valor para nunca cortar a imagem.
- `featured: true` na imagem: ela fica em destaque no topo da página do projeto.
- Filtros sem nenhum projeto (ex.: Packaging) ficam escondidos e aparecem sozinhos quando um projeto entrar na categoria.

## Design

- **Cores:** coral `#ED4B42`, rosa `#E77EB1`, amarelo `#FFD875`, creme `#F7F0E3` e marrom `#382619`. Use pelas classes do Tailwind (`bg-coral`, `text-cocoa`…), nunca com hexadecimal solto.
- **Tipografia:** Lilita One (títulos, `font-display`) e DM Sans (texto).
- **Animações:** durações entre 200 e 700ms, definidas em `src/config/motion.ts`. Todas respeitam `prefers-reduced-motion`.
- A referência completa de identidade visual está em `design.md`.

## Deploy

É um site estático: `pnpm build` gera a pasta `dist/`, que pode ser publicada em Vercel, Netlify ou similar. Como as rotas são client-side, configure o servidor para redirecionar todas as rotas para `index.html` (fallback de SPA).
