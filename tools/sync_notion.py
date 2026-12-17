#!/usr/bin/env python3
"""Notion「ES履歴書メーカー 収録データ一覧」の内容を data.js に反映する。

使い方:
  python3 tools/sync_notion.py --kind cos  --rows rows.json
  python3 tools/sync_notion.py --kind mv   --rows rows.json
  python3 tools/sync_notion.py --kind song --rows rows.json
  （--dry-run で data.js を書き換えずに差分だけ表示）

rows.json は Notion のデータベースの行の配列（Notion のプロパティ名がキー）。
  衣装: {"衣装名", "キャラ", "区分"}
  MV  : {"曲名", "歌唱", "区分"}
  曲  : {"曲名", "歌唱", "区分"}

方針:
  - Notion にあって data.js にない行は追加する
  - 既存の行は、MV・曲は「歌唱」と「区分」、衣装は「キャラ」（「ほか」で省略されていないとき）だけ更新する
  - 同じ曲が曲とMVの両方にあって、歌唱が「ユニット名」と「ユニット名（…）」「ユニット名 with …」で違うときは、
    長い方の表記に合わせて、区分はユニット名にする（Notion と違う値にしたものは報告の adjusted に出す）
  - data.js にあって Notion にない行は消さずに、報告だけする
  - 曲は、ソロ曲（歌唱がアイドル1人）を data.js に入れない（Notion の曲DBにはあってよい。報告の skipped に出す）
最後に結果を JSON で標準出力に出す。
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data.js"


def load_vars():
    js = (
        "const fs=require('fs');const vm=require('vm');const c={};vm.createContext(c);"
        f"vm.runInContext(fs.readFileSync({json.dumps(str(DATA))},'utf8')+"
        "';this.__o=JSON.stringify({CHG,UNITS,CATFIX:typeof CATFIX==\"undefined\"?{mv:{},song:{}}:CATFIX,"
        "SGRAW,SGX,MVRAW,COSRAW});',c);process.stdout.write(c.__o);"
    )
    return json.loads(subprocess.check_output(["node", "-e", js]))


def clean(s):
    return (s or "").strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kind", required=True, choices=["cos", "mv", "song"])
    ap.add_argument("--rows", required=True)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    rows = json.loads(Path(a.rows).read_text(encoding="utf-8"))
    V = load_vars()
    text = DATA.read_text(encoding="utf-8")
    units = V["UNITS"]
    catfix = {"mv": dict(V["CATFIX"].get("mv", {})), "song": dict(V["CATFIX"].get("song", {}))}

    # アイドル：下の名前（キー）とフルネーム → キー、ユニット
    key_of, unit_of, full_of = {}, {}, {}
    for u, s in V["CHG"]:
        for p in s.split(","):
            full, k = p.split(":")
            key_of[k] = k
            key_of[full] = k
            key_of[full.replace(" ", "")] = k
            unit_of[k] = u
            full_of[k] = full
    # 旧表記の名義をカタカナ名義へ
    for old, new in {"笑主": "エス", "冬芽": "ユメ", "神無": "カンナ", "萊香": "ライカ"}.items():
        key_of.setdefault(old, new)

    report = {"kind": a.kind, "added": [], "updated": [], "only_in_data": [], "warnings": [], "skipped": [], "adjusted": []}
    title_key = "衣装名" if a.kind == "cos" else "曲名"
    seen = []
    for r in rows:
        t = clean(r.get(title_key))
        if not t or t == title_key or clean(r.get("区分")) == "区分":
            continue  # 空行や、CSV取り込みで入った見出し行は飛ばす
        seen.append(t)

    def replace_template(name, new_body):
        nonlocal text
        m = re.search(r"const " + name + r" = `(.*?)`;", text, re.S)
        assert m, name
        text = text[: m.start(1)] + new_body + text[m.end(1) :]

    if a.kind == "cos":
        lines = V["COSRAW"].split("\n")
        idx = {l.split("|", 1)[0]: i for i, l in enumerate(lines)}
        for r in rows:
            t = clean(r.get("衣装名"))
            if not t or t == "衣装名" or clean(r.get("区分")) == "区分":
                continue
            raw = clean(r.get("キャラ"))
            truncated = "ほか" in raw
            if raw in ("全員", "ALL", "全員曲"):
                ids = ["ALL"]
            else:
                ids, bad = [], []
                for n in re.split(r"[・、,，\s]+", raw.replace("ほか", "")):
                    if not n:
                        continue
                    k = key_of.get(n)
                    (ids.append(k) if k and k not in ids else bad.append(n) if not k else None)
                if bad:
                    report["warnings"].append(f"衣装「{t}」のキャラで分からない名前: {'・'.join(bad)}")
            if t not in idx:
                if not ids:
                    report["warnings"].append(f"衣装「{t}」はキャラが分からないので追加していません")
                    continue
                lines.append(t + "|" + " ".join(ids))
                idx[t] = len(lines) - 1
                report["added"].append(f"{t}（{'・'.join(ids)}）")
            elif ids and not truncated:
                cur = lines[idx[t]].split("|", 1)[1].split()
                if cur != ids:
                    lines[idx[t]] = t + "|" + " ".join(ids)
                    report["updated"].append(f"{t}：キャラ {'・'.join(cur)} → {'・'.join(ids)}")
        report["only_in_data"] = [l.split("|", 1)[0] for l in lines if l.split("|", 1)[0] not in seen]
        replace_template("COSRAW", "\n".join(lines))

    else:
        is_mv = a.kind == "mv"

        def norm_cat(c):
            c = clean(c)
            if c in ("シャッフル・コラボ・その他", "シャッフル"):
                return "シャッフル"
            if c.startswith("ソロ"):
                return "ソロ"
            if c in ("全員", "全員曲"):
                return "全員"
            return c

        def auto_mv(u):
            if u in units:
                return u
            if re.search("ESオールスターズ|ドリームスターズ", u):
                return "全員"
            if re.fullmatch(r"(Adam|Eve)（Eden）", u):
                return "Eden"
            if u.replace(" ", "") in key_of and key_of[u.replace(" ", "")] in unit_of:
                return "ソロ"
            return "シャッフル"

        ent = [l.split(">", 1) for l in V["MVRAW"].split("\n")]
        sg = [l.split(">", 1) for l in V["SGRAW"].split("\n")]
        sgx = [p.split(">", 1) for p in V["SGX"].split("|")]

        def current(mv):
            if mv:
                return {t: (u, auto_mv(u)) for t, u in ent}
            d = {}
            for u, ts in sg:
                for t in ts.split("|"):
                    cat0 = "全員" if u == "全員曲" else ("Eden" if re.fullmatch(r"(Adam|Eve)（Eden）", u) else u)
                    d[t] = ("ESオールスターズ" if u == "全員曲" else u, cat0)
            for t, u in sgx:
                d[t] = (u, "シャッフル")
            return d

        cur = current(is_mv)
        # もう一方の一覧（曲ならMV、MVなら曲）。歌唱の表記と区分をそろえるのに使う
        other = current(not is_mv)
        other_fix = catfix["song" if is_mv else "mv"]

        def align(t, singer, cat):
            """曲とMVで歌唱の表記が違えば長い方に、区分はユニット名にそろえる"""
            if not singer or t not in other:
                return singer, cat
            o_singer, o_cat = other[t]
            o_cat = other_fix.get(t, o_cat)
            for u in units:
                forms = (u + "（", u + " with ")
                if not all(x == u or x.startswith(forms) for x in (singer, o_singer)):
                    continue
                # どちらも長い表記で、どちらの区分もユニット名でないもの（外部コラボなど）はそのまま
                if singer != o_singer or u in (cat, o_cat):
                    return max(singer, o_singer, key=len), u
            return singer, cat

        fixes = catfix["mv" if is_mv else "song"]
        for r in rows:
            t = clean(r.get("曲名"))
            if not t or t == "曲名" or clean(r.get("区分")) == "区分":
                continue
            singer = clean(r.get("歌唱"))
            cat = norm_cat(r.get("区分"))
            # 履歴書メーカーの「好きな曲」はソロ曲を含めない
            if not is_mv and (cat == "ソロ" or auto_mv(singer) == "ソロ"):
                report["skipped"].append(f"{t}（{singer}）：ソロ曲なので曲の一覧には入れません")
                continue
            aligned = align(t, singer, cat)
            if aligned != (singer, cat):
                report["adjusted"].append(f"{t}：Notionは {singer}／{cat} → {aligned[0]}／{aligned[1]}")
                singer, cat = aligned
            if t not in cur:
                if not singer:
                    report["warnings"].append(f"「{t}」は歌唱が空なので追加していません")
                    continue
                if is_mv:
                    ent.append([t, singer])
                    base = auto_mv(singer)
                elif cat == "全員" or (cat in units and singer == cat):
                    line_u = "全員曲" if cat == "全員" else cat
                    for row in sg:
                        if row[0] == line_u:
                            row[1] = row[1] + "|" + t
                            break
                    else:
                        sg.append([line_u, t])
                    base = cat
                else:
                    sgx.append([t, singer])
                    base = "シャッフル"
                report["added"].append(f"{t}（{singer}）")
            else:
                old_u, base = cur[t]
                if singer and singer != old_u and not (not is_mv and singer == "ESオールスターズ" and base == "全員"):
                    if is_mv:
                        for e in ent:
                            if e[0] == t:
                                e[1] = singer
                        base = auto_mv(singer)
                    else:
                        moved = False
                        for row in sg:
                            ts = row[1].split("|")
                            if t in ts:
                                ts.remove(t)
                                row[1] = "|".join(ts)
                                moved = True
                        if moved:
                            sgx.append([t, singer])
                            base = "シャッフル"
                        else:
                            for e in sgx:
                                if e[0] == t:
                                    e[1] = singer
                    report["updated"].append(f"{t}：歌唱 {old_u} → {singer}")
            # 区分：自動の区分と違えば CATFIX に入れ、同じなら外す
            want = cat if cat else base
            if want == "ソロ" and base == "ソロ":
                want = base
            new_fix = None
            if want != base and want not in ("ソロ",):
                new_fix = want if want != "全員" else None
                if want == "シャッフル":
                    new_fix = "シャッフル"
            if new_fix and fixes.get(t) != new_fix:
                report["updated"].append(f"{t}：区分 → {new_fix}")
                fixes[t] = new_fix
            elif not new_fix and t in fixes and want == base:
                report["updated"].append(f"{t}：区分の手動指定を解除")
                del fixes[t]
        if is_mv:
            report["only_in_data"] = [t for t, _ in ent if t not in seen]
            replace_template("MVRAW", "\n".join(">".join(e) for e in ent))
        else:
            allt = [t for _, ts in sg for t in ts.split("|")] + [t for t, _ in sgx]
            report["only_in_data"] = [t for t in allt if t not in seen]
            replace_template("SGRAW", "\n".join(">".join(e) for e in sg if e[1]))
            replace_template("SGX", "|".join(">".join(e) for e in sgx))

        m = re.search(r"const CATFIX = \{.*?\n\};\n?", text, re.S)
        block = (
            "const CATFIX = {\n"
            f"  mv: {json.dumps(catfix['mv'], ensure_ascii=False)},\n"
            f"  song: {json.dumps(catfix['song'], ensure_ascii=False)},\n"
            "};\n"
        )
        text = text[: m.start()] + block + text[m.end() :] if m else text + "\n" + block

    changed = bool(report["added"] or report["updated"])
    report["changed"] = changed
    if changed and not a.dry_run:
        DATA.write_text(text, encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
