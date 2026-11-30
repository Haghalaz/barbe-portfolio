# Design System Bárbara Portfolio

## 1. Visão geral

Portfólio pessoal de uma profissional criativa com atuação em design gráfico, ilustração, edição audiovisual e prototipagem web.

A identidade visual combina referências retrô, estética editorial e elementos gráficos lúdicos.

### Conceito visual

- Retro contemporâneo.
- Editorial e experimental.
- Tipografia expressiva.
- Cores quentes e contrastantes.
- Elementos ilustrados à mão.
- Composição assimétrica.
- Minimalismo na organização do conteúdo.

**Palavras-chave:** personalidade, criatividade, autenticidade, experimentação e acessibilidade.

---

## 2. Paleta de cores

A identidade utiliza uma combinação de vermelho, rosa, amarelo, creme e marrom escuro.

| Token   | Cor       | Aplicação                      |
| ------- | --------- | ------------------------------ |
| Primary | `#ED4B42` | Sidebar e elementos principais |
| Pink    | `#E77EB1` | Gradiente da sidebar           |
| Yellow  | `#FFD875` | Fundo principal                |
| Cream   | `#F7F0E3` | Fundo de encerramento          |
| Brown   | `#382619` | Textos e títulos               |
| White   | `#FFFFFF` | Navegação e botões             |
| Black   | `#080808` | Barra de localização           |

### Gradientes

Sidebar:

`linear-gradient(135deg, #E77EB1 0%, #ED4B42 75%)`

Utilizar gradientes suaves, preservando o aspecto orgânico da identidade.

### Regras de utilização

- O amarelo é o principal fundo das páginas internas.
- O vermelho e rosa identificam a área lateral.
- O marrom é a cor padrão dos textos.
- O creme cria contraste visual em seções de encerramento.
- Evitar introduzir cores frias que descaracterizem a identidade.

---

## 3. Tipografia

A tipografia é um dos elementos mais importantes da identidade.

### Display / Headlines

Características:

- Extra bold.
- Letras arredondadas.
- Aparência divertida e robusta.
- Personalidade retrô.
- Espaçamento compacto.

Sugestões de fontes:

- Coiny
- Lilita One
- Bowlby One SC

Utilização:

- Títulos de página.
- Nome do portfólio.
- Frases de impacto.
- Títulos de seção.

### Body / Textos

Características:

- Sans-serif.
- Boa legibilidade.
- Aparência neutra e contemporânea.

Sugestões:

- DM Sans
- Inter
- Nunito Sans

Utilização:

- Descrições.
- Experiências profissionais.
- Informações de contato.
- Navegação.

### Hierarquia tipográfica

| Elemento      | Tamanho desktop |
| ------------- | --------------: |
| Hero headline |         64–76px |
| Page title    |         42–52px |
| Section title |         32–40px |
| Subheading    |         20–24px |
| Body          |         14–16px |
| Caption       |         12–14px |

---

## 4. Layout e estrutura

### Desktop

Layout dividido em duas áreas principais:

**Sidebar — 25% da largura**

- Ocupa 100% da altura da viewport.
- Posição fixa ou sticky.
- Gradiente rosa e vermelho.
- Identidade visual centralizada.
- Navegação no topo.
- Barra de localização na parte inferior.

**Main content — 75% da largura**

- Fundo amarelo.
- Conteúdo centralizado.
- Largura máxima sugerida de 850px.
- Espaçamento generoso entre seções.
- Scroll independente do conteúdo principal, se necessário.

### Sidebar

Elementos:

1. Navegação superior em formato de cápsula branca.
2. Ícone Home.
3. Ícone Profile.
4. Título "Design Portfolio".
5. Ilustração retrô de computador.
6. Frase institucional.
7. Barra inferior preta com localidades.

A sidebar deve preservar sua identidade durante a navegação.

### Main content

- Padding horizontal generoso.
- Conteúdo alinhado ao centro ou à esquerda conforme a seção.
- Seções com separação visual clara.
- Evitar excesso de cards e containers.
- Priorizar conteúdo editorial.

