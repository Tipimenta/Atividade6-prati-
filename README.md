# Tela de Produtos — 4 Abordagens de Estilização (React)

> Repositório de demonstração que implementa a mesma tela de e‑commerce usando quatro técnicas de estilização em React: **CSS Global**, **CSS Modules**, **Tailwind CSS** e **styled‑components**. Útil para comparar DX, performance, manutenção e experiência do desenvolvedor.

---

## 🚀 Visão geral

A aplicação apresenta uma vitrine de produtos com grid responsivo, cards detalhados, navbar fixa com controle de tema (claro/escuro) e um badge de carrinho. Cada abordagem oferece a mesma UI/UX e comportamento — somente a forma de aplicar estilos muda.

### Abordagens incluídas

1. **01-css-global** — Folha global com variáveis CSS e convenção BEM
2. **02-css-modules** — Arquivos `.module.css` com escopo por componente
3. **03-tailwind** — Utility‑first com classes diretamente no JSX
4. **04-styled-components** — CSS‑in‑JS com estilos encapsulados e dinâmicos

---

## ✅ Funcionalidades principais

- Navbar fixa com logo, toggle de tema (light/dark) e badge de carrinho
- Grid responsivo de produtos:
  - ≤ 480px → 1 coluna
  - 481–768px → 2 colunas
  - 769–1024px → 3 colunas
  - ≥ 1025px → 4 colunas
- Card de produto com:
  - Imagem 1:1 (lazy loading + placeholder)
  - Título com truncamento em 2 linhas (ellipsis)
  - Avaliação com estrelas e nota
  - Tag dinâmica (`Novo` / `Promo`)
  - Botão "Adicionar" com variantes: `solid`, `outline`, `ghost`
- Estados de interação: hover (elevação/sombra), focus (anel de foco), disabled
- Skeleton loading para prevenir layout shift durante carregamento simulado
- Dark Mode com persistência em `localStorage`
- Acessibilidade: navegação por teclado, `aria-*`, contraste mínimo recomendado (>= 4.5:1)
- Animações performáticas: `transform` e `opacity`, duração 150–250ms

---

## 🧩 Tecnologias

- React 18
- Vite
- CSS (Global / Modules)
- Tailwind CSS
- styled‑components
- Ferramentas de build: npm / pnpm

---

## 📁 Estrutura do repositório

```
/ (raiz)
├─ 01-css-global/
├─ 02-css-modules/
├─ 03-tailwind/
├─ 04-styled-components/
└─ README.md  (este arquivo)
```

Cada pasta contém uma aplicação independente (create‑vite) com as implementações necessárias para rodar localmente.

---

## 🛠️ Como executar (ex.: versão CSS Global)

1. Clone o repositório:

```bash
git clone git@github.com:Tipimenta/Atividade6-prati-.git
cd Atividade6-prati-
```

2. Entre na pasta da variante que deseja testar, instale e rode:

```bash
cd 01-css-global
npm install
npm run dev
```

3. Abra no navegador em `http://localhost:5173`.

Repita para `02-css-modules`, `03-tailwind` e `04-styled-components` conforme desejar.

---

## 🎛️ Comportamento do tema (Dark Mode)

- O toggle de tema atualiza um `data-theme` no elemento raiz (ou altera classes), e o valor selecionado é salvo em `localStorage` para persistência entre sessões.
- Todas as cores, sombras e bordas respondem ao tema.

---

## ♿ Acessibilidade

- Elementos interativos (`button`, `a`, `input`) têm foco visível e ordem tab adequada.
- Contraste de cores verificado para atingir no mínimo WCAG AA (4.5:1) nos estados principais.
- Imagens têm `alt` descritivo; controles com `aria-label` e `aria-pressed` quando necessário.

---

## 🚧 Boas práticas e notas de comparação (DX)

- **CSS Global**: simples de começar, mas escala pior em projetos grandes — risco de vazamento de escopo.
- **CSS Modules**: ótimo isolamento com baixo custo mental; manutenção facilitada.
- **Tailwind**: rapidez no desenvolvimento; classes longas no JSX e curva para purgar estilos corretamente.
- **styled-components**: forte encapsulamento e estilos dinâmicos; bundle size pode aumentar se usado em excesso.
