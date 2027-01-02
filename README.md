# Fala, Professor! 95

Jogo de manager de futebol: 60 clubes, seis divisões e uma prancheta. Começa em 1995/96 e os jogadores vão surgindo até 2026/27.

**Jogar:** https://falaprofessor.vercel.app

Projeto pessoal de portfólio, sem fins comerciais e sem ligação a clubes ou jogadores.

## O que há em cada pasta

| Pasta | O que tem |
|---|---|
| `dados/clubes/` | Um arquivo por país: os clubes e quem jogava neles em 1995. |
| `dados/revelacoes/` | Um arquivo por ano, de 1996 a 2026: quem aparece e em que clube. |
| `dados/tendencias.json` | Como cada jogador se comporta em campo, de -2 a 2, conforme a carreira real. Sem dado, fica de fora. A mecânica está explicada em `MECANICA-TENDENCIAS.md`. |
| `dados/treinadores.json` | Os treinadores que chegam depois de 1995, com o ano e o clube onde começaram, e o ano em que cada um parou. |
| `dados/paises.json` | Os países, pela ordem em que as bandeiras estão na imagem. |
| `dados/esquemas.json` | Posições, esquemas e quanto cada posição rende em outra. |
| `dados/ideias.json` | Os cartões do caderno do treinador. |
| `dados/epocas.json` | O que muda no futebol em cada ano: notas táticas e notícias. |
| `dados/treinos.json`, `dados/listas.json` | Treinos da semana; quem foi líbero e que goleiro aparece nos pênaltis. |
| `dados/jogo.json` | O número da versão. |
| `dados/ranking.json` | Os 60 clubes por ordem em 1995; é daqui que saem as seis divisões de uma carreira nova. |
| `dados/idiomas/` | As línguas: `pt.json` é a lista das frases do jogo e cada outro arquivo liga a frase em português à tradução. |
| `dados/sugestoes.json` | As sugestões já decididas; são apagadas da lista na montagem seguinte. |
| `api/sugestao.mjs` | Recebe as sugestões de quem joga, sem guardar quem mandou. |
| `fonte/` | O jogo: a página, o estilo e, em `fonte/jogo/`, uma parte por assunto, montadas por ordem de número. |
| `arte/` | Todos os desenhos. |
| `ferramentas/montar.mjs` | Confere os dados e monta o site. |

## Corrigir um jogador

1. Abra o arquivo do país (`dados/clubes/brasil.json`) ou do ano em que ele aparece (`dados/revelacoes/2009.json`).
2. Mude o que está errado e salve (Commit) na branch `main`.
3. O site atualiza sozinho em cerca de um minuto. Se houver um erro de escrita, a montagem para, explica onde está, e o site fica na versão anterior.

```json
{"nome": "Cafu", "linha": "D", "forca": 88, "idade": 25, "potencial": 93, "posicao": "LD", "tambem": ["MD"], "ala": true, "pe": "direito"}
```

| Campo | O que é |
|---|---|
| `linha` | `G` goleiro, `D` defesa, `M` meio, `A` ataque |
| `forca`, `potencial` | De 40 a 99. O potencial pode faltar |
| `idade` | A idade no ano do arquivo |
| `posicao` | `ZAG` `LE` `LD` `VOL` `MC` `MO` `ME` `MD` `PE` `PD` `SA` `CA`. Goleiro não leva |
| `tambem` | Outras posições em que jogou de verdade |
| `ala` | `true` se foi ala |
| `pe` | `direito`, `esquerdo` ou `os dois`. Se não se sabe, o campo não aparece |
| `pais` | Só quando não é o país do clube |
| `treinador` | No clube, ao lado de `lugares`: quem estava no banco em agosto de 1995 |
| `clube` | Só nas revelações: o clube onde aparece |

**O que muda numa carreira já começada:** posição, pé e país valem logo. Força, idade e jogadores novos de 1995 só valem em carreiras novas, porque cada carreira guarda o seu próprio elenco. As revelações de um ano entram em qualquer carreira que ainda não chegou lá.

**Não mude a ordem dos clubes:** as carreiras salvas dependem dela.

## Línguas

O jogo é escrito em português e traduzido na hora de aparecer na tela: português de Portugal, inglês, espanhol, francês, italiano, alemão, holandês e turco, as línguas dos países dos 60 clubes. As carreiras são guardadas sempre em português, então dá para trocar de língua no meio.

Para corrigir uma tradução, mude só o texto da direita em `dados/idiomas/<língua>.json`. As marcas entre chaves podem trocar de lugar, mas têm que ficar todas: `{n1}` é um nome, `{d1}` um número, `{m1}` um valor em dinheiro, `{1}` um trecho também traduzido. `{o1}` escreve o número `{d1}` como ordinal, em inglês e francês.

Para acrescentar uma língua: o arquivo dela em `dados/idiomas/` e o nome em `LINGUAS` e `MOEDA`, em `fonte/jogo/01b-idiomas.js`.

## Montar no computador

`node ferramentas/montar.mjs` cria `publico/` (o site) e `claude/` (a página do Claude). Só precisa do Node.

## Fontes

Transfermarkt (compilado por salimt), bases de FIFA/EA FC, Championship Manager 97/98, Wikidata e imprensa da época. Bandeiras: flag-icons (licença MIT).

## Continuar o projeto

`CONTINUAR.md` tem as decisões, a rotina de publicação e o que falta. Testes: `ferramentas/testar.sh`.
