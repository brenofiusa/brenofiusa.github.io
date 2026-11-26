---
name: Breno Fiusa Lopes — Portfólio
description: "Portfólio de IA, automação e software com identidade preta e verde neon."
colors:
  primary: "#83f34a"
  paper: "#080b09"
  surface: "#0e1410"
  ink: "#f0f5ef"
  muted: "#b1bfb3"
  line: "#29372b"
  primary-hover: "#a2ff70"
  primary-ink: "#101b09"
  ghost: "#0c120d"
  ghost-border: "#52634c"
  ghost-hover: "#17251a"
  ghost-hover-border: "#85b56a"
typography:
  display:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2.7rem,4.8vw,4.7rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "clamp(2.1rem,3.3vw,3.5rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.035em"
  title:
    fontFamily: "Space Grotesk, Manrope, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-.035em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    lineHeight: 1.75
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
    fontWeight: 750
rounded:
  tag: "5px"
  control: "6px"
  button: "7px"
  tooltip: "8px"
  emblem: "14px"
  panel: "12px"
  card: "14px"
spacing:
  tag-gap: "8px"
  action-gap: "12px"
  mobile-gutter: "22px"
  tablet-gutter: "35px"
  desktop-gutter: "48px"
  section-mobile: "60px"
  section-tablet: "75px"
  section-desktop: "100px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 19px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.primary-ink}"
  button-ghost:
    backgroundColor: "{colors.ghost}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 19px"
  button-ghost-hover:
    backgroundColor: "{colors.ghost-hover}"
    textColor: "{colors.ink}"
  project-visual:
    backgroundColor: "#142316"
    rounded: "{rounded.card}"
    padding: "25px"
  tag:
    textColor: "#c5d7be"
    rounded: "{rounded.tag}"
    padding: "4px 9px"
  emblem:
    backgroundColor: "#0b120ee8"
    textColor: "#f0f5ef"
    rounded: "{rounded.emblem}"
    padding: "0px"
    width: "64px"
    height: "64px"
---

# Design System: Breno Fiusa Lopes — Portfólio

## Overview

**Creative North Star: "Preto e verde neon"**

Preto e verde neon organizam uma presença técnica e direta: fundo escuro, texto claro, títulos compactos e acento luminoso nas ações. A ilustração aprovada de Breno é a assinatura humana; sua imagem original é preservada, com derivados WebP e atenuação das bordas por CSS.

A interface mantém o acesso aos três projetos acima dos efeitos. O movimento é uma camada opcional, com pausa visível, suspensão fora de tela e em aba oculta, e preferência por movimento reduzido. A vitrine 3D é uma exploração complementar, carregada somente ao abrir seu painel.

**Key Characteristics:**
- Preto predominante, verde neon funcional e texto branco suavizado.
- Space Grotesk nos títulos; Manrope no texto e nas ações.
- Retrato aprovado reconhecível, sem alteração do rosto.
- Conteúdo e links acessíveis com os efeitos pausados.

## Colors

### Primary

**Verde neon** marca ações principais, ênfase dos títulos, foco de teclado, ponto de disponibilidade e progresso de leitura. O hover da ação principal usa a variante mais clara definida no frontmatter. Os aliases legados `mint` e `navy` no CSS resolvem, respectivamente, ao verde principal e ao fundo atual; não representam outra paleta.

### Neutral

**Preto orgânico** é o fundo predominante; **superfície escura** separa Sobre, Tecnologias e Experiência. **Branco suave** sustenta títulos e ações; **cinza vegetal** sustenta parágrafos; **linha vegetal** separa seções e controles. As cores dos próprios projetos e das imagens permanecem locais: os objetos da vitrine 3D conservam acentos verde, azul e pêssego para distinguir os três projetos.

## Typography

**Display Font:** Space Grotesk, com Manrope e sans-serif de fallback.  
**Body Font:** Manrope, com sans-serif de fallback.

