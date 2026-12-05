"""Grammatika darslari ovozlarini (Rumiyo ovozi) GitHub'ga yozib oladi.
gdars.json dagi har bir matn uchun gv/<xesh>.mp3 bo'lmasa, Rumiyo serveridan (/gram/voice) olib saqlaydi.
Server manzili gdars.json dagi "srv" maydonida. Trener avval shu fayllarni, bo'lmasa serverni ishlatadi."""
import json, os, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANG = "en" if "ingli" in os.path.basename(ROOT) else "ru"


def hs(s):
    """trenerdagi hs() bilan bir xil (JS: djb2, UTF-16 birliklar, 36-lik)."""
    h = 5381
    b = s.encode("utf-16-le")
    for i in range(0, len(b), 2):
        h = ((h << 5) + h + (b[i] | b[i + 1] << 8)) & 0xFFFFFFFF
    n, d, out = h, "0123456789abcdefghijklmnopqrstuvwxyz", ""
    while True:
        n, r = divmod(n, 36)
        out = d[r] + out
        if not n:
            return out


def jobs(data):
    for les in data.get("L") or []:
        lid = les["id"]
        for n, sc in enumerate(les.get("ex") or []):
            if sc.get("say"):
                yield lid, {"n": n}, "|" + sc["say"]
            for x in ("ok", "no"):
                t = (sc.get("ask") or {}).get(x)
                if t:
                    yield lid, {"n": n, "x": x}, x + "|" + t
        for i, it in enumerate(les.get("i") or []):
            yield lid, {"i": i}, "i|" + it[1]


def main():
    data = json.load(open(os.path.join(ROOT, "gdars.json"), encoding="utf-8"))
    srv = (os.getenv("RUMIYO_SRV") or data.get("srv") or "").rstrip("/")
    if not srv.startswith("https://"):
        print("gdars.json da srv (Rumiyo serveri manzili) yo'q: o'tkazib yuborildi")
        return
    os.makedirs(os.path.join(ROOT, "gv"), exist_ok=True)
    todo = [(lid, q, key) for lid, q, key in jobs(data) if not os.path.exists(os.path.join(ROOT, "gv", hs(key) + ".mp3"))]
    print("kerak:", len(todo))
    made = bad = 0
    deadline = time.time() + 45 * 60
    for lid, q, key in todo:
        if time.time() > deadline:
            break
        qs = dict(q, g=LANG, id=lid, v=hs(key.split("|", 1)[1]))
        url = srv + "/gram/voice?" + urllib.parse.urlencode(qs)
        for attempt in range(4):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "gvoice"}), timeout=120) as r:
                    body = r.read()
                    ok = r.status == 200 and "audio" in (r.headers.get("Content-Type") or "") and len(body) > 2000
                if ok:
                    open(os.path.join(ROOT, "gv", hs(key) + ".mp3"), "wb").write(body)
                    made += 1
                    print("ok", lid, q, len(body))
                    break
            except Exception as e:
                print("xato", lid, q, type(e).__name__, str(e)[:80])
            time.sleep(10 * (attempt + 1))         # server uxlab yotgan bo'lsa uyg'onadi
        else:
            bad += 1
    print("yaratildi:", made, "qoldi:", bad + max(0, len(todo) - made - bad))


if __name__ == "__main__":
    main()
