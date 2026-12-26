"""So'z darsi ovozlari: soz.json dagi har so'z uchun Edge-TTS mp3 -> sv/<id>.<til>.mp3 (bor bo'lsa o'tkazadi).
Til: SV_LANGS (masalan "ru,uz" yoki "en"). Vaqt tugasa yoki xato bo'lsa to'xtaydi; keyingi ishga tushishda davom etadi."""
import asyncio, json, os, sys, time, urllib.request

SRC = "https://raw.githubusercontent.com/shoxrux56/trener/26eb3ad7c59ffc3b47b6af934ea0b6d7730b1639/rasm/_sayt/soz.json"
VOICES = {"ru": "ru-RU-DariyaNeural", "en": "en-US-AriaNeural", "uz": "uz-UZ-MadinaNeural"}
LANGS = [x for x in os.getenv("SV_LANGS", "").split(",") if x in VOICES]
BUDGET = float(os.getenv("SV_MINUTES", "38")) * 60
RATE = os.getenv("SV_RATE", "-8%")
OUT = "sv"
t0 = time.time()


async def one(sem, text, fp, voice):
    if time.time() - t0 > BUDGET:
        return None
    async with sem:
        import edge_tts
        for k in range(3):
            try:
                buf = b""
                async for ch in edge_tts.Communicate(text, voice, rate=RATE).stream():
                    if ch["type"] == "audio":
                        buf += ch["data"]
                if len(buf) > 800:
                    with open(fp + ".tmp", "wb") as f:
                        f.write(buf)
                    os.replace(fp + ".tmp", fp)
                    return True
            except Exception:
                pass
            await asyncio.sleep(2 + 3 * k)
        return False


async def main():
    if not LANGS:
        sys.exit("SV_LANGS yo'q")
    words = json.loads(urllib.request.urlopen(SRC, timeout=60).read().decode("utf-8"))
    os.makedirs(OUT, exist_ok=True)
    sem = asyncio.Semaphore(6)
    jobs, have = [], 0
    for w in words:
        for lg in LANGS:
            t = str(w.get(lg) or "").strip()
            fp = "%s/%s.%s.mp3" % (OUT, w["id"], lg)
            if not t:
                continue
            if os.path.exists(fp) and os.path.getsize(fp) > 800:
                have += 1
                continue
            jobs.append((t, fp, VOICES[lg]))
    print("bor: %d, yozilishi kerak: %d" % (have, len(jobs)), flush=True)
    made = fail = 0
    for i in range(0, len(jobs), 60):
        if time.time() - t0 > BUDGET:
            break
        res = await asyncio.gather(*[one(sem, *j) for j in jobs[i:i + 60]])
        made += sum(1 for r in res if r)
        fail += sum(1 for r in res if r is False)
        print("yangi %d, xato %d" % (made, fail), flush=True)
    print("TUGADI: yangi %d, xato %d, qoldi ~%d" % (made, fail, max(0, len(jobs) - made)))


asyncio.run(main())
