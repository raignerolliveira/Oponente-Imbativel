# Estrutura Semântica e Acessibilidade em HTML5

Este documento detalha as diretrizes de **HTML5 Semântico**, **WAI-ARIA** e **Acessibilidade Web (WCAG 2.1)** implementadas na aplicação.

---

## 1. Estrutura Semântica de Alto Nível

A árvore do documento foi projetada com divisões semânticas precisas para permitir navegação por leitores de tela e tecnologias assistivas:

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head> ... </head>
  <body>
    <div id="live-announcer" class="sr-only" aria-live="polite"></div>
    
    <div class="app-wrapper">
      <header class="app-header"> ... </header>
      
      <section class="hero-section" aria-labelledby="hero-title"> ... </section>
      
      <main class="main-content">
        <aside class="sidebar-column" aria-label="Painel de Configurações"> ... </aside>
        
        <section class="center-column" aria-label="Área do Tabuleiro de Jogo">
          <div class="board-grid" role="grid" aria-label="Tabuleiro do Jogo da Velha">
            <!-- 9 Células acessíveis com role="gridcell" -->
          </div>
        </section>
        
        <aside class="sidebar-column" aria-label="Telemetria Educacional da IA"> ... </aside>
      </main>
      
      <footer class="app-footer"> ... </footer>
    </div>

    <!-- Modais acessíveis -->
    <div id="modal-how-it-works" role="dialog" aria-modal="true" aria-labelledby="modal-title"> ... </div>
  </body>
</html>
```

---

## 2. Recursos de Acessibilidade (A11y)

1. **`aria-live="polite"`:** O elemento `#live-announcer` transmite mudanças de turno e desfecho da partida em tempo real para usuários com deficiência visual sem interromper a fala do leitor.
2. **Navegação por Teclado:** Todas as 9 células do tabuleiro são botões nativos (`<button class="board-cell">`), recebendo foco sequencial com `Tab` e acionamento por `Enter` / `Espaço`, além do mapeamento direto pelas teclas `1` a `9`.
3. **Foco Visível (`:focus-visible`):** Contornos de alto contraste garantem orientação visual clara durante a navegação pelo teclado.
4. **Contraste de Cores:** Todos os textos possuem proporção de contraste superior a 4.5:1 em relação ao fundo escuro (#080B12).