As duas famílias são auto-hospedadas em WOFF2. Títulos usam peso forte, entrelinha compacta e espaçamento negativo; a leitura longa usa Manrope com entrelinha aberta e parágrafos limitados a 72ch. Não há escala geométrica declarada: os tamanhos são explícitos e fluidos conforme o papel.

### Hierarchy

- **Display:** título principal; escala normativa no frontmatter. No hero, passa a 3.4rem até 1100px e 2.7rem até 800px; até 640px usa clamp(2.5rem,9.5vw,3.5rem); até 359px usa 2.45rem.
- **Headline:** títulos das seções; escala normativa no frontmatter. Contato usa 2.5rem no celular.
- **Title:** título genérico; projetos usam 2.1rem, 1.75rem até 800px e 1.9rem até 640px.
- **Body:** texto corrido, 15px até 640px. O parágrafo de abertura do hero usa 14px até 800px.
- **Label:** ações de 14px, sem caixa alta obrigatória; navegação efetiva de 14px. Emblemas usam imagens das marcas nas cores originais; tooltips apresentam os nomes e descrições em Manrope.

**The Readable First Rule.** O conteúdo aparece por padrão e as ações continuam disponíveis quando os efeitos estão pausados.

## Layout

Contêiner central com largura máxima de 1312px e gutters responsivos definidos no frontmatter. O hero desktop tem duas colunas (1.04fr / 1fr), texto à esquerda e ilustração à direita, com sobreposição da margem da arte e altura mínima de 690px na seção. Até 640px, vira uma coluna: texto e ações precedem a arte. A imagem usa proporção nativa 1536×1024 e variantes WebP de 640, 960 e 1536px.

As seções usam o ritmo vertical do frontmatter. Cabeçalhos editoriais e blocos Sobre/Formação usam duas colunas; projetos são linhas amplas com imagem e explicação, alternando a segunda imagem no desktop. Até 640px, projetos e demais blocos ficam empilhados e retomam a ordem de leitura. A lista de ferramentas cai de quatro para duas colunas até 800px. Os estudos de caso usam conteúdo mais aside de 285px; até 800px, ficam em uma coluna.

Breakpoints do tema: 1600px, 1100px, 800px, 640px e 359px. A folha base da vitrine também contém 1500px e a faixa 641–1050px. O CSS do tema é carregado depois de showcase.css; regras mais específicas da vitrine ainda participam da cascata, especialmente os botões do hero. Impressão usa branco e preto, oculta efeitos e mantém o conteúdo.

## Elevation & Depth

A profundidade combina superfícies próximas do preto, divisórias finas, um brilho radial discreto e a ilustração em perspectiva. Emblemas têm sombra escura; capturas de projetos recebem sombra e inclinação leve no hover. A seção 3D opcional usa iluminação real, sem pós-processamento, sobre um palco com borda verde.

**The Approved Portrait Rule.** A ilustração aprovada permanece reconhecível; as bordas são integradas ao fundo por CSS, sem edição do personagem.

O retrato flutua 7px em 7s, com rotação de ±0.2°. A perspectiva CSS é de 1200px; o cursor fino dirige até ±2.5° no eixo Y e ±1.5° no eixo X. Os símbolos têm entrada única em queda de 950–1130ms, com atraso escalonado de 0–540ms; os alvos dos controles ficam imóveis. Depois da entrada, as marcas permanecem estáveis; o brilho do notebook pulsa em 5s. A disponibilidade pulsa em 3.5s. O texto temático troca em 3.3s, com transição de 330ms, sem aria-live.

A rede Canvas fica restrita ao hero, com 30 pontos, DPR máximo 1.5, baixa opacidade e nenhuma interação que obstrua o texto. Movimento reduzido, economia de dados ou até quatro núcleos iniciam os efeitos do hero pausados. O botão permite retomar. Fora de tela ou com aba oculta, animações e loops são suspensos. A vitrine 3D respeita movimento reduzido e suspensão por visibilidade; seu estado de pausa é independente do hero.

## Shapes

