# Para continuar o Fala, Professor! 95

Resumo do que foi decidido até a versão **10.25** (1/1/2027). O jogo está no ar em https://falaprofessor.vercel.app e também como artefato público do Claude, com o mesmo conteúdo.

## Como publicar uma versão

1. Mexer em `fonte/jogo/*.js`, `fonte/estilo.css` ou `dados/`. Subir a versão em `dados/jogo.json`.
2. `ferramentas/testar.sh`. A lista de erros de cada teste tem que sair vazia (`[]`). Precisa de Python com Playwright e do Chromium em `/opt/pw-browsers`.
3. Olhar a tela no celular (390 e 320 de largura), nos temas claro e escuro.
4. `python3 ferramentas/ptbr.py .`, commit na `main` e push. O Vercel publica sozinho em cerca de um minuto.
5. Publicar no artefato `claude/index.html` e `claude/dados.js`.
6. Ler no log da montagem do Vercel as linhas `SUGESTAO` e `SUGESTOES por decidir`. Contar ao Celito; ele decide. A decisão fica em `dados/sugestoes.json`. **Não são lidas desde a 8.9.**

Correção de jogador de 1995 que tem que valer também em carreira em andamento: `dados/correcoes1995.json`. A cada leva nova, trocar a marca `v94` por `v95` (e assim por diante) em todos os lugares em que aparece em `fonte/jogo/`, senão a carreira acha que já aplicou. Antes, tirar de `sai` quem voltou aos dados: a leva inteira roda de novo e apagaria esse jogador.

## Decisões que valem sempre

- Começa em 1995/96, com 60 clubes em seis divisões. As divisões saem do ranking de 1995 (`dados/ranking.json`). Jogadores novos até 2026/27, todos reais.
- Tudo liberado, sem versão paga. Não é só Brasil.
- Nenhum clube pode começar com elenco magro, na casa dos 14 jogadores. Mas "colocar nome só por colocar" também não.
- Mercado simples: jogador não recusa proposta.
- Lesões raras e calmas. O botão de líbero fica.
- Tendências (10.22), em `dados/tendencias.json` e `fonte/jogo/09a-tendencias.js`: cartões, gols, lesões e pênaltis de cada jogador, de -2 a 2, tiradas da carreira real. Sem dado, fica neutro; não inventar. **Não aparecem nem são explicadas no jogo.** Dicas, só muito discretas.
  - Equilíbrio é a alma da ideia: quem é mais expulso defende um pouco melhor; quem participa de mais gols do que os outros da mesma posição ataca melhor e defende pior, na mesma medida. Lesão é só desvantagem, e o passe fica até 12% mais barato. O total de cartões, gols e lesões por jogo não muda, só quem os recebe. Teste: `ferramentas/testes/tendencias.py` (o saldo tem que ficar perto de zero).
  - Lesão conta por jogo disputado, não pelo total. Gol compara com a própria posição. Pênalti usa convertidos sobre batidos quando há, ou a nota do FIFA e do CM.
  - Na cobrança, a lista vem do melhor para o pior batedor, sem avisar. A posição não conta: vale como ele bate na vida real, e a força só desempata (10.24).
  - A nota sozinha não faz um batedor (10.25): jogador de linha com 150 jogos ou mais na base e nenhum pênalti convertido não passa de 0; de 1 a 4, não passa de 1. Não vale para negativos, goleiros nem famosos ajustados à mão (`MAO`). Só contam os jogos em torneios que registram pênaltis na base: por torneio e período de 5 anos, 50 gols ou mais e pelo menos 3% de pênalti. No México de 1995 a 2004, por exemplo, quase nenhum aparece. Quem não chega a 150 jogos assim fica com a nota.
  - Goleiro artilheiro: o Ceni tem que ser o maior da história do jogo, mas na proporção dos outros, sem inflar para chegar aos números reais (decidido na 10.24). Butt e Volpi só batem pênalti.
  - Na Taça, no jogo que decide a vaga e faltando um gol, o goleiro pode ir para a área e marcar: 1% por minuto dos 88 aos 90.
  - Estilo do time (10.24): time cheio de artilheiros faz e toma mais (1,76 a 1,76 por jogo); time que quase não marca faz e toma menos (0,87 a 0,90). O esquema também pesa: o 5-4-1 faz e toma uns 40% menos que o 4-4-2.
  - Ficha do jogador: começa do zero e conta só o que ele faz na carreira (`p.h`: jogos, gols, amarelos, expulsões, lesões, pênaltis batidos e convertidos). Nunca mostrar números da vida real.
  - Fontes: jogos e lesões do Transfermarkt (salimt), FIFA 07 a 14, 21 e 26, CM 97/98 e 01/02; uns 30 famosos por Wikipédia e imprensa.
