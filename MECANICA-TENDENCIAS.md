# Tendências dos jogadores e ficha: relatório para levar a outro jogo

Como a mecânica funciona no Fala, Professor! 95 (FP, versão 10.24) e como adaptá-la ao Should've Been Ours (SBO). As linhas do SBO foram lidas na versão 11.6, de 31/12/2026: confira antes de mexer.

## 1. A ideia

Dois jogadores de mesma força não são iguais. Cada um ganha quatro tendências escondidas, de -2 a 2, tiradas da carreira real:

| Tendência | De onde vem | Efeito no jogo | O que equilibra |
|---|---|---|---|
| Cartões | Vermelhos por jogo, com os amarelos ajudando | Mais ou menos chance de cartão e de expulsão | Quem é mais expulso defende um pouco melhor |
| Gols | Gols e assistências por jogo, **comparados com a própria posição** | Mais ou menos gols; o time ataca melhor | Defende pior, na mesma medida |
| Lesões | Lesões **por jogo disputado**, não pelo total | Mais ou menos chance de se machucar | Nada: é só desvantagem. No FP, o passe custa até 12% menos |
| Pênaltis | Convertidos sobre batidos; sem isso, nota do FIFA ou do CM | Mais ou menos chance de converter | Nada |

### Regras decididas, que valem nos dois jogos

- **Equilíbrio é a alma da ideia.** O bônus só paga a desvantagem; nunca pode virar vantagem.
- **O total não muda.** Cartões, gols e lesões por jogo ficam como eram. Muda quem os recebe.
- **O time muda de estilo.** Cheio de artilheiros, faz e toma mais gols. Cheio de quem quase não marca, faz e toma menos.
- **Sem dado, fica neutro (0).** Não inventar. Jogador famoso merece uma busca a mais.
- **Nada é explicado nem mostrado.** Só dicas muito discretas.
- **Pênalti não olha a posição.** Há atacante que bate mal e zagueiro que bate bem. A força só desempata.
- **Goleiro artilheiro** segue a proporção dos outros, sem inflar para chegar ao número da vida real. O Rogério Ceni tem que acabar como o maior de todos.
- **A ficha começa do zero** e conta só o que acontece no jogo. Nunca mostra número da vida real: seria spoiler.

## 2. Como está no FP

- Dados: `dados/tendencias.json`, um jogador por linha, só com o que é diferente de zero:
  `{"nome": "Davids", "linha": "M", "nasc": 1973, "cartoes": 2}`
- Código: `fonte/jogo/09a-tendencias.js`, usado em `09-partida.js` (cartões, lesões, gols, força) e `10-penaltis-e-arbitros.js`.
- Teste de equilíbrio: `ferramentas/testes/tendencias.py`.

Multiplicadores, na ordem -2, -1, 0, 1, 2. A média entre os jogadores dá perto de 1, e é por isso que o total não muda:

| O quê | -2 | -1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| Amarelo | 0,39 | 0,68 | 0,97 | 1,29 | 1,75 |
| Vermelho direto | 0,29 | 0,58 | 0,91 | 1,44 | 2,30 |
| Lesão | 0,50 | 0,72 | 0,97 | 1,40 | 2,00 |
| Ser o autor do gol | 0,55 | 0,78 | 1 | 1,35 | 1,80 |

**Cartões e lesões:** sortear primeiro o jogador e só depois multiplicar a chance pela tendência dele. Se o total for sorteado antes e a tendência só escolher quem leva, o time de sarrafeiros não é punido.

**Força do time:** para cada jogador de linha, com `c` = cartões e `g` = gols:

```
ataque += g * 4
defesa += max(0, c) * 0,5 - g * 4 * (peso da defesa no esquema / peso do ataque no esquema)
no fim:  defesa += (soma dos g)² * 0,03
```

A última linha devolve o pouco que um time inteiro de um estilo só perderia no saldo. Os números servem para somas de ataque e defesa perto de 550 e para a fórmula do FP, `(ataque / defesa) ^ 2,6`.

