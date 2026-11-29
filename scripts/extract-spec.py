# Regenerates src/content/spec.json from the client's Specifications_Website.odt
import re, json, subprocess, sys
src = sys.argv[1]
txt = subprocess.check_output(["extract-text", src], text=True)
P = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
def fix(s):
    s = s.replace("\\", "")
    s = re.sub(r'"([^"]*)"', "“\\1”", s)
    return s.replace("'", "’")
def idx(start, frm=0):
    return next(i for i in range(frm, len(P)) if P[i].startswith(start))
def take(start, n, frm=0):
    i = idx(start, frm)
    return [fix(x) for x in P[i + 1:i + 1 + n]]
def legal(a, b):
    out = {"title": fix(P[a]), "subtitle": fix(P[a + 1]), "blocks": []}
    for p in P[a + 2:b]:
        if p.startswith("- "): t, k = p[2:], "li"
        elif re.match(r"^[a-j]\)\s", p): t, k = p, "li"
        elif re.match(r"^\d+\.\s", p): t, k = p, "h"
        elif p.startswith("Ultimo aggiornamento"): t, k = p, "meta"
        else: t, k = p, "p"
        out["blocks"].append({"k": k, "t": fix(t)})
    return out
pv = idx("INFORMATIVA SUL TRATTAMENTO")
ck = idx("Cookie Policy", idx("Cookie Policy (please") + 1)
end = idx("Se hai bisogno")
spec = {
  "domicilio": take("A domicilio", 2), "collettivi": take("In spazi selezionati", 2),
  "privati": take("Corsi d'inglese privati", 1), "gruppo": take("Corsi d'inglese in gruppo", 1),
  "join": take("Join the Team", 2), "intern": take("Apply for an Internship", 1),
  "privacy": legal(pv, idx("Cookie Policy (please")), "cookie": legal(ck, end),
}
json.dump(spec, open("src/content/spec.json", "w"), ensure_ascii=False, indent=1)
for k, v in spec.items():
    print(k, len(v) if isinstance(v, list) else len(v["blocks"]))
