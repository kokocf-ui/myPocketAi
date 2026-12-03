# Surse de lucru pentru pachetele naționale (DE/FR …)

Unelte Python folosite la scrierea pachetelor `public/education/<materie>/authored/<CC>/*.json`.
Sunt păstrate aici doar ca să se poată continua lucrul într-un sandbox nou; aplicația nu le folosește.

- `fix.py` — prelungește pașii scurți („D’abord : / Ensuite : / Pour finir : ”).
- `lint.py` — verifică pași < 20 caractere, întrebări duplicate, teorie/exemple prea scurte.
- `mk.py` — construiește JSON-ul pachetului din sursa `.py` (tuple L: titlu, teorie, exemplu, rezolvare, 5 exerciții, 5 teste, 3–7 pași, 5 răspunsuri).
- `ins.py` — inserare lecții.
- `au/pt.py` — `pt.r(s,a,b)`: înlocuire exactă (o singură apariție).
- `au/*_meta.py` — surse oficiale și metadate pe țară/materie.
- `au/fr_*.py` — sursele FR (literatură + matematică, complete). Sursele DE sunt deja reflectate în pachetele JSON.

Restaurare (uneltele folosesc căile /tmp/au și /tmp/*.py):

```
mkdir -p /tmp/au /tmp/au_bak
cp scripts/national_pack_authoring/*.py /tmp/
cp scripts/national_pack_authoring/au/*.py /tmp/au/ && cp /tmp/au/fr_*.py /tmp/au_bak/
cd /tmp/au && python3 /tmp/fix.py fr_x.py && python3 /tmp/lint.py fr_x.py && python3 /tmp/mk.py fr_x.py
```