Cantos moderadamente arredondados, sem cápsulas globais: tags pequenas, controles compactos, botões, tooltips, emblemas e painéis usam os raios próprios definidos no frontmatter. Capturas ficam contidas por cartões de 14px. Bordas de 1px sustentam as superfícies; o foco padrão usa contorno verde de 2px com afastamento de 5px. Controles da vitrine mantêm contorno específico de 3px e afastamento de 4px.

## Components

### Buttons

A ação principal tem preenchimento neon e texto escuro; a secundária usa superfície escura e borda vegetal. Hover muda preenchimento e borda em 180ms, sem mover o alvo. Altura mínima genérica de 48px. A cascata da vitrine mantém os botões do hero com mínimo de 52px no desktop, 50px até 640px e mínimo de largura de 150px/142px; no celular, também aplica padding de 10px 15px e texto de .95rem. O foco segue o contorno global.

### Chips

Tags de tecnologia são informativas, sem seleção: borda vegetal, texto claro discreto, tamanho de 12px e espaçamento interno definido no frontmatter. Nos estudos, passam a 14px no desktop e voltam a 12px no celular.

### Cards / Containers

Projetos são linhas com divisória superior e respiro, não grades de cartões fechados. A mídia ocupa uma superfície arredondada com preenchimento interno; cores locais distinguem cada projeto. No hover, a captura inclina 2°/−3° e sobe 4px em 600ms. Até 640px, imagem precede texto. As caixas de estado dos estudos têm borda e fundo escuro.

### Navigation

Cabeçalho sticky, fundo quase opaco e linha inferior. Marca tipográfica `bf.` com ponto verde. Projetos, Sobre mim, Contato e troca PT/EN têm acesso direto; a navegação permanece horizontal no celular. Hover desenha sublinhado verde em 200ms. A linha inferior também mostra progresso de leitura. Há link de pular para conteúdo, exposto por foco.

### Portrait and emblems

A arte aprovada usa WebP e mask-image nas bordas do fundo, sem modificar o rosto. Python, TypeScript e o símbolo do aplicativo Codex são imagens de suas fontes oficiais, nas cores originais. Clawd aparece apenas na prévia local solicitada, como identificação do mascote do Claude Code, sem alegação nova de experiência ou parceria; o pacote de publicação omite o mascote até haver autorização de uso da Anthropic. Cada descrição abre por hover, foco ou toque e fecha com Escape ou perda de foco. O botão tem posição fixa; apenas sua camada visual interna cai. Interação pausa essa camada. Tamanhos: 64px no desktop, 56px até1100px, 48px até640px; Clawd 94×70, 84×60 e72×52px. Um controle de44px repete a entrada. A pausa existente congela as animações; aba oculta e hero fora de tela suspendem. Movimento reduzido mantém os símbolos estáticos e esconde a repetição espacial. Sem JavaScript, todos aparecem em sua posição final.

### Optional 3D showcase

O painel details começa fechado e importa showcase.js somente ao abrir. Três seletores HTML atualizam nome e link do estudo; o canvas aceita setas, Home, clique e arrasto horizontal. O controle de pausa e o reset ficam em details próprio. Sem WebGL, imagem e seleção HTML permanecem disponíveis. Nenhum campo de formulário existe nesta interface.

## Do's and Don'ts

### Do:
- **Do** manter o preto predominante e o verde neon nas ações, destaques e estados.
- **Do** preservar a ilustração original; otimizar derivados e suavizar somente suas bordas por CSS.
- **Do** manter projetos, currículo e contato utilizáveis com movimento pausado.
- **Do** usar descrições de tecnologias vinculadas ao trabalho documentado.
- **Do** manter os links dos estudos disponíveis independentemente da vitrine 3D.

### Don't:
- **Don't** restaurar a identidade azul e branca como tema global.
- **Don't** editar o rosto, separar olhos ou mãos ou substituir o avatar aprovado.
- **Don't** ocultar conteúdo por padrão para aguardar uma animação.
- **Don't** apresentar repositórios pendentes como publicados nem inventar experiência ou resultados.
- **Don't** adicionar logotipos de terceiros aos emblemas sem permissão verificada.
