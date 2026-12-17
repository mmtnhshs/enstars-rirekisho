#!/usr/bin/env python3
"""index.html・style.css・data.js・app.js を1つのHTMLにまとめる（Claude上のページ用）。
使い方: python3 tools/build_single.py 出力先.html"""
import re
import sys
from pathlib import Path

D = Path(__file__).resolve().parent.parent
h = (D / "index.html").read_text(encoding="utf-8")
# 検索エンジン向けの情報は公開ページだけに付ける。Claude上のページは短い名前のまま
h = re.sub(r"<title>.*?</title>", "<title>あんスタ履歴書メーカー</title>", h, count=1)
h = re.sub(r'    <link rel="canonical".*?</script>\n', "", h, count=1, flags=re.S)
h = h.replace('<link rel="stylesheet" href="style.css" />', "<style>\n" + (D / "style.css").read_text(encoding="utf-8") + "</style>")
h = h.replace('<script src="data.js"></script>', "<script>\n" + (D / "data.js").read_text(encoding="utf-8") + "</script>")
h = h.replace('<script src="app.js"></script>', "<script>\n" + (D / "app.js").read_text(encoding="utf-8") + "</script>")
assert 'src="app.js"' not in h and 'src="data.js"' not in h and 'href="style.css"' not in h
Path(sys.argv[1]).write_text(h, encoding="utf-8")
print(sys.argv[1], len(h))
