#!/usr/bin/env python3
"""Count explanatory words in approved/published Techipedia JSON entries."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENTRY_DIR = ROOT / "data" / "entries"
INCLUDED_FIELDS = ("term", "definition", "explanation", "howItWorks")
STATUSES = {"approved", "published"}
WORD_RE = re.compile(r"(?u)\\b[\\w]+(?:[’'-][\\w]+)*\\b")

def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, list):
        for item in value:
            yield from strings(item)
    elif isinstance(value, dict):
        for item in value.values():
            yield from strings(item)

def main():
    total = 0
    entries = 0
    for path in sorted(ENTRY_DIR.rglob("*.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        records = data if isinstance(data, list) else [data]
        for entry in records:
            if entry.get("status") not in STATUSES:
                continue
            entries += 1
            chunks = [entry.get(field, "") for field in INCLUDED_FIELDS]
            chunks += [entry.get("examples", []), entry.get("useCases", [])]
            total += sum(len(WORD_RE.findall(s)) for s in strings(chunks))
    print(f"Approved/published entries: {entries}")
    print(f"Counted explanatory words: {total:,}")
    print(f"Remaining to 100,000: {max(0, 100000-total):,}")

if __name__ == "__main__":
    main()
