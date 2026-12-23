"""全国の METAR・TAF を取得して wx.json を作る。出典: aviationweather.gov (NOAA/NWS)"""
import json, re, sys, time, urllib.request
from datetime import datetime, timezone
from pathlib import Path

API = "https://aviationweather.gov/api/data/"


def get(path):
    req = urllib.request.Request(API + path, headers={"User-Agent": "flight-weather-page/1.0"})
    with urllib.request.urlopen(req, timeout=60) as res:
        body = res.read()
    time.sleep(1)  # 配布元の制限(1分に100回)より十分に少なくする
    return json.loads(body) if body.strip() else []


# 対象の空港はページの一覧から読む(最後の数字が 0 の空港は通報なし)
html = Path(__file__).with_name("index.html").read_text(encoding="utf-8")
codes = re.findall(r'\["(\w{4})","[^"]*",[\d.]+,[\d.]+,"[^"]*",[12]\]', html)
if len(codes) < 50:
    sys.exit("空港の一覧が読めません")

metar, taf = {}, {}
for i in range(0, len(codes), 12):  # 1回の返答は最大400件なので分けて取る
    for x in get("metar?format=json&hours=12&ids=" + ",".join(codes[i:i + 12])):
        old = metar.get(x["icaoId"])
        if not old or x["obsTime"] >= old["t"]:
            metar[x["icaoId"]] = {"t": x["obsTime"], "raw": x["rawOb"]}
for x in get("taf?format=json&ids=" + ",".join(codes)):
    t = int(datetime.fromisoformat(x["issueTime"].replace("Z", "+00:00")).timestamp())
    old = taf.get(x["icaoId"])
    if not old or t >= old["t"]:
        taf[x["icaoId"]] = {"t": t, "raw": x["rawTAF"]}

# 取れた数が少なすぎるときは失敗にして、前のファイルを残す
if len(metar) < 30 or len(taf) < 10:
    sys.exit(f"取得できた数が少なすぎます: METAR {len(metar)} / TAF {len(taf)}")

out = Path(sys.argv[1] if len(sys.argv) > 1 else "wx.json")
out.parent.mkdir(parents=True, exist_ok=True)
data = {"fetched": int(datetime.now(timezone.utc).timestamp()), "metar": metar, "taf": taf}
out.write_text(json.dumps(data, separators=(",", ":")), encoding="utf-8")
print(f"METAR {len(metar)} / TAF {len(taf)}")