- Diretoria: pode cobrar, mas não demite time vivo na tabela. Só demite por resultado depois de 8 rodadas e 8 jogos no clube. Aviso grande quando o cargo está em risco.
- Má fase não dá prêmio: treinador comum, em crise ou demitido, não é chamado por clube maior. Só um treinador de nome (cinco temporadas, título da 1ª, da 2ª ou Taça, valor alto e entre os dez do ranking) pode ser, às vezes e no máximo uma vez por temporada, como o Luxemburgo. Teste: `ferramentas/testes/crise.py`.
- Meta da diretoria duas posições mais folgada na primeira temporada depois de subir com o clube.
- Botões de ficar e assumir usam as cores do clube. Troca de clube pede confirmação.
- Gestor financeiro: um botão, com o conselho num balão de fala.
- Treinadores: cada time começa com o real de 1995 e há sempre um de fora, que assume quando o jogador é demitido ou recusa um convite. Saem no ano em que pararam ou morreram; ex-jogadores entram quando começaram de verdade.
- A carreira passa de 2026 sem jogadores novos, até o número mínimo, e termina com um parabéns e "Confira a sua história". Essa tela fica como está.
- Lateral por dentro: de 2010 em diante, lateral de origem na LE ou na LD, de pé trocado, com o ponta do mesmo lado de pé natural. Não exige posição alternativa no meio, e lateral escalado de volante ou meia não conta. Rende 20% a mais que o bônus normal do cartão. Não explicar isso no jogo. Teste: `ferramentas/testes/lateral.py`.
- Mezzala: meia aberto (ME ou MD) de pé trocado, com o meia central mais perto dele de pé natural daquele lado. Vale desde 1995, não conta ambidestro nem lateral. Teste: `ferramentas/testes/mezzala.py`.
- Recomeçar carreira (Editor e tela final): leva o caderno, as medalhas e o nível; elenco e o que o time aprendeu começam do zero. A carreira antiga continua salva, e um resumo dela fica em `S.arq`, em História, Feitos. Teste: `ferramentas/testes/recomeco.py`.
- Vários treinadores no mesmo aparelho: boa ideia, mas não agora.
- Os cartões do caderno ficam em `S.cn`; `S.cd` é a lista de treinadores. Até a 9.7 dividiam o mesmo lugar e as medalhas sumiam ao reabrir a carreira. Teste: `ferramentas/testes/medalhas.py`.
- Dicas do caderno mostram a pista, não a resposta.
- História em subdivisões; tela comprida se divide.
- Desenhos dos goleiros e ícones dos troféus ficam como estão.
- Pés: assunto encerrado pelo Celito na 10.5. Os 152 que não tinham fonte ficaram destros por decisão dele (a lista está no commit da 10.5); Warmuz e Da Silva, canhotos sem confirmação. Só corrigir se aparecer fonte. Celta começa com 18 jogadores; Tárraga ficou de fora por não ter posição conhecida.
- Fidelidade histórica sempre: o que der para deixar fiel, deixar. Na 10.6, 276 revelações que entravam cedo demais (vinham de elencos de 2004, espalhados por idade) foram para o ano e, quando já tinham passado por outro clube do jogo, para o clube certo. Fonte: histórico de transferências e jogos do Transfermarkt (`datalake/transfermarkt/transfer_history` e `player_performances` do salimt, por `media.githubusercontent.com`), elencos de 2004 na imprensa e, em uns 50 estrangeiros conhecidos que faltam na base, conhecimento geral. Na 10.7, mais uns 60 que entravam tarde demais (já com 20 jogos ou mais pelo clube) foram para o ano certo; quem passar a entrar mais cedo numa próxima versão precisa de `S.fd` com número maior. Na 10.8, sem teto fixo por time (o Celito não quer perder nome importante): 49 reservas sem relevância saíram (`"fora": true`, o nome fica nos dados por causa das carreiras em andamento) e 679 entraram, escolhidos por jogos pelo clube, seleção e valor de mercado; força e potencial são estimativa calculada a partir dos jogadores que já estavam no jogo. Na 10.9 entraram mais 169, quase todos ídolos do futebol sul-americano (o valor de mercado os deixava de fora) e veteranos europeus que a base não tem; o pé de vários veio das bases FIFA 07 a 14. Na 10.12 entrou a última leva, de 160 (Albiol, Chicharito, Kuffour, Dante, Taddei, Daniel Carvalho…), e na 10.13 mais 193 (Borges, Ilsinho, Papu Gómez, Trapp, Fábio Luciano…), já no limite do que é relevante; depois dela o Celito deu a lista de jogadores por encerrada: só mexer se alguém sentir falta de um nome. Na 10.10, quem já tinha jogado antes por outro clube sul-americano do jogo passou a surgir nele (Conca no River, Felipe Melo no Flamengo). Na 10.14 a busca deixou de ser por memória: os elencos completos dos clubes nas bases FIFA 07 a 14 foram cruzados com o jogo e entraram mais 267 (Makoun, Benatia, Tymoshchuk, Hildebrand, Vlaar, Rojo…); com isso, 2006 a 2013 está varrido. De 2014 em diante, a busca foi na base do Transfermarkt, sem o corte antigo por valor de mercado, e no FIFA 21: mais 195 (Matip, Brahimi, Astori, Ospina, Marchesín…). Na 10.15, Euller virou ponta-direita (também segundo atacante; na 10.16 saiu a ponta esquerda) e Basílio passou a surgir no Palmeiras em 2000; `S.fd` está em 3. Na 10.17, 1996 a 2005 foi varrido com as carreiras ano a ano do Championship Manager 01/02 (`careers-original.json` e `world-original.json` do repositório `Skallerup/cm0102-reborn`; é a melhor fonte dos anos 90), as transferências europeias desde 1992 (`eordo/transfermarkt-data`) e os elencos de 2004 em diante (`ewenme/squads`): 466 novos (Neuville, Niko Kovač, Westerveld, McAllister, Acuña, Machlas…) e uns 140 no ano e clube certos (Gattuso no Rangers em 1997, Karpin no Valencia em 1996). Dessas bases só se usaram fatos (clube, ano, idade, posição, pé); força e potencial são estimativa nossa. `S.fd` está em 6. Na 10.21, empréstimo deixou de contar: quem estava só emprestado surge no clube dono ou no primeiro dos 60 que o contratou (104 mudados, ex.: David Silva no Valencia em 2006, Bruno Fernandes no Sporting em 2017). Fica onde está quem foi comprado pelo mesmo clube, quem só jogou emprestado nos 60 e quem veio de clube de empresário no Brasil. Na 10.19, os elencos das Copas de 1998 a 2026 (repositórios `jfjelstul/worldcup`, com o clube de cada um, e `layerx-labs/wc2026-squad-graph-dataset`) foram cruzados com o jogo: quem foi à Copa jogando num dos 60 clubes está no jogo (143 novos; de fora só Fortune no Atlético, e de 2026 seis sem jogos no time principal, sem dados ou sem bandeira). E 148 de 2003 em diante que surgiam no segundo ou terceiro clube foram para o primeiro (Salah no Chelsea, Rakitić no Sevilla, Bellingham no Dortmund). Na 10.20, o mesmo com as Copas de 1978 a 1994: 15 veteranos entraram no elenco de 1995 (Marocchi, Pardeza, Trevor Steven, Bryan Robson, Amoros…) e 21 no ano em que chegaram a um clube do jogo (Dahlin, Răducioiu, Careca no Santos em 1997…). Homônimo de nascimento a menos de 3 anos não entra com o mesmo nome (o jogo toma por repetido): usar o sobrenome, como em "Zé Carlos Almeida", o lateral da Copa de 98. Regra: o jogador surge no primeiro dos 60 clubes em que jogou de 1996 em diante; passagem por empréstimo não conta quando o Celito preferir outro (Nenê surge no Santos em 2003, não no Palmeiras). Bandeira nova entra no fim de `paises.json` e da imagem. O campo `antes` guarda o ano antigo, para as carreiras em andamento. Uns 200 nomes anteriores a 2005 não estão na base e ficaram como estavam. O Wikidata recusa consulta automática: não insistir. Teste: `ferramentas/testes/fidelidade.py`. "Lúcio Carlos" é o lateral-esquerdo do Palmeiras de 2003, separado do Lúcio zagueiro; "Alex Meschini" é o meia que passou por Guarani e Inter.
- Idade errada: corrigir nos dados e acrescentar uma linha em `IDCERTA` (`05-diretoria-e-propostas.js`), trocando a marca `S.nasc` por um número maior. A idade certa vale também nas carreiras em andamento. Teste: `ferramentas/testes/idades.py`.
- Jogador sem pé conhecido: destro só quando o Celito mandou (os quatro da 9.5).
- Pessoal, de portfólio, sem fins comerciais. Um repositório por jogo.

