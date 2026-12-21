cd /tmp/cat
for h in $(awk '{for(i=2;i<=NF;i++)print $i}' map.txt | sort -u); do
  p=1
  while [ $p -le 40 ]; do
    f="$h.$p.json"
    if [ -s "$f" ] && head -c 12 "$f" | grep -q '{"products"'; then
      n=$(python3 -c "import json;print(len(json.load(open('$f'))['products']))"); [ "$n" -lt 250 ] && break; p=$((p+1)); continue
    fi
    curl -s -A "Mozilla/5.0" -o "$f" "https://alfatah.pk/collections/$h/products.json?limit=250&page=$p"
    if head -c 12 "$f" | grep -q '{"products"'; then
      n=$(python3 -c "import json;print(len(json.load(open('$f'))['products']))")
      echo "$(date +%T) $h p$p: $n"; sleep 20
      [ "$n" -lt 250 ] && break; p=$((p+1))
    else echo "$(date +%T) $h p$p challenged"; rm -f "$f"; sleep 90; fi
  done
done
echo ALLDONE