**Pênalti:** `84,5 + (força - 84) * 0,35 + tendência * 6`, no lugar de força mais bônus de posição. Goleiro que não é batedor: força - 25. Cada ponto vale 0,7% de chance. A lista de "Quem bate?" vem nessa ordem, do melhor para o pior, sem avisar.

**Goleiro no sorteio do autor do gol:** peso 0,01; nível 1, 0,15; nível 2 (só o Ceni), 1,2. Um atacante pesa 6.

**Goleiro na área:** na Taça, no jogo que decide a vaga, faltando um gol, 1% por minuto dos 88 aos 90.

**Ficha:** tocar no nome abre um popup com jogos, gols, amarelos, expulsões, lesões e gols de pênalti (`6/7`, isto é, 6 em 7). Escrever "Gols de pênalti", e não "Pênaltis", que parece pênalti cometido. Nas traduções, cuidado para não virar "disputa de pênaltis".

### Resultados medidos

| Dez iguais contra um time neutro de mesma força | Faz | Toma |
|---|---|---|
| Artilheiros (+2) | 1,76 | 1,76 |
| Quase não marcam (-2) | 0,87 | 0,90 |

Dez sarrafeiros (+2): uns 0,32 vermelho por jogo contra 0,12 do time neutro, com saldo perto de zero. Pênaltis convertidos: 82%. Gols por jogo na liga: perto de 2,6, como antes.

## 3. Como os níveis foram calculados

Programas em `ferramentas/tendencias/`, **só para consulta**: usam pastas que não estão no Git. O principal é o `nivel.py`.

1. Casar jogador por nome e ano de nascimento (um ano de folga) e, em caso de dúvida, pelo clube. Goleiro só casa com goleiro. Dois candidatos e nada que desempate: fica sem dado.
2. Puxar quem tem poucos jogos para a média da posição: cartões, somar 160 jogos típicos; gols, 60; lesões, 40.
3. Cortar por percentil: os 5% de baixo são -2; até 22%, -1; até 80%, 0; até 95%, 1; o resto, 2. Quando só há nota de outro jogo, cortes mais exigentes (4, 15, 86 e 96,5).
4. Lesões: tirar doença, covid e descanso. Contar só as temporadas a partir de 2005, quando o registro é melhor, e exigir 80 jogos nelas. 65% do peso é o número de lesões e 35%, os dias parados.
5. Pênaltis: quem converteu 30 ou mais sobe um nível; 12 ou mais nunca fica negativo. Com 150 jogos ou mais em torneios que registram pênaltis (por torneio e período de 5 anos, 50 gols ou mais e pelo menos 3% de pênalti), quem nunca converteu não passa de 0, e quem converteu de 1 a 4 não passa de 1, por melhor que seja a nota.
6. Uns 30 famosos foram ajustados à mão, com fonte (lista `MAO` no `nivel.py`).

| Fonte | O que traz |
|---|---|
| github.com/salimt/football-datasets | Jogos, gols, assistências, cartões, pênaltis convertidos e lesões do Transfermarkt |
| github.com/Skallerup/cm0102-reborn | Notas escondidas do CM 01/02. Na lista `attrs`, contando de zero: 2 finalização, 8 pênaltis, 14 agressividade, 38 propensão a lesão, 39 deslealdade |
| github.com/baskeyx/cm9798 | Agressividade e chute do CM 97/98 |
| Bases do FIFA 07 a 14, 21 e 26 | Agressividade, pênaltis e finalização |
| github.com/jfjelstul/worldcup | Gols, cartões e pênaltis de todas as Copas. Não foi usada no FP; é a melhor para os antigos do SBO |

## 4. Levando para o SBO

Os motores são parentes, então quase tudo tem um lugar certo em `fonte/index.html`:

