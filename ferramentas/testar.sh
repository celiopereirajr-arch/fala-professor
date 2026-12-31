#!/bin/bash
# Monta e testa. Compara com a última versão publicada (origin/main), para garantir que as carreiras em andamento continuam.
set -e
cd "$(dirname "$0")/.."; node ferramentas/montar.mjs
python3 - <<'P'
h=open('claude/index.html').read();i=h.rindex('<script>');open('/tmp/x.js','w').write(open('claude/dados.js').read()+h[i+8:h.index('</script>',i)])
P
node --check /tmp/x.js && echo "sintaxe ok"
git fetch -q origin main; rm -rf /tmp/fp_velha; git worktree prune; git worktree add -f /tmp/fp_velha "${1:-FETCH_HEAD}" >/dev/null 2>&1; (cd /tmp/fp_velha && node ferramentas/montar.mjs >/dev/null)
cd ferramentas/testes; echo "30 jogos seguidos (a lista de erros no fim tem que estar vazia)"; timeout 280 python3 joga.py
echo "Carreira começada na versão publicada"; timeout 580 python3 carreira_antiga.py
cd ../..; git worktree remove --force /tmp/fp_velha
