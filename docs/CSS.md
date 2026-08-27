# Design System e CSS3 Moderno

Este documento detalha o sistema de design tokens, arquitetura de folhas de estilo e técnicas modernas de CSS3 utilizadas na aplicação.

---

## 1. Arquitetura Modular de Estilos

A pasta `css/` foi dividida logicamente para evitar arquivos gigantes e garantir fácil manutenção:

* `reset.css`: Normalização de box-sizing, margens e elementos de formulário.
* `variables.css`: Design tokens centralizados (cores SaaS dark mode, sombras, raios de borda e tipografia).
* `global.css`: Estilização básica do `body`, plano de fundo com gradientes radiais suaves e classes utilitárias.
* `layout.css`: Grid principal de 3 colunas, cabeçalho fixo com `backdrop-filter: blur()`, hero e rodapé.
* `components.css`: Estilos de botões, HUD versus, tabuleiro 3x3, placar, histórico, telemetria e modais.
* `animations.css`: Keyframes de pop de símbolo, pulse de pensamento da IA e glow de vitória.
* `responsive.css`: Media queries para suporte de 320px até telas ultrawide (1920px+).

---

## 2. Paleta de Cores e Tokens Primários

| Token | Valor Hex | Aplicação |
|---|---|---|
| `--bg-main` | `#080B12` | Fundo principal da página |
| `--bg-secondary` | `#10141F` | Fundo das células e modais |
| `--bg-card` | `#151A28` | Fundo dos cards e painéis laterais |
| `--text-main` | `#F7F8FC` | Texto de alta ênfase |
| `--text-muted` | `#979FB3` | Legendas e descrições secundárias |
| `--color-ai` | `#7C5CFC` | Destaque e identidade visual da IA |
| `--color-player` | `#22D3A7` | Destaque e identidade visual do Jogador Humano |
| `--color-accent` | `#5B8CFF` | Botões primários e detalhes de foco |

---

## 3. Microinterações e Acessibilidade de Movimento

* **Entrada Elástica dos Símbolos:** Utiliza a curva de Bézier `cubic-bezier(0.34, 1.56, 0.64, 1)` para criar um efeito tátil e suave ao posicionar X ou O.
* **`prefers-reduced-motion`:** Usuários com sensibilidade a animações têm todas as transições e loops de glow reduzidos a durações imperceptíveis instantaneamente via media query.
