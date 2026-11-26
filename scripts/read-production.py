"""Read-only inventory. Results go to stdout; production is never changed."""
import csv
import hashlib
import json
import re
import sys
from pathlib import Path

source_id = sys.argv[1] if len(sys.argv) >= 2 else ""
if not re.fullmatch(r"I-\d{3,}", source_id):
    raise SystemExit("Bitte eine stabile Produktions-ID angeben, zum Beispiel I-029.")
root = Path(__file__).resolve().parents[2]
with (root / "katalog/pipeline.csv").open(encoding="utf-8-sig", newline="") as handle:
    row = next((r for r in csv.DictReader(handle, delimiter=";") if r["id"] == source_id), None)
if row is None:
    raise SystemExit("Produktions-ID nicht gefunden.")
metadata = {k: row.get(k, "") for k in ["nr", "titel", "status", "typ", "eltern", "ordner", "hook"]}
if "--metadata-only" in sys.argv:
    print(json.dumps({"sourceId": source_id, "production": metadata, "sourceAvailable": None, "files": [], "sourcesNotRead": True}, ensure_ascii=False))
    raise SystemExit(0)
folder = root / "videos" / ("langform" if row["typ"] == "langform" else "shorts") / row["ordner"]
files = []
names = ["sprechertext.txt", "storyboard.md", "pruefung.md", "veroeffentlichung.md", "briefing.md", "links.md", "lizenz-belege.md", "ausdruck-info.md"]
if row["ordner"] and folder.is_dir():
    for name in names:
        file = folder / name
        if file.is_file():
            data = file.read_bytes()
            text = data.decode("utf-8", errors="replace")
            files.append({"file": str(file.relative_to(root)), "sha256": hashlib.sha256(data).hexdigest(), "characters": len(text), "excerpt": text[:1600]})
print(json.dumps({"sourceId": source_id, "production": metadata, "sourceAvailable": bool(row["ordner"] and folder.is_dir()), "files": files}, ensure_ascii=False))