## Línguas

- Sete, além do português: as dos países dos 60 clubes (Escócia no inglês, Argentina no espanhol). Outras só se houver demanda. O SBO tem mais línguas, e o motor aqui veio dele.
- Texto novo ou mudado no jogo: pôr a frase em `dados/idiomas/pt.json` e a tradução nas sete. O `montar.mjs` avisa do que falta e recusa marca trocada. Frase em duas partes na tela (com negrito no meio) são duas entradas.
- `ferramentas/testes/linguas.py <língua> [temporadas] [clube] [largura]` percorre o jogo e lista o que ficou em português. Nomes e palavras iguais nas duas línguas aparecem na lista e são normais.
- As traduções não foram revistas por falantes nativos.

## Cuidados com fontes

- Alguns sites bloqueiam leitura automática (national-football-teams, zerozero, ogol, leballonrond, cruzeiropedia): usar só o que aparece na busca, sem insistir.
- Não repetir consultas em massa à Wikimedia.
- Não abrir arquivos cifrados do Football Manager (`.fmf`) nem baixar o Championship Manager 01/02.
- Para o pé, deram certo: a ficha da Wikipédia em português, a propriedade P8006 do Wikidata, o FotMob e as bases FIFA 07 a 14 (Big-Data-FC/datasets no GitHub).
- Bases já usadas: Transfermarkt compilado por salimt, FIFA/EA FC, Championship Manager 97/98, Wikidata, imprensa da época.