---

## 5. Componentes

### Navigation Pill

Navegação flutuante no topo da sidebar.

Características:

- Fundo branco.
- Border radius de 18–22px.
- Ícones minimalistas.
- Espaçamento equilibrado.
- Estado ativo em preto.
- Estado inativo em cinza.

### Profile Image

- Imagem quadrada.
- Proporção 1:1.
- Border radius entre 30px e 36px.
- Object-fit: cover.
- Posicionamento centralizado.

### Social Buttons

Botões para Instagram e LinkedIn.

Características:

- Fundo branco.
- Texto marrom.
- Ícone acompanhado de label.
- Border radius entre 10px e 14px.
- Hover com leve elevação e mudança de tonalidade.

### Experience Section

Apresentação profissional em formato editorial.

Cada experiência deve conter:

- Cargo em destaque.
- Empresa e período.
- Descrição das atividades.
- Espaçamento entre experiências.

Evitar transformar a seção em uma grade de cards.

### Footer

Seção de encerramento com:

- Fundo creme.
- Transição orgânica entre amarelo e creme.
- Texto de agradecimento.
- Headline de impacto.
- Navegação interna.
- Links sociais.

A transição deve utilizar uma forma SVG orgânica, evitando uma divisão reta entre as cores.

---

## 6. Elementos gráficos

A identidade utiliza elementos que remetem à estética analógica e à cultura digital dos anos 90.

Elementos recomendados:

- Ilustrações de computadores antigos.
- Texturas de impressão.
- Linhas desenhadas à mão.
- Formas orgânicas.
- Gradientes.
- Pequenos detalhes decorativos.

Os elementos gráficos devem complementar o conteúdo, sem competir com a leitura.

---

## 7. Interações e animações

### Navigation

- Transição suave entre páginas.
- Destaque visual do item ativo.
- Hover com alteração de cor.

### Buttons

- Scale sutil no hover.
- Transição entre 150ms e 250ms.
- Feedback visual no clique.

### Images

- Zoom discreto no hover, quando aplicável.
- Transições suaves.
- Preservar proporções e qualidade.

### Scroll

- Rolagem suave para âncoras.
- Elementos podem aparecer progressivamente.
- Evitar animações exageradas.

---

## 8. Responsividade

### Desktop — acima de 1200px

- Sidebar fixa ocupando aproximadamente 25% da tela.
- Main content ocupando 75%.
- Layout editorial original.

### Tablet — 768px a 1199px

- Sidebar reduzida ou transformada em navegação horizontal.
- Conteúdo com padding menor.
- Imagens proporcionais.
- Títulos adaptáveis.

### Mobile — abaixo de 768px

- Sidebar deixa de ocupar a lateral.
- Navegação passa para o topo.
- Identidade visual permanece presente.
- Conteúdo ocupa 100% da largura.
- Imagem de perfil centralizada.
- Títulos com tamanhos adaptáveis.
- Barra de localização pode ser horizontal e rolável.
- Footer reorganizado verticalmente.

---

## 9. Acessibilidade

- Contraste adequado entre texto e fundo.
- Navegação acessível por teclado.
- Estados de foco visíveis.
- Textos alternativos nas imagens.
- Links com identificação clara.
- Respeitar `prefers-reduced-motion`.
- Não utilizar somente cores para representar estados.

---

## 10. Diretrizes de implementação

### Princípios

1. Preservar a identidade visual original.
2. Evitar aparência de template genérico.
3. Priorizar tipografia e composição editorial.
4. Manter consistência entre todas as páginas.
5. Não exagerar em sombras e bordas.
6. Utilizar ilustrações como parte da identidade.
7. Preservar a simplicidade dos componentes.

### Tecnologias sugeridas

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide Icons
- SVG para formas decorativas.

### Diretriz final

O resultado deve parecer um portfólio autoral de uma designer criativa, e não um dashboard ou landing page corporativa.

A interface deve transmitir personalidade antes mesmo de o visitante começar a ler o conteúdo.

**Less rush. More wonder.**
