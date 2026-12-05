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


def edge_all(data, force):
    """Vaqtinchalik: Microsoft bepul ovozlari (Rumiyo serveri manzili bo'lmaganda sinash uchun)."""
    import asyncio, re
    import edge_tts
    voice_uz, voice_t = "uz-UZ-MadinaNeural", ("en-US-AriaNeural" if LANG == "en" else "ru-RU-SvetlanaNeural")

    async def one(text, voice, path):
        out = b""
        async for ch in edge_tts.Communicate(text, voice, rate="-5%").stream():
            if ch["type"] == "audio":
                out += ch["data"]
        if len(out) > 2000:
            open(path, "wb").write(out)
            SRC[os.path.basename(path)] = "edge"
            return True

    async def run():
        made = 0
        global SRC
        for lid, q, key in jobs(data):
            path = os.path.join(ROOT, "gv", hs(key) + ".mp3")
            if os.path.exists(path) and not force:
                continue
            text = re.sub(r"\*\*|[\[\]]", "", key.split("|", 1)[1])
            for attempt in range(4):
                try:
                    if await one(text, voice_t if "i" in q else voice_uz, path):
                        made += 1
                        print("ok", lid, q)
                        break
                except Exception as e:
                    print("xato", lid, q, type(e).__name__)
                await asyncio.sleep(3 * (attempt + 1))
        print("yaratildi:", made)
    asyncio.run(run())


def src_load():
    try:
        return json.load(open(os.path.join(ROOT, "gv", "src.json")))
    except Exception:
        return {}


def src_save(m):
    json.dump(m, open(os.path.join(ROOT, "gv", "src.json"), "w"), sort_keys=True, indent=0)


def prune(data):
    """Matni o'zgargan/o'chirilgan sahnalarning eski ovozlari o'chiriladi."""
    keep = {hs(k) + ".mp3" for _, _, k in jobs(data)}
    for f in os.listdir(os.path.join(ROOT, "gv")):
        if f.endswith(".mp3") and f not in keep:
            os.remove(os.path.join(ROOT, "gv", f))
            print("o'chirildi:", f)


def main():
    data = json.load(open(os.path.join(ROOT, "gdars.json"), encoding="utf-8"))
    os.makedirs(os.path.join(ROOT, "gv"), exist_ok=True)
    prune(data)
    mode, force = os.getenv("GV_MODE", "rumiyo"), os.getenv("GV_FORCE") == "1"
    global SRC
    SRC = src_load()
    if mode == "edge":
        edge_all(data, force)
        return src_save(SRC)
    srv = (os.getenv("RUMIYO_SRV") or data.get("srv") or "").rstrip("/")
    if not srv.startswith("https://"):
        print("gdars.json da srv (Rumiyo serveri manzili) yo'q: o'tkazib yuborildi")
        return
    todo = [(lid, q, key) for lid, q, key in jobs(data) if force or SRC.get(hs(key) + ".mp3") != "rumiyo" and not ("i" in q and os.path.exists(os.path.join(ROOT, "gv", hs(key) + ".mp3")))]
    todo.sort(key=lambda j: os.path.exists(os.path.join(ROOT, "gv", hs(j[2]) + ".mp3")))     # avval umuman ovozi yo'qlar
    print("kerak:", len(todo))
    made = bad = 0
    deadline = time.time() + 40 * 60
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
                    SRC[hs(key) + ".mp3"] = "rumiyo"
                    src_save(SRC)
                    made += 1
                    print("ok", lid, q, len(body))
                    break
            except Exception as e:
                print("xato", lid, q, type(e).__name__, str(e)[:80])
            time.sleep(10 * (attempt + 1))         # server uxlab yotgan bo'lsa uyg'onadi
        else:
            bad += 1
    print("yaratildi:", made, "qoldi:", bad + max(0, len(todo) - made - bad))


SRC = {}

if __name__ == "__main__":
    main()
