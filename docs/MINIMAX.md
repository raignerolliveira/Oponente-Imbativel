# Teoria e Implementação do Algoritmo Minimax

Este documento oferece um guia técnico e didático detalhado sobre o funcionamento do **Algoritmo Minimax com Avaliação Ponderada por Profundidade** no Jogo da Velha.

---

## 1. O que é o Algoritmo Minimax?

O **Minimax** é um algoritmo determinístico de busca em profundidade (Depth-First Search - DFS) amplamente utilizado em **Teoria dos Jogos** e **Inteligência Artificial Simbólica** para jogos competitivos de soma zero para dois jogadores, com informação perfeita (onde ambos os participantes têm visão completa de todas as peças e regras do jogo).

Em um jogo de soma zero:
$$\text{Ganho do Jogador A} + \text{Perda do Jogador B} = 0$$

A IA simula mentalmente todas as respostas possíveis que o oponente poderá fazer e escolhe a jogada que **maximiza sua pontuação**, partindo do pressuposto de que o **oponente humano jogará de forma ótima para minimizar essa mesma pontuação**.

---

## 2. Conceitos Fundamentais: MAX e MIN

* **MAX (Turno da IA):** A IA tenta maximizar sua pontuação de utilidade ($\max$).
* **MIN (Turno do Humano):** A IA assume que o humano escolherá o caminho que causa o menor resultado possível para ela ($\min$).

```
                      [ NÓ RAIZ (MAX - IA) ]
                               │
             ┌─────────────────┼─────────────────┐
             ▼                 ▼                 ▼
       [ Jogada A ]       [ Jogada B ]      [ Jogada C ]
             │                 │                 │
       (MIN - Humano)    (MIN - Humano)    (MIN - Humano)
         /   |   \         /   |   \         /   |   \
        ▼    ▼    ▼       ▼    ▼    ▼       ▼    ▼    ▼
      [T1]  [T2] [T3]   [T4]  [T5] [T6]   [T7]  [T8] [T9]  <- Estados Terminais
```

---

## 3. Avaliação Ponderada por Profundidade

Uma implementação ingênua do Minimax costuma atribuir pontuações estáticas:
* Vitória da IA: `+10`
* Vitória do Humano: `-10`
* Empate: `0`

**O Problema da Pontuação Estática:**  
A IA não consegue distinguir entre vencer em 1 jogada ou vencer em 5 jogadas, podendo permitir jogadas desnecessárias ou adiar vitórias fáceis.

**A Solução com Profundidade ($depth$):**  
Incorporamos o número de passos recursivos ($depth$) no cálculo:

$$\text{Score}(\text{IA Vence}) = +10 - \text{depth}$$
$$\text{Score}(\text{Humano Vence}) = \text{depth} - 10$$
$$\text{Score}(\text{Empate}) = 0$$

### Benefícios Práticos:
1. **Vitórias Mais Rápidas:** Uma vitória com $\text{depth} = 1$ vale $+9$, enquanto uma vitória com $\text{depth} = 3$ vale $+7$. A IA sempre opta pela mais rápida.
2. **Defesa Mais Resistente:** Em posições desfavoráveis, a IA escolhe a linha que mais posterga a vitória do adversário.

---

## 4. Pseudocódigo Formal

```text
funcao minimax(tabuleiro, profundidade, isMaximizing):
    se tabuleiro possui vencedor:
        se vencedor == IA:
            retornar +(10 - profundidade)
        senao:
            retornar (profundidade - 10)

    se tabuleiro esta cheio:
        retornar 0

    se isMaximizing:
        melhorScore = -Infinito
        para cada movimento em movimentosDisponiveis(tabuleiro):
            tabuleiro[movimento] = simboloIA
            score = minimax(tabuleiro, profundidade + 1, FALSO)
            tabuleiro[movimento] = null // Backtracking
            melhorScore = max(melhorScore, score)
        retornar melhorScore

    senao (isMinimizing):
        melhorScore = +Infinito
        para cada movimento em movimentosDisponiveis(tabuleiro):
            tabuleiro[movimento] = simboloHumano
            score = minimax(tabuleiro, profundidade + 1, VERDADEIRO)
            tabuleiro[movimento] = null // Backtracking
            melhorScore = min(melhorScore, score)
        retornar melhorScore
```

---

## 5. Espaço de Estados e Complexidade

* **Espaço Bruto de Tabuleiros:** $3^9 = 19.683$ estados possíveis.
* **Estados Válidos Alcançáveis:** Aproximadamente $5.478$ estados de jogo.
* **Total de Partidas Possíveis:** $255.168$ caminhos de jogo.

Devido ao tamanho reduzido do espaço de estados no Jogo da Velha, o Minimax completo consegue explorar 100% da árvore de decisão em **menos de 5 milissegundos** no navegador, sem requerer poda Alpha-Beta para tempo real.

---

## 6. Otimização com Memoization (Tabela de Transposição)

Durante a recursão, diferentes ordens de jogadas podem resultar exatamente na mesma disposição de tabuleiro (transposição):

* Exemplo: (Humano joga 0, IA joga 4) produz o mesmo tabuleiro que (IA joga 4, Humano joga 0).

Utilizamos um `Map` chaveado por:
```javascript
const key = board.join('') + '_' + currentTurn;
```

Se o estado já tiver sido calculado anteriormente, a resposta é retornada instantaneamente em tempo $O(1)$, reduzindo a exploração de milhares de nós para poucas dezenas.
