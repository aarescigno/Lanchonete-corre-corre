#!/usr/bin/env bash
# Junta src/ em lanchonete.html, roda todos os testes e mostra só o resumo de cada um (economiza saída/tokens).
# Uso: ./run_all.sh            (testes rápidos)
#      ./run_all.sh --tudo     (também balance com 40 rodadas e menu_fit no Chromium)
cd "$(dirname "$0")"
python3 ../montar.py >/dev/null || { echo "MONTAR: falhou ao juntar src/ em lanchonete.html"; exit 1; }
./extract.sh >/dev/null || { echo "SINTAXE: erro em game.js"; exit 1; }
./gera_botpage.sh || { echo "SINTAXE: erro em botpage.js"; exit 1; }
st=0
python3 ../ferramentas/sobras.py | head -12; [ ${PIPESTATUS[0]} -ne 0 ] && st=1   # sobras no docs/PLANO.md (o que já foi entregue e ficou lá)
python3 ../ferramentas/spec.py | head -12; [ ${PIPESTATUS[0]} -ne 0 ] && st=1     # specs do SDD (docs/SDD.md): situação, critérios de aceite com prova, tarefas
python3 ../ferramentas/confere.py | head -12; [ ${PIPESTATUS[0]} -ne 0 ] && st=1   # função repetida e código engolido por // em src/
# os smokes em paralelo, cada um com a saída num arquivo; o resumo sai depois, na ordem da lista
SMOKES="smoke.js smoke2.js smoke3.js smoke4.js smoke5.js smoke6.js smoke7.js smoke8.js smoke9.js smoke10.js smoke11.js smoke12.js smoke13.js smoke14.js smoke15.js smoke16.js smoke17.js smoke18.js smoke19.js smoke20.js smoke21.js smoke22.js smoke23.js smoke24.js smoke25.js smoke26.js smoke27.js smoke28.js smoke29.js smoke30.js smoke31.js smoke32.js smoke33.js smoke34.js smoke35.js smoke36.js smoke37.js smoke38.js smoke39.js smoke40.js smoke41.js smoke42.js smoke42b.js smoke43.js smoke44.js smoke45.js smoke46.js smoke47.js smoke48.js smoke49.js smoke50.js smoke51.js smoke52.js smoke53.js smoke54.js smoke55.js smoke56.js smoke57.js smoke58.js smoke59.js smoke60.js smoke61.js smoke62.js smoke63.js smoke64.js smoke65.js smoke66.js smoke67.js smoke68.js smoke69.js smoke70.js smoke71.js smoke72.js smoke73.js smoke74.js smoke75.js smoke76.js smoke77.js smoke78.js smoke79.js smoke80.js smoke81.js smoke82.js smoke83.js smoke84.js smoke85.js smoke86.js smoke87.js smoke88.js smoke89.js smoke90.js smoke91.js smoke92.js smoke93.js smoke94.js smoke95.js smoke96.js smoke97.js smoke98.js smoke99.js smoke100.js smoke101.js smoke102.js smoke103.js smoke104.js smoke105.js smoke106.js smoke107.js smoke108.js smoke109.js smoke110.js smoke111.js smoke112.js smoke113.js smoke114.js smoke115.js smoke116.js smoke117.js smoke118.js smoke119.js smoke120.js smoke121.js smoke122.js smoke123.js smoke124.js smoke125.js smoke126.js smoke127.js smoke128.js smoke129.js smoke130.js smoke131.js smoke132.js smoke133.js smoke134.js smoke135.js smoke136.js smoke137.js smoke138.js smoke139.js smoke140.js smoke141.js smoke142.js smoke143.js smoke144.js smoke145.js smoke146.js smoke147.js smoke148.js smoke149.js"
tmp=$(mktemp -d) || exit 1
trap 'rm -rf "$tmp"' EXIT
printf '%s\n' $SMOKES | xargs -P "$(nproc)" -I{} sh -c 'node "$1" >"$2/$1.out" 2>&1; echo $? >"$2/$1.rc"' _ {} "$tmp"
for f in $SMOKES; do
  out=$(cat "$tmp/$f.out" 2>/dev/null); rc=$(cat "$tmp/$f.rc" 2>/dev/null || echo 1)
  echo "$f: $(echo "$out" | tail -1)"
  echo "$out" | grep -m5 '^FAIL' ; [ "$rc" -ne 0 ] && st=1
  echo "$out" | tail -1 | grep -q 'fails' && { echo "$out" | tail -1 | grep -q 'fails *= *0' || st=1; }   # os smokes antigos sem "fails" na última linha valem pelo código de saída
done
if [ "$1" = "--tudo" ]; then
  out=$(python3 menu_fit.py 2>&1); rc=$?
  echo "menu_fit.py: $(echo "$out" | tail -1)"
  if [ $rc -ne 0 ]; then
    st=1
    if echo "$out" | grep -q "No module named 'playwright'"; then echo "MENU_FIT: não rodou, falta o playwright de Python (pip install playwright)"
    elif echo "$out" | grep -q '^conferências='; then echo "MENU_FIT: falhou (os 5 primeiros abaixo)"; echo "$out" | grep -m5 '^FAIL'
    else echo "MENU_FIT: não rodou até o fim"; echo "$out" | tail -5; fi
  fi
  node balance.js 40
fi
exit $st