| Mecânica | Onde entra no SBO | Cuidado |
|---|---|---|
| Autor do gol | `autor(s)` | Multiplicar o peso pela tendência |
| Estilo do time | `notas(s)`, usada em `ritmo()` | A conta do SBO é `^ 3,9`, e não `^ 2,6`: começar com uns 2,7 no lugar de 4, 0,35 no de 0,5, e calibrar. Somar em `qa` e `qd` antes da divisão pelos pesos, usando `sd / sa` na razão. O 0,03 também precisa ser medido de novo |
| Cartões | O sorteio que usa `dc` (`disciplina` e `clima`) | `temper()` já dá a cada seleção a taxa real dela naquela Copa: ver "Não contar duas vezes", abaixo. `dc[0]` junta amarelo e vermelho, e `dc[1]` é a parte direta: separar para usar os dois multiplicadores. Manter o clima do jogo e as taxas de cada Copa |
| Lesões | O sorteio de `.0009`, que já pesa a energia | Multiplicar, sem mudar a gravidade. Continua valendo: fora da Copa, só por risco aceito |
| Pênaltis | `bat(id)` | Trocar a fórmula. Conferir a ordem da lista em "Quem bate?" e nas disputas |
| Ficha | Popup novo ao tocar no nome | Ver abaixo |

### O que muda por ser um jogo de Copas

- **Só nos jogos de quem joga**, para os dois times. Os outros jogos seguem como na vida real.
- **Não contar duas vezes.** Se a taxa de cartões da Holanda já é a real, o Davids já está nela. Dividir o multiplicador de cada um pela média dos convocados reais daquela seleção naquela Copa. Assim, o grupo real mantém a taxa real, e quem convoca gente mais dura passa a levar mais cartões.
- **Guardar pelo `id`**, não pelo nome, num arquivo à parte ou em campos do jogador. Atenção ao campo `irmao`, que é o mesmo jogador com outro número.
- **Comparar dentro da época.** Nos anos 50 se fazia muito mais gol. Comparar com a mesma posição e a mesma década, senão todo atacante antigo vira artilheiro.
- **Cartões antes de 1970:** não havia. O dado real só existe para quem jogou depois; para os antigos, só expulsão com fonte. Na tela, valem as advertências que o jogo já usa.
- **Poucos jogos de Copa por jogador.** Uma expulsão em três jogos não faz um sarrafeiro: puxar com força para a média e dar preferência à carreira em clubes.
- **Passe mais barato não existe no SBO.** Lesão fica só como desvantagem. Se quiser uma dica, que seja discreta, e isso precisa do ok dele.
- **Goleiro na área:** mata-mata, perdendo por um, nos três últimos minutos do tempo normal ou da prorrogação, 1% por minuto. Sugestão: só nas Copas mais recentes, porque nas antigas não se via isso.
- **Ficha:** separar os números das Copas dos de amistosos, ou contar só as Copas. Carreiras em andamento: aproveitar o que já está guardado e, para o resto, contar a partir de agora. Jogador que já se aposentou continua consultável.
- **Textos novos em todas as línguas do jogo.**

### Quanto dado já existe

Dos 7.946 jogadores do SBO nascidos de 1960 em diante, 4.876 (61%) foram achados na base do Transfermarkt com 60 jogos ou mais, só por nome e nascimento. O `dados/tendencias.json` daqui já cobre direto 1.898 deles. FIFA e CM aumentam isso. Para os nascidos antes de 1960, quase nada: usar a base das Copas e buscas para os famosos, e deixar o resto neutro.

### Como saber se deu certo

1. Um time contra a cópia dele, mudando só a tendência: saldo perto de zero, com diferença clara nos gols feitos e tomados. Uns 5.000 jogos por caso.
2. Gols, cartões e lesões por jogo iguais aos de antes, em Copas de épocas diferentes.
3. Referência do SBO: perto de 2,19 pontos por jogo no automático.
4. Tri de 1958, 1962 e 1970: quem joga certo continua com mais de 50%.
5. Carreira começada na versão publicada abre e segue normalmente.
