/* ES履歴書メーカー 動作 */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  /* 画面下に短いお知らせを出す */
  let toastT;
  const notice = (msg) => {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("on"), 3200);
  };
  const nk = (s) =>
    String(s || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+/g, "");
  const pad = (n) => String(n).padStart(2, "0");
  const D = new Date(),
    NOW = `${D.getFullYear()}-${pad(D.getMonth() + 1)}`;
  const TODAY = `${D.getFullYear()}年${D.getMonth() + 1}月${D.getDate()}日現在`;

  /* ---- アイドル ---- */
  const CH = {};
  const GROUPS = CHG.map(([u, s]) => ({
    u,
    m: s.split(",").map((x) => {
      const [f, k] = x.split(":");
      CH[k] = { f, u, k };
      return k;
    }),
  }));

  /* ---- 公演 ---- */
  const LIVES = LIVE_RAW.map(([id, c, t, d, x]) => ({ id, c, t, d, x: !!x }));

  /* ---- アプリイベント（!!）: 開始日|名前|☆5アイドル|ユニット ---- */
  const EVS = EVRAW.split("\n").map((l, i) => {
    const [d, n, ids, us] = l.split("|");
    const id = ids ? ids.split(" ").filter(Boolean) : [];
    const u = new Set(us ? us.split(",") : []);
    id.forEach((k) => CH[k] && u.add(CH[k].u));
    return { i, k: "e" + i, d, ym: d.slice(0, 7), n, ids: id, us: [...u], s: nk(n) };
  });
  const EVM = Object.fromEntries(EVS.map((e) => [e.k, e]));

  /* ---- 楽曲 ---- */
  const SONGS = [];
  SGRAW.split("\n").forEach((l) => {
    const [u, ts] = l.split(">");
    // 全員曲はMVと同じく「ESオールスターズ」と表記する
    ts.split("|").forEach((t) => SONGS.push(u === "全員曲" ? { t, u: "ESオールスターズ", all: 1 } : { t, u }));
  });
  SGX.split("|").forEach((p) => {
    const [t, u] = p.split(">");
    SONGS.push({ t, u, x: 1 });
  });
  SONGS.forEach((s) => (s.s = nk(s.t + " " + s.u)));
  // 区分の手動指定
  const applyFix = (s, f) => {
    if (!f) return;
    if (f === "シャッフル") {
      s.x = 1;
      s.shuf = 1;
    } else {
      s.fix = f;
      s.x = 0;
    }
  };
  SONGS.forEach((s) => applyFix(s, CATFIX.song[s.t]));
  /* 並び順：全員 → ユニット（公式サイト順）→ シャッフル・コラボ → ソロ。各グループ内は新しい順 */
  const URANK = (u) => {
    const i = UNITS.indexOf(u);
    if (i >= 0) return i;
    const m = /^(Adam|Eve)（Eden）$/.test(u || "");
    return m ? UNITS.indexOf("Eden") : -9;
  };
  const GL = (r) =>
    r === -3
      ? "メインストーリー"
      : r === -2
        ? "追憶"
        : r === -1
          ? "全員"
          : r === 100
            ? "シャッフル・コラボ・その他"
            : r >= 200
              ? "ソロ（" + UNITS[r - 200] + "）"
              : UNITS[r];
  function ordr(arr, rk) {
    arr.forEach((s, i) => {
      s._i = i;
      s._r = rk(s);
      s.g = GL(s._r);
    });
    arr.sort((a, b) => a._r - b._r || b._i - a._i);
    return arr;
  }
  ordr(SONGS, (s) =>
    s.fix ? URANK(s.fix) : s.shuf ? 100 : s.all ? -1 : s.x ? 100 : URANK(s.u) >= 0 ? URANK(s.u) : 100,
  );

  /* ---- MV（楽曲当てゲームの収録データより、MVのある曲） ---- */
  /* ストーリー：メインストーリー → 追憶 → イベントストーリー（新しい順）。イベント従事歴と同じ並び */
  const STORIES = [
    ...STRAW.split("\n").map((l) => {
      const [t, c] = l.split("|");
      return { t, u: c, cat: c, s: nk(t), g: c === "追憶" ? "追憶" : "メインストーリー" };
    }),
    ...EVS.slice()
      .reverse()
      .map((e) => ({
        t: e.n,
        // 小さい表記はイベント従事歴と同じ（☆5のアイドル、いなければユニット）
        u: e.ids.length ? "☆5 " + e.ids.join("・") : e.us.join("・"),
        d: e.d.replace(/-/g, "."),
        ym: e.ym,
        cat: "イベント",
        us: e.us,
        ids: e.ids,
        s: e.s,
        g: "イベントストーリー",
      })),
  ];
  STORIES.sort(
    (a, b) =>
      (a.cat === "メインストーリー" ? 0 : a.cat === "追憶" ? 1 : 2) -
      (b.cat === "メインストーリー" ? 0 : b.cat === "追憶" ? 1 : 2),
  );
  /* ---- ☆5カード・衣装（Music攻略wikiより） ---- */
  const FK = {};
  Object.values(CH).forEach((c) => (FK[c.f] = c.k));
  const CARDS = CARDRAW.split("\n").map((l) => {
    const [d, t, f] = l.split("|");
    const k = FK[f] || "";
    return {
      t: `［${t}］${f}`,
      u: "",
      d: `20${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4, 6)}`,
      ids: k ? [k] : [],
      s: nk(t + f),
    };
  });
  const COSS = COSRAW.split("\n").map((l) => {
    const [t, m] = l.split("|");
    const all = m === "ALL";
    const ids = all ? [] : m.split(" ");
    const u = all ? "全員" : ids.length > 6 ? ids.slice(0, 6).join("・") + " ほか" : ids.join("・");
    return { t, u, ids, all, s: nk(t + " " + u) };
  });
  const SOLO = new Set(Object.values(CH).map((c) => c.f.replace(/\s/g, "")));
  const MVS = MVRAW.split("\n").map((l) => {
    const [t, u] = l.split(">");
    const x = !UNITS.includes(u) && u !== "ESオールスターズ" && !/^(Adam|Eve)（Eden）$/.test(u);
    const m = { t, u, x, solo: SOLO.has(u.replace(/\s/g, "")), s: nk(t + " " + u) };
    applyFix(m, CATFIX.mv[t]);
    return m;
  });
  const SOLOU = {};
  Object.values(CH).forEach((c) => (SOLOU[c.f.replace(/\s/g, "")] = c.u));
  ordr(MVS, (s) =>
    s.fix
      ? URANK(s.fix)
      : s.shuf
        ? 100
        : /ESオールスターズ|ドリームスターズ/.test(s.u)
          ? -1
          : s.solo
            ? 200 + Math.max(0, UNITS.indexOf(SOLOU[s.u.replace(/\s/g, "")]))
            : URANK(s.u) >= 0
              ? URANK(s.u)
              : 100,
  );
  ordr(CARDS, (s) => {
    const k = s.ids[0];
    return k && CH[k] && UNITS.indexOf(CH[k].u) >= 0 ? UNITS.indexOf(CH[k].u) : 100;
  });
  const CHORD = {};
  GROUPS.forEach((g) => g.m.forEach((k, j) => (CHORD[k] = j)));
  COSS.forEach((s, i) => {
    s._i = i;
    s._c = s.ids.length === 1 && CHORD[s.ids[0]] != null ? CHORD[s.ids[0]] : 0;
    const us = [...new Set(s.ids.map((k) => CH[k] && CH[k].u))];
    const ui = us.length === 1 ? UNITS.indexOf(us[0]) : -1;
    if (s.all) {
      s._p = 3;
      s._u = 0;
      s.g = "全員";
    } else if (s.ids.length === 1) {
      s._p = 0;
      s._u = ui < 0 ? 99 : ui;
      s.g = "1人（" + (ui < 0 ? (CH[s.ids[0]] ? CH[s.ids[0]].u : "その他") : UNITS[ui]) + "）";
    } else if (ui >= 0) {
      s._p = 1;
      s._u = ui;
      s.g = "ユニット（" + UNITS[ui] + "）";
    } else {
      s._p = 2;
      s._u = 0;
      s.g = "複数ユニット・シャッフル";
    }
  });
  COSS.sort((a, b) => a._p - b._p || a._u - b._u || a._c - b._c || b._i - a._i);

  /* ---- 状態 ---- */
  const colOf = () => S.col || (S.top && CH[S.top] && UCOL[CH[S.top].u] ? UCOL[CH[S.top].u][0] : "#962828");
  const blank = () => ({
    nm: "",
    ac: "",
    accts: [],
    ph: "",
    col: "",
    top: "",
    others: [],
    units: [],
    inst: "",
    hama: "",
    lives: [],
    lc: [],
    evs: [],
    songs: [],
    mvs: [],
    sts: [],
    msg: "",
    why: "",
    ver: "",
    plh: "",
    plm: "",
    dotan: "",
    nui: "",
    acs: "",
    fam: "",
    lic: [],
    cos: [],
    card: [],
    offCats: [],
    topTxt: "",
    othersF: [],
    unitsF: [],
    lay: "auto",
  });
  /* 保存データを読み込み、型や件数がおかしいものは初期値に戻す */
  const LIMITS = { accts: 4, songs: 10, mvs: 10, sts: 10, cos: 6, card: 6, lic: 12 };
  function sanitize(v) {
    const b = blank();
    if (!v || typeof v !== "object" || Array.isArray(v)) return b;
    const out = b;
    for (const k of Object.keys(b)) {
      if (!(k in v)) continue;
      const d = b[k],
        x = v[k];
      if (Array.isArray(d)) out[k] = Array.isArray(x) ? x : d;
      else out[k] = typeof x === "string" ? x : d;
    }
    const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
    const str = (s) => (typeof s === "string" ? s : "");
    // 旧形式（連絡先が1つだけの ac）からの移行
    if (!out.accts.length && out.ac) out.accts = [{ sv: "X", id: out.ac }];
    out.accts = out.accts.filter(isObj).map((a) => ({ sv: str(a.sv) || "X", id: str(a.id) }));
    for (const k of ["others", "units", "lives", "offCats", "othersF", "unitsF"])
      out[k] = out[k].filter((s) => typeof s === "string");
    out.lc = out.lc
      .filter(isObj)
      .map((c) => ({ n: str(c.n), d: str(c.d) }))
      .filter((c) => c.n);
    out.evs = out.evs
      .filter((e) => isObj(e) && typeof e.k === "string")
      .map((e) => (e.k.startsWith("c") ? { k: e.k, name: str(e.name), d: str(e.d) } : { k: e.k }));
    out.lic = out.lic
      .filter(isObj)
      .map((l) => ({ t: str(l.t), d: str(l.d) }))
      .filter((l) => l.t);
    for (const k of ["songs", "mvs", "sts", "cos", "card"])
      out[k] = out[k]
        .filter((s) => isObj(s) && typeof s.t === "string" && s.t)
        .map((s) =>
          Object.assign(
            { t: s.t, u: str(s.u) },
            typeof s.img === "string" && s.img.startsWith("data:image/") ? { img: s.img } : {},
          ),
        );
    for (const [k, n] of Object.entries(LIMITS)) out[k] = out[k].slice(0, n);
    if (out.ph && !out.ph.startsWith("data:image/")) out.ph = "";
    if (!["auto", "tate", "yoko"].includes(out.lay)) out.lay = "auto";
    return out;
  }
  let S = blank();
  try {
    S = sanitize(JSON.parse(localStorage.getItem("esRireki1") || "null"));
  } catch (e) {
    S = blank();
  }
  /* 初期化の途中で止まっても「すべて消して最初から」だけは使えるようにする */
  $("#rst").onclick = () => {
    try {
      localStorage.removeItem("esRireki1");
    } catch (e) {}
    location.reload();
  };
  let svT;
  const save = () => {
    clearTimeout(svT);
    svT = setTimeout(() => {
      try {
        localStorage.setItem("esRireki1", JSON.stringify(S));
      } catch (e) {
        try {
          const strip = (a) => a.map((m) => ({ t: m.t, u: m.u }));
          const c = Object.assign({}, S, { ph: "", mvs: strip(S.mvs), cos: strip(S.cos), card: strip(S.card) });
          localStorage.setItem("esRireki1", JSON.stringify(c));
          if (!save.warned) {
            save.warned = true;
            notice("保存容量がいっぱいのため、写真とスクショは保存されません（画面上には残っています）。");
          }
        } catch (_) {
          notice("ブラウザに保存できませんでした。");
        }
      }
    }, 300);
  };

  /* ---- 年月ピッカー ---- */
  const YEARS = [];
  for (let y = D.getFullYear(); y >= 2015; y--) YEARS.push(y);
  function ym(host, val, onch) {
    const [y, m] = (val || "").split("-");
    host.innerHTML = `<select aria-label="年"><option value="">年</option>${YEARS.map((v) => `<option ${+y === v ? "selected" : ""}>${v}</option>`).join("")}</select><select aria-label="月"><option value="">月</option>${[...Array(12)].map((_, i) => `<option value="${i + 1}" ${+m === i + 1 ? "selected" : ""}>${i + 1}月</option>`).join("")}</select><button class="x ymx" type="button" aria-label="年月を消す" title="年月を消す">×</button><small class="ymh" hidden>月も選んでください</small>`;
    const [a, b] = host.querySelectorAll("select");
    const x = host.querySelector(".ymx"),
      hint = host.querySelector(".ymh");
    // 年と月の両方がそろったときだけ値にする（年だけでは1月扱いにしない）
    const val2 = () => (a.value && b.value ? `${a.value}-${pad(b.value)}` : "");
    const f = () => {
      hint.hidden = !(a.value && !b.value);
      x.hidden = !a.value && !b.value;
      onch(val2());
    };
    a.onchange = f;
    b.onchange = f;
    x.onclick = () => {
      host.clear();
      f();
    };
    x.hidden = !y && !m;
    host.get = val2;
    host.clear = () => {
      a.value = "";
      b.value = "";
      hint.hidden = true;
      x.hidden = true;
    };
  }
  const fmtYM = (v) => {
    if (!v) return "";
    const [y, m] = v.split("-");
    return `${y}年${+m}月`;
  };

  /* ---- プロフィール ---- */
  $("#nm").value = S.nm;
  $("#msg").value = S.msg;
  $("#nm").oninput = (e) => {
    S.nm = e.target.value;
    upd();
  };
  const SVS = ["X", "Instagram", "TikTok", "Threads", "Bluesky", "YouTube", "pixiv", "その他"];
  const drawAc = () => {
    $("#accts").innerHTML = S.accts
      .map(
        (a, i) =>
          `<div class="acr"><select data-as="${i}" aria-label="サービス">${SVS.map((v) => `<option ${a.sv === v ? "selected" : ""}>${v}</option>`).join("")}</select><input type="text" data-ai="${i}" aria-label="アカウント名" maxlength="30" value="${esc(a.id)}" placeholder="例：@enstars_ss"><button class="x" type="button" data-ax="${i}" aria-label="削除">×</button></div>`,
      )
      .join("");
  };
  $("#acadd").onclick = () => {
    if (S.accts.length >= 4) return notice("連絡先は4つまでです。");
    if (S.accts.length < 4) {
      S.accts.push({ sv: S.accts.length ? "Instagram" : "X", id: "" });
      drawAc();
      upd();
    }
  };
  $("#accts").addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.ai != null) {
      S.accts[+t.dataset.ai].id = t.value;
      upd();
    }
  });
  $("#accts").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.as != null) {
      S.accts[+t.dataset.as].sv = t.value;
      upd();
    }
  });
  $("#accts").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ax]");
    if (b) {
      S.accts.splice(+b.dataset.ax, 1);
      drawAc();
      upd();
    }
  });
  if (!S.accts.length) S.accts = [{ sv: "X", id: "" }];
  drawAc();
  $("#msg").oninput = (e) => {
    S.msg = e.target.value;
    upd();
  };
  if (["#ffd7a0", "#f0b05a", "#e4ae66", "#d89a64"].includes(S.col)) S.col = UCOL.fine[0]; // 以前のfineの色を選んでいた人は新しい色へ
  if (S.col === "#a3ea34") S.col = UCOL.Switch[0]; // 以前のSwitchの色も同じく
  if (["#ffd400", "#d6a800"].includes(S.col)) S.col = UCOL["Crazy:B"][0];
  if (S.col && !Object.values(UCOL).some((c) => c[0] === S.col)) S.col = "";
  const drawSw = () => {
    const cur = colOf();
    $("#sw").innerHTML = Object.entries(UCOL)
      .map(
        ([u, c]) =>
          `<button type="button" class="swd" data-c="${c[0]}" title="${esc(u)}" aria-label="${esc(u)}" aria-pressed="${cur === c[0]}" style="background:${c[0]}"></button>`,
      )
      .join("");
  };
  drawSw();
  $("#sw").onclick = (e) => {
    const b = e.target.closest("[data-c]");
    if (!b) return;
    S.col = b.dataset.c;
    drawSw();
    upd();
  };
  /* ---- 画像のトリミング（ドラッグで移動、2本指ピンチ・ホイール・スライダーで拡大） ---- */
  const CROP = (() => {
    const m = $("#crp"),
      fr = $("#crpf"),
      im = $("#crpi"),
      zr = $("#crpz"),
      rr = $("#crpa");
    const ZMAX = 5;
    // st.cx, st.cy：写真の中心（枠の左上からの位置）、st.z：倍率、st.a：回転（度）
    let st = null;
    const pts = new Map();
    let pinch = null;
    const fit = () => {
      const r = fr.getBoundingClientRect();
      return { FW: r.width, FH: r.height };
    };
    const base = () => Math.max(st.FW / st.w, st.FH / st.h);
    // 縮小は写真全体が枠に収まるところまで（余白は白）
    const zmin = () => Math.min(1, Math.min(st.FW / st.w, st.FH / st.h) / base());
    // 回転した写真を囲む長方形の幅・高さ
    const box = () => {
      const s = base() * st.z,
        t = (st.a * Math.PI) / 180,
        c = Math.abs(Math.cos(t)),
        n = Math.abs(Math.sin(t));
      return { bw: st.w * s * c + st.h * s * n, bh: st.w * s * n + st.h * s * c };
    };
    // はみ出す向きは枠を埋めるように、収まる向きは枠の中だけで動かせる
    const lim = (v, room) => Math.min(Math.max(0, room), Math.max(Math.min(0, room), v));
    const clamp = () => {
      const { bw, bh } = box();
      st.cx = lim(st.cx - bw / 2, st.FW - bw) + bw / 2;
      st.cy = lim(st.cy - bh / 2, st.FH - bh) + bh / 2;
    };
    const paint = () => {
      clamp();
      im.style.transform = `translate(${st.cx}px,${st.cy}px) rotate(${st.a}deg) scale(${base() * st.z}) translate(${-st.w / 2}px,${-st.h / 2}px)`;
      zr.min = String(zmin());
      zr.value = String(st.z);
      rr.value = String(st.a);
      $("#crpav").textContent = `${st.a}°`;
    };
    // 枠内の点 (px,py) を中心に倍率を z にする
    const zoomAt = (z, px, py) => {
      z = Math.min(ZMAX, Math.max(zmin(), z));
      const k = z / st.z;
      st.cx = px + (st.cx - px) * k;
      st.cy = py + (st.cy - py) * k;
      st.z = z;
      paint();
    };
    const local = (e) => {
      const r = fr.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const pinchInfo = () => {
      const [a, b] = [...pts.values()];
      return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    };
    fr.addEventListener("pointerdown", (e) => {
      if (!st) return;
      e.preventDefault();
      try {
        fr.setPointerCapture(e.pointerId);
      } catch (_) {}
      pts.set(e.pointerId, local(e));
      pinch = pts.size === 2 ? pinchInfo() : null;
    });
    fr.addEventListener("pointermove", (e) => {
      if (!st || !pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId),
        cur = local(e);
      pts.set(e.pointerId, cur);
      if (pts.size >= 2 && pinch) {
        // 2本指は拡大・縮小と移動だけ（回転はしない）
        const p = pinchInfo();
        zoomAt(st.z * (p.d / pinch.d), pinch.x, pinch.y);
        st.cx += p.x - pinch.x;
        st.cy += p.y - pinch.y;
        paint();
        pinch = p;
      } else if (pts.size === 1) {
        st.cx += cur.x - prev.x;
        st.cy += cur.y - prev.y;
        paint();
      }
    });
    const up = (e) => {
      pts.delete(e.pointerId);
      pinch = pts.size === 2 ? pinchInfo() : null;
    };
    fr.addEventListener("pointerup", up);
    fr.addEventListener("pointercancel", up);
    fr.addEventListener(
      "wheel",
      (e) => {
        if (!st) return;
        e.preventDefault();
        const p = local(e);
        zoomAt(st.z * Math.exp(-e.deltaY / 400), p.x, p.y);
      },
      { passive: false },
    );
    // iOS Safari のページ拡大・回転を止める
    fr.addEventListener("gesturestart", (e) => e.preventDefault());
    zr.oninput = () => st && zoomAt(+zr.value, st.FW / 2, st.FH / 2);
    $("#crpzm").onclick = () => st && zoomAt(st.z / 1.15, st.FW / 2, st.FH / 2);
    $("#crpzp").onclick = () => st && zoomAt(st.z * 1.15, st.FW / 2, st.FH / 2);
    const rotTo = (a) => {
      if (!st) return;
      st.a = Math.max(-180, Math.min(180, Math.round(a)));
      paint();
    };
    rr.oninput = () => rotTo(+rr.value);
    $("#crpam").onclick = () => st && rotTo(st.a - 1);
    $("#crpap").onclick = () => st && rotTo(st.a + 1);
    const close = (url) => {
      m.classList.remove("on");
      im.removeAttribute("src");
      pts.clear();
      pinch = null;
      const cb = st && st.cb;
      st = null;
      if (cb) cb(url);
    };
    $("#crpok").onclick = () => {
      if (!st) return;
      const c = document.createElement("canvas");
      c.width = st.OW;
      c.height = st.OH;
      const g = c.getContext("2d"),
        k = st.OW / st.FW,
        s = base() * st.z;
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
      g.imageSmoothingQuality = "high";
      g.translate(st.cx * k, st.cy * k);
      g.rotate((st.a * Math.PI) / 180);
      g.scale(s * k, s * k);
      g.drawImage(im, -st.w / 2, -st.h / 2, st.w, st.h);
      close(c.toDataURL("image/jpeg", st.q));
    };
    $("#crpno").onclick = () => close(null);
    $("#crprs").onclick = () => {
      if (!st) return;
      st.z = 1;
      st.a = 0;
      st.cx = st.FW / 2;
      st.cy = st.FH / 2;
      paint();
    };
    m.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close(null);
    });
    window.addEventListener("resize", () => {
      if (!st) return;
      const { FW, FH } = fit(),
        k = FW / st.FW;
      st.cx *= k;
      st.cy *= k;
      st.FW = FW;
      st.FH = FH;
      paint();
    });
    // file を aw:ah の比率で切り抜き、幅 OW の JPEG にして cb(dataURL) を呼ぶ。キャンセル時は cb(null)
    return (file, aw, ah, OW, q, cb) => {
      const rd = new FileReader();
      rd.onload = () => {
        im.onload = () => {
          im.onload = null;
          fr.style.aspectRatio = `${aw}/${ah}`;
          $("#crpr").textContent = `縦横比 ${aw}：${ah}`;
          m.classList.add("on");
          const { FW, FH } = fit();
          st = {
            w: im.naturalWidth,
            h: im.naturalHeight,
            FW,
            FH,
            z: 1,
            a: 0,
            cx: 0,
            cy: 0,
            OW,
            OH: Math.round((OW * ah) / aw),
            q,
            cb,
          };
          im.style.width = st.w + "px";
          im.style.height = st.h + "px";
          $("#crprs").onclick();
          $("#crpok").focus();
        };
        im.src = rd.result;
      };
      rd.readAsDataURL(file);
    };
  })();
  $("#ph").onchange = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    CROP(f, 3, 4, 600, 0.88, (u) => {
      if (!u) return;
      S.ph = u;
      showPh();
      upd();
    });
  };
  // 写真の状態（ファイル欄は使い終わるとすぐ空にするので、自前で表示する）
  function showPh() {
    $("#phs").textContent = S.ph ? "設定済み" : "未設定";
    $("#phx").hidden = !S.ph;
  }
  showPh();
  $("#phx").onclick = () => {
    S.ph = "";
    $("#ph").value = "";
    showPh();
    upd();
  };

  /* ---- 推し ---- */
  $("#top").innerHTML =
    '<option value="">選んでください</option><option value="__all" ' +
    (S.top === "__all" ? "selected" : "") +
    '>みんな大好き</option><option value="__free" ' +
    (S.top === "__free" ? "selected" : "") +
    ">自由に入力する</option>" +
    GROUPS.map(
      (g) =>
        `<optgroup label="${esc(g.u)}">${g.m.map((k) => `<option value="${esc(k)}" ${S.top === k ? "selected" : ""}>${esc(CH[k].f)}</option>`).join("")}</optgroup>`,
    ).join("");
  const showTopF = () => {
    $("#topf").style.display = S.top === "__free" ? "" : "none";
    $("#topf").value = S.topTxt || "";
  };
  showTopF();
  $("#topf").oninput = (e) => {
    S.topTxt = e.target.value;
    upd();
  };
  $("#top").onchange = (e) => {
    S.top = e.target.value;
    showTopF();
    if (S.top === "__free") $("#topf").focus();
    setTimeout(drawSw);
    S.others = S.others.filter((k) => k !== S.top);
    drawOthers();
    upd();
    drawEvList();
  };
  function drawOthers() {
    $("#others").innerHTML = GROUPS.map(
      (g) =>
        `<div class="grp">${esc(g.u)}</div><div class="chips">${g.m
          .filter((k) => k !== S.top)
          .map(
            (k) =>
              `<button type="button" class="chip" data-o="${esc(k)}" aria-pressed="${S.others.includes(k)}">${esc(CH[k].f)}</button>`,
          )
          .join("")}</div>`,
    ).join("");
  }
  drawOthers();
  function drawUF() {
    $("#ufl").innerHTML = S.unitsF
      .map(
        (t, i) =>
          `<button type="button" class="chip" aria-pressed="true" data-ufx="${i}" aria-label="${esc(t)}を外す">${esc(t)} ×</button>`,
      )
      .join("");
  }
  drawUF();
  const addUF = () => {
    const v = $("#ufn").value.trim();
    if (!v || S.unitsF.includes(v)) return;
    S.unitsF.push(v);
    $("#ufn").value = "";
    drawUF();
    upd();
  };
  $("#ufa").onclick = addUF;
  $("#ufn").onkeydown = (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      addUF();
    }
  };
  $("#ufl").onclick = (e) => {
    const b = e.target.closest("[data-ufx]");
    if (!b) return;
    S.unitsF.splice(+b.dataset.ufx, 1);
    drawUF();
    upd();
  };
  function drawOF() {
    $("#ofl").innerHTML = S.othersF
      .map(
        (t, i) =>
          `<button type="button" class="chip" aria-pressed="true" data-ofx="${i}" aria-label="${esc(t)}を外す">${esc(t)} ×</button>`,
      )
      .join("");
  }
  drawOF();
  const addOF = () => {
    const v = $("#ofn").value.trim();
    if (!v || S.othersF.includes(v)) return;
    S.othersF.push(v);
    $("#ofn").value = "";
    drawOF();
    upd();
  };
  $("#ofa").onclick = addOF;
  $("#ofn").onkeydown = (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      addOF();
    }
  };
  $("#ofl").onclick = (e) => {
    const b = e.target.closest("[data-ofx]");
    if (!b) return;
    S.othersF.splice(+b.dataset.ofx, 1);
    drawOF();
    upd();
  };
  $("#others").onclick = (e) => {
    const b = e.target.closest("[data-o]");
    if (!b) return;
    const k = b.dataset.o;
    S.others = S.others.includes(k) ? S.others.filter((x) => x !== k) : [...S.others, k];
    b.setAttribute("aria-pressed", S.others.includes(k));
    upd();
  };
  $("#units").innerHTML = UNITS.map(
    (u) =>
      `<button type="button" class="chip" data-u="${esc(u)}" aria-pressed="${S.units.includes(u)}">${esc(u)}</button>`,
  ).join("");
  $("#units").onclick = (e) => {
    const b = e.target.closest("[data-u]");
    if (!b) return;
    const u = b.dataset.u;
    S.units = S.units.includes(u) ? S.units.filter((x) => x !== u) : [...S.units, u];
    b.setAttribute("aria-pressed", S.units.includes(u));
    upd();
  };

  /* ---- 沿革 ---- */
  ym($("#inst"), S.inst, (v) => {
    S.inst = v;
    upd();
  });
  ym($("#hama"), S.hama, (v) => {
    S.hama = v;
    drawLives();
    upd();
    drawEvList();
  });

  /* ---- 参戦 ---- */
  const nextYM = (v) => {
    if (!v) return "";
    let [y, m] = v.split("-").map(Number);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
    return `${y}-${pad(m)}`;
  };
  function liveStat() {
    const from = S.hama ? nextYM(S.hama) : "0000";
    const pool = LIVES.filter((l) => !l.x && !S.offCats.includes(l.c) && l.d >= from && l.d <= NOW);
    const cats = {};
    CATS.forEach((c) => (cats[c] = { a: 0, t: 0 }));
    let a = 0;
    pool.forEach((l) => {
      const h = S.lives.includes(l.id);
      cats[l.c].t++;
      if (h) {
        a++;
        cats[l.c].a++;
      }
    });
    let t = pool.length;
    // 日付のない自由追加の公演は、ハマった時期が未入力（全期間）のときだけ数える
    S.lc.forEach((c) => {
      if (c.d ? c.d >= from && c.d <= NOW : !S.hama) {
        a++;
        t++;
      }
    });
    return { a, t, p: t ? Math.round((a / t) * 100) : 0, cats };
  }
  const LORD = LIVES.map((l, i) => ({ l, i }))
    .sort((a, b) => CATS.indexOf(a.l.c) - CATS.indexOf(b.l.c) || (a.l.d < b.l.d ? 1 : a.l.d > b.l.d ? -1 : b.i - a.i))
    .map((x) => x.l);
  const ldt = (d) => d.replace("-", ".").replace(".0", ".");
  function drawLives() {
    $("#lcat").innerHTML = CATS.map(
      (c) =>
        `<button type="button" class="chip" data-cat="${c}" aria-pressed="${!S.offCats.includes(c)}">${c}</button>`,
    ).join("");
    const sel = $("#lu").value;
    $("#lu").innerHTML =
      '<option value="">カテゴリ（すべて）</option>' +
      CATS.filter((c) => !S.offCats.includes(c))
        .map((c) => `<option ${sel === c ? "selected" : ""}>${c}</option>`)
        .join("");
    const q = nk($("#lq").value),
      u = $("#lu").value;
    const r = LORD.filter(
      (l) => !l.x && !S.offCats.includes(l.c) && (!u || l.c === u) && (!q || nk(l.c + l.t).includes(q)),
    );
    $("#lcnt").textContent = `${r.length}件`;
    $("#llist").innerHTML = r.length
      ? r
          .map((l, i, a) => {
            const hd = i === 0 || a[i - 1].c !== l.c ? `<div class="lg">${esc(l.c)}</div>` : "";
            const on = S.lives.includes(l.id);
            return (
              hd +
              `<div class="it"><div class="nm">${esc(l.t)}<small>${ldt(l.d)}${l.d > NOW ? "　予定" : ""}</small></div><button class="btn sm${on ? "" : " pri"}" type="button" data-la="${l.id}">${on ? "追加済み" : "追加"}</button></div>`
            );
          })
          .join("")
      : '<div class="empty">見つかりませんでした。下の欄から自由に追加できます。</div>';
    drawLM();
  }
  function liveTitle(s) {
    // 対象の公演がまだない（0／0）ときも、0%と同じ称号を出す
    const p = s.t ? s.p : 0;
    return p >= 80
      ? "あんスタのすべてを見届けるガチ勢"
      : p >= 50
        ? "あんスタ丸ごと楽しむ常連さん"
        : p >= 40
          ? "気づけばけっこう通ってる勢"
          : p >= 20
            ? "ここぞの晴れ舞台は見届ける勢"
            : p > 0
              ? "自分のペースでのんびり楽しむ勢"
              : "これからの初参戦が楽しみな勢";
  }
  function drawLM() {
    const s = liveStat();
    $("#lm").innerHTML =
      `<strong>${s.t ? s.p + "%" : "—"}</strong><div>ハマってからの参戦率${S.hama ? "（" + fmtYM(nextYM(S.hama)) + "〜）" : "（ハマった時期が未入力のため全期間）"}<br>${s.a}／${s.t}公演${'　称号：<b style="color:var(--acc)">' + liveTitle(s) + "</b>"}<div class="bar"><i style="width:${s.p}%"></i></div></div>`;
  }
  $("#lcat").onclick = (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    const c = b.dataset.cat;
    S.offCats = S.offCats.includes(c) ? S.offCats.filter((x) => x !== c) : [...S.offCats, c];
    drawLives();
    upd();
  };
  $("#lq").oninput = drawLives;
  $("#lu").onchange = drawLives;
  $("#llist").onclick = (e) => {
    const b = e.target.closest("[data-la]");
    if (!b) return;
    const id = b.dataset.la;
    S.lives = S.lives.includes(id) ? S.lives.filter((x) => x !== id) : [...S.lives, id];
    drawLives();
    upd();
  };
  ym($("#lcd"), "", () => {});
  function drawLC() {
    $("#lcl").innerHTML = S.lc
      .map(
        (c, i) =>
          `<div class="pk"><div class="nm">${esc(c.n)}<small style="color:var(--mut)"> ${esc(fmtYM(c.d))}</small></div><button class="x" type="button" data-lx="${i}" aria-label="削除">×</button></div>`,
      )
      .join("");
  }
  $("#lca").onclick = () => {
    const n = $("#lcn").value.trim();
    if (!n) return;
    S.lc.push({ n, d: $("#lcd").get() });
    $("#lcn").value = "";
    $("#lcd").clear();
    drawLC();
    drawLM();
    upd();
  };
  $("#lcl").onclick = (e) => {
    const b = e.target.closest("[data-lx]");
    if (!b) return;
    S.lc.splice(+b.dataset.lx, 1);
    drawLC();
    drawLM();
    upd();
  };

  /* ---- イベント ---- */
  $("#eu").innerHTML =
    '<option value="">ユニット（すべて）</option>' +
    UNITS.filter((u) => u !== "Double Face")
      .map((u) => `<option>${esc(u)}</option>`)
      .join("");
  $("#ec").innerHTML =
    '<option value="">☆5のアイドル</option>' +
    GROUPS.filter((g) => g.u !== "先生ほか")
      .map(
        (g) =>
          `<optgroup label="${esc(g.u)}">${g.m.map((k) => `<option value="${esc(k)}">${esc(CH[k].f)}</option>`).join("")}</optgroup>`,
      )
      .join("");
  const evName = (k) => (k.startsWith("c") ? null : EVM[k]);
  function topStat() {
    if (!S.top || !CH[S.top]) return null;
    const from = S.hama ? nextYM(S.hama) : "0000";
    const pool = EVS.filter((e) => e.ids.includes(S.top) && e.ym >= from && e.ym <= NOW);
    const got = pool.filter((e) => S.evs.some((x) => x.k === e.k));
    const st = got.reduce((a, e) => a + (S.evs.find((x) => x.k === e.k).n || 0), 0);
    return { a: got.length, t: pool.length, p: pool.length ? Math.round((got.length / pool.length) * 100) : 0, st };
  }
  function drawEM() {
    const s = topStat();
    const tot = S.evs.reduce((a, x) => a + (x.n || 0), 0);
    $("#em").innerHTML = s
      ? `<strong>${s.t ? s.p + "%" : "—"}</strong><div>${esc(CH[S.top].f)}が☆5のイベントの走破率（${S.hama ? "ハマってから" : "これまで"}）<br>${s.a}／${s.t}イベント・追加済み ${S.evs.length}イベント<div class="bar"><i style="width:${s.p}%"></i></div></div>`
      : `<strong>—</strong><div>最推しを選ぶと、最推しが☆5のイベントの走破率が出ます<br>追加済み ${S.evs.length}イベント</div>`;
  }
  function drawEvList() {
    const q = nk($("#eq").value),
      u = $("#eu").value,
      c = $("#ec").value,
      h = $("#eh").checked && S.hama;
    let r = EVS.filter(
      (e) =>
        (!q || e.s.includes(q)) &&
        (!u || e.us.includes(u)) &&
        (!c || e.ids.includes(c)) &&
        (!h || e.ym >= nextYM(S.hama)),
    );
    r = r.slice().reverse();
    const fl = !!(q || u || c || h);
    if (!fl) {
      const d = new Date();
      const y1 = `${d.getFullYear() - 1}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      r = r.filter((e) => e.ym >= y1);
    }
    $("#ecnt").textContent = fl ? `${r.length}件` : `直近1年の${r.length}件（絞り込むと全期間から探せます）`;
    $("#elist").innerHTML = r.length
      ? r
          .map((e) => {
            const on = S.evs.some((x) => x.k === e.k);
            return `<div class="it"><div class="nm">${esc(e.n)}<small>${e.d.replace(/-/g, ".")}　${e.ids.length ? "☆5 " + e.ids.map((k) => esc(k)).join("・") : ""}${e.us.length && !e.ids.length ? esc(e.us.join("・")) : ""}</small></div><button class="btn sm${on ? "" : " pri"}" type="button" data-ea="${e.k}">${on ? "追加済み" : "追加"}</button></div>`;
          })
          .join("")
      : '<div class="empty">見つかりませんでした。下の欄から自由に追加できます。</div>';
    drawEM();
  }
  function drawPick() {
    const L = S.evs
      .map((x) => {
        const e = evName(x.k);
        return { x, n: e ? e.n : x.name, d: e ? e.d : x.d || "" };
      })
      .sort((a, b) => (a.d < b.d ? -1 : 1));
    $("#epick").innerHTML = L.length
      ? L.map(
          ({ x, n, d }) =>
            `<div class="pk"><div class="nm">${esc(n)}<small style="color:var(--mut)"> ${esc(d.slice(0, 7).replace("-", "."))}</small></div><button class="x" type="button" data-ex="${x.k}" aria-label="削除">×</button></div>`,
        ).join("")
      : "";
  }
  ["eq", "eu", "ec", "eh"].forEach((id) => $("#" + id).addEventListener(id === "eq" ? "input" : "change", drawEvList));
  $("#elist").onclick = (e) => {
    const b = e.target.closest("[data-ea]");
    if (!b) return;
    const k = b.dataset.ea;
    if (S.evs.some((x) => x.k === k)) S.evs = S.evs.filter((x) => x.k !== k);
    else S.evs.push({ k });
    drawEvList();
    drawPick();
    upd();
  };
  $("#epick").onclick = (e) => {
    const x = e.target.closest("[data-ex]");
    if (x) {
      S.evs = S.evs.filter((v) => v.k !== x.dataset.ex);
      drawPick();
      drawEvList();
      upd();
    }
  };
  ym($("#ecd"), "", () => {});
  $("#eca").onclick = () => {
    const n = $("#ecn").value.trim();
    if (!n) return;
    const d = $("#ecd").get();
    S.evs.push({ k: "c" + Date.now(), name: n, d: d ? d + "-01" : "", n: 1 });
    $("#ecn").value = "";
    $("#ecd").clear();
    drawPick();
    drawEM();
    upd();
  };

  /* ---- 曲 ---- */
  function picker(o) {
    const { src, key, q, u, list, pick, cn, ca, units } = o;
    const MAX = o.max || 10;
    $(u).innerHTML = o.chars
      ? '<option value="">アイドル（すべて）</option>' +
        GROUPS.filter((g) => g.u !== "先生ほか")
          .map(
            (g) =>
              `<optgroup label="${esc(g.u)}">${g.m.map((k) => `<option value="${esc(k)}">${esc(CH[k].f)}</option>`).join("")}</optgroup>`,
          )
          .join("")
      : o.story
        ? '<option value="">種別・ユニット（すべて）</option><optgroup label="種別">' +
          ["メインストーリー", "追憶", "イベント"].map((x) => `<option>${esc(x)}</option>`).join("") +
          '</optgroup><optgroup label="ユニット">' +
          units.map((x) => `<option>${esc(x)}</option>`).join("") +
          "</optgroup>"
        : '<option value="">ユニット（すべて）</option>' + units.map((x) => `<option>${esc(x)}</option>`).join("");
    if (o.story) {
      $("#tc").innerHTML = $("#ec").innerHTML;
      $("#tc").onchange = () => draw();
      $("#th").onchange = () => draw();
    }
    const match = (s, f) =>
      !f ||
      (o.chars
        ? s.all || s.ids.includes(f)
        : o.story
          ? s.cat === f || (s.us && s.us.includes(f))
          : s.cat === f ||
            (f === "全員曲"
              ? /ESオールスターズ|ドリームスターズ/.test(s.u)
              : f === "ソロ"
                ? s.solo
                : f === "その他・シャッフル"
                  ? s.x && !s.solo
                  : s.u.includes(f)));
    const draw = () => {
      const qq = nk($(q).value),
        f = $(u).value;
      let r = src.filter((s) => (!qq || s.s.includes(qq)) && match(s, f));
      if (o.story) {
        // イベント従事歴と同じ絞り込み：☆5のアイドル・ハマった翌月以降・既定は直近1年
        const c = $("#tc").value,
          h = $("#th").checked && S.hama;
        if (c) r = r.filter((s) => s.ids && s.ids.includes(c));
        if (h) r = r.filter((s) => s.ym && s.ym >= nextYM(S.hama));
        const fl = !!(qq || f || c || h);
        if (!fl) {
          const d = new Date();
          const y1 = `${d.getFullYear() - 1}-${pad(d.getMonth() + 1)}`;
          r = r.filter((s) => s.cat !== "イベント" || s.ym >= y1);
        }
        const ev = r.filter((s) => s.cat === "イベント").length;
        $("#tcnt").textContent = fl
          ? `${r.length}件`
          : `メインストーリー・追憶と、直近1年のイベント${ev}件（絞り込むと全期間から探せます）`;
      }
      const CAP = 150;
      $(list).innerHTML = r.length
        ? r
            .slice(0, CAP)
            .map((s, i, a) => {
              const hd = s.g && (i === 0 || a[i - 1].g !== s.g) ? `<div class="lg">${esc(s.g)}</div>` : "";
              const on = S[key].some((x) => x.t === s.t);
              return (
                hd +
                `<div class="it"><div class="nm">${esc(s.t)}<small>${s.d ? esc(s.d) + "　" : ""}${esc(uDisp(s.u))}</small></div><button class="btn sm${on ? "" : " pri"}" type="button" data-a="${esc(s.t)}" data-u="${esc(s.u)}">${on ? "選択中" : "選ぶ"}</button></div>`
              );
            })
            .join("") +
          (r.length > CAP
            ? `<div class="empty">ほか${r.length - CAP}件あります。検索やユニットで絞り込んでください。</div>`
            : "")
        : '<div class="empty">見つかりませんでした。下の欄から直接入力できます。</div>';
    };
    const drawP = () => {
      $(pick).innerHTML = S[key]
        .map(
          (s, i) =>
            `<div class="pk"><div class="nm">${esc(s.t)}<small style="color:var(--mut)"> ${esc(uDisp(s.u))}</small></div><button class="x" type="button" data-x="${i}" aria-label="削除">×</button>${o.img ? `<div class="shot">${s.img ? `<span class="th" style="background-image:url(${s.img})"></span>` : '<span class="th none">文字のみ</span>'}<label class="btn sm">スクショを貼る<input type="file" accept="image/*" data-f="${i}" hidden></label>${s.img ? `<button class="btn sm" type="button" data-fx="${i}">外す</button>` : ""}</div>` : ""}</div>`,
        )
        .join("");
    };
    if (o.img) {
      $(pick).addEventListener("change", (e) => {
        const f = e.target.closest("[data-f]");
        if (!f || !f.files[0]) return;
        const it = S[key][+f.dataset.f],
          file = f.files[0];
        f.value = "";
        const [aw, ah, ow] = key === "cos" ? [3, 4, 360] : key === "card" ? [4, 5, 384] : [16, 9, 480];
        CROP(file, aw, ah, ow, 0.8, (u) => {
          if (!u) return;
          it.img = u;
          drawP();
          upd();
        });
      });
      $(pick).addEventListener("click", (e) => {
        const b = e.target.closest("[data-fx]");
        if (!b) return;
        delete S[key][+b.dataset.fx].img;
        drawP();
        upd();
      });
    }
    $(q).oninput = draw;
    $(u).onchange = draw;
    $(list).onclick = (e) => {
      const b = e.target.closest("[data-a]");
      if (!b) return;
      const t = b.dataset.a;
      if (S[key].some((x) => x.t === t)) S[key] = S[key].filter((x) => x.t !== t);
      else if (S[key].length < MAX) S[key].push({ t, u: b.dataset.u });
      else notice(`選べるのは${MAX}件までです。ほかを外してから選んでください。`);
      draw();
      drawP();
      upd();
    };
    $(pick).onclick = (e) => {
      const b = e.target.closest("[data-x]");
      if (!b) return;
      S[key].splice(+b.dataset.x, 1);
      draw();
      drawP();
      upd();
    };
    $(ca).onclick = () => {
      const t = $(cn).value.trim();
      if (!t) return;
      if (S[key].some((x) => x.t === t)) return notice("同じ名前のものがもう追加されています。");
      if (S[key].length >= MAX) return notice(`追加できるのは${MAX}件までです。`);
      const u = o.cu ? $(o.cu).value.trim() : "";
      S[key].push({ t, u });
      $(cn).value = "";
      if (o.cu) $(o.cu).value = "";
      draw();
      drawP();
      upd();
    };
    draw();
    drawP();
  }

  /* ---- 追加項目 ---- */
  $("#why").value = S.why;
  $("#why").oninput = (e) => {
    S.why = e.target.value;
    upd();
  };
  const VERS = ["Basic", "Music", "どちらも"];
  $("#ver").innerHTML = VERS.map(
    (v) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${S.ver === v}">${v}</button>`,
  ).join("");
  $("#ver").onclick = (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    S.ver = S.ver === b.dataset.v ? "" : b.dataset.v;
    $("#ver")
      .querySelectorAll("button")
      .forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === S.ver));
    upd();
  };
  $("#plh").innerHTML =
    '<option value="">時間</option>' +
    [...Array(25)]
      .map((_, i) => `<option value="${i}" ${S.plh !== "" && +S.plh === i ? "selected" : ""}>${i}時間</option>`)
      .join("");
  $("#plm").innerHTML =
    '<option value="">分</option>' +
    [0, 10, 15, 20, 30, 40, 45, 50]
      .map((i) => `<option value="${i}" ${S.plm !== "" && +S.plm === i ? "selected" : ""}>${i}分</option>`)
      .join("");
  $("#plh").onchange = (e) => {
    S.plh = e.target.value;
    upd();
  };
  $("#plm").onchange = (e) => {
    S.plm = e.target.value;
    upd();
  };
  $("#dotan").value = S.dotan;
  $("#dotan").onchange = (e) => {
    S.dotan = e.target.value;
    upd();
  };
  ["nui", "acs", "fam"].forEach((k) => {
    const el = $("#" + k);
    el.value = S[k];
    el.oninput = () => {
      S[k] = el.value;
      upd();
    };
  });
  /* 資格・免許 */
  const LICP = [
    "スタライ現地参戦",
    "スタフォニ現地参戦",
    "遠征経験",
    "推しの☆5コンプリート",
    "推しのカード全所持",
    "アイドルランクS",
    "アイドルランクS＋",
    "ソロライブSS",
    "ソロライブSS＋",
    "痛バ持ち",
    "ぬい扶養",
    "祭壇職人",
    "同人誌職人",
    "ぬい服職人",
    "コスプレデビュー",
    "コス衣装職人",
    "カメコ",
    "ウィッグ職人",
  ];
  $("#licp").innerHTML = LICP.map(
    (t) => `<button type="button" class="chip" data-lp="${esc(t)}">＋ ${esc(t)}</button>`,
  ).join("");
  ym($("#lid"), "", () => {});
  const drawLic = () => {
    $("#lil").innerHTML = S.lic
      .map(
        (l, i) =>
          `<div class="pk"><div class="nm">${esc(l.t)}<small style="color:var(--mut)"> ${esc(fmtYM(l.d))}</small></div><button class="x" type="button" data-lx2="${i}" aria-label="削除">×</button></div>`,
      )
      .join("");
  };
  const addLic = (t) => {
    if (!t) return;
    if (S.lic.length >= 12) return notice("資格・免許は12件まで追加できます。");
    S.lic.push({ t, d: $("#lid").get() });
    $("#lid").clear();
    drawLic();
    upd();
  };
  $("#licp").onclick = (e) => {
    const b = e.target.closest("[data-lp]");
    if (b) addLic(b.dataset.lp);
  };
  $("#lia").onclick = () => {
    addLic($("#lin").value.trim());
    $("#lin").value = "";
  };
  $("#lil").onclick = (e) => {
    const b = e.target.closest("[data-lx2]");
    if (!b) return;
    S.lic.splice(+b.dataset.lx2, 1);
    drawLic();
    upd();
  };
  drawLic();
  /* 衣装・カード（自由入力＋スクショ） */
  function shrink(file, cb) {
    CROP(file, 16, 9, 480, 0.8, (u) => u && cb(u));
  }
  function freeList(key, cn, ca, pick) {
    const draw = () => {
      $(pick).innerHTML = S[key]
        .map(
          (s, i) =>
            `<div class="pk"><div class="nm">${esc(s.t)}</div><button class="x" type="button" data-x="${i}" aria-label="削除">×</button><div class="shot">${s.img ? `<span class="th" style="background-image:url(${s.img})"></span>` : '<span class="th none">文字のみ</span>'}<label class="btn sm">スクショを貼る<input type="file" accept="image/*" data-f="${i}" hidden></label>${s.img ? `<button class="btn sm" type="button" data-fx="${i}">外す</button>` : ""}</div></div>`,
        )
        .join("");
    };
    $(ca).onclick = () => {
      const t = $(cn).value.trim();
      if (!t) return;
      if (S[key].some((x) => x.t === t)) return notice("同じ名前のものがもう追加されています。");
      if (S[key].length >= 6) return notice("追加できるのは6件までです。");
      S[key].push({ t, u: "" });
      $(cn).value = "";
      draw();
      upd();
    };
    $(pick).addEventListener("click", (e) => {
      const x = e.target.closest("[data-x]");
      if (x) {
        S[key].splice(+x.dataset.x, 1);
        draw();
        upd();
        return;
      }
      const b = e.target.closest("[data-fx]");
      if (b) {
        delete S[key][+b.dataset.fx].img;
        draw();
        upd();
      }
    });
    $(pick).addEventListener("change", (e) => {
      const f = e.target.closest("[data-f]");
      if (!f || !f.files[0]) return;
      const it = S[key][+f.dataset.f];
      shrink(f.files[0], (u) => {
        it.img = u;
        draw();
        upd();
      });
    });
    draw();
  }

  $("#rst").onclick = () => {
    const b = $("#rst");
    if (b.dataset.c !== "1") {
      b.dataset.c = "1";
      b.textContent = "もう一度押すと消えます";
      setTimeout(() => {
        b.dataset.c = "";
        b.textContent = "すべて消して最初から";
      }, 3000);
      return;
    }
    try {
      localStorage.removeItem("esRireki1");
    } catch (e) {}
    location.reload();
  };

  /* ---- スクショのタイル ---- */
  function plainTile(s, mark, kind) {
    const c = colOf();
    const bg = s.img ? `background-image:url(${s.img})` : `background:linear-gradient(135deg,${c},${c}99)`;
    return `<div><div class="s-mt${s.img ? "" : " g"}" style="${bg}">${s.img ? "" : "<b>✦</b>"}</div><div class="s-mc">${mark ? `<span>${mark}</span>` : ""}<span>${capT(s.t, kind)}</span></div></div>`;
  }
  // ▶ は文字だと iPhone の画像で絵文字になってしまうので、CSS の三角で描く
  const TRI = '<span class="tri" aria-hidden="true"></span>';
  // 歌唱の表示：Adam・Eve の後ろの「（Eden）」は出さない（データ上は区分のために残す）
  function uDisp(u) {
    return String(u || "").replace(/^(Adam|Eve)（Eden）$/, "$1");
  }
  // カードは「［カード名］アイドル名」を2行に分けて、カード名の途中で折り返さないようにする
  function capT(t, kind) {
    const m = kind === "card" && /^(［[^］]*］)\s*(.+)$/.exec(t);
    return m ? `<span class="nb">${esc(m[1])}</span><br>${esc(m[2])}` : esc(t);
  }
  /* ---- シート描画 ---- */
  const splitYM = (v) => {
    if (!v) return ["", ""];
    const [y, m] = v.split("-");
    return [y, String(+m)];
  };
  function sheetHTML(yoko) {
    const top =
      S.top === "__all"
        ? { k: "箱推し", f: "みんな大好き", u: "", box: 1 }
        : S.top === "__free"
          ? (S.topTxt || "").trim()
            ? { k: S.topTxt.trim(), f: S.topTxt.trim(), u: "" }
            : null
          : S.top && CH[S.top];
    const ls = liveStat(),
      ts = topStat();
    const hk = top
      ? (() => {
          const k = top.k;
          const w = k.length > 4 || /[A-Za-z]/.test(k);
          return `<div class="s-hk${w ? " w" : ""}">${w ? esc(k) : [...k].map(esc).join("<br>")}${top.box ? "" : "<em>推</em>"}</div>`;
        })()
      : "";
    const others = [];
    {
      const sel = new Set(S.others.filter((k) => CH[k]));
      GROUPS.forEach((g) => {
        if (UNITS.includes(g.u) && g.m.length > 1 && g.m.every((k) => sel.has(k))) {
          others.push(g.u);
          g.m.forEach((k) => sel.delete(k));
        }
      });
      S.others.forEach((k) => {
        if (sel.has(k)) others.push(CH[k].f);
      });
      others.push(...(S.othersF || []));
    }
    const row = (k, v, cls, k2, v2, cls2) =>
      k2
        ? `<div class="s-r s-r2"><div class="s-k">${k}</div><div class="s-v ${cls || ""}">${v}</div><div class="s-k s-k2">${k2}</div><div class="s-v ${cls2 || ""}">${v2}</div></div>`
        : `<div class="s-r"><div class="s-k">${k}</div><div class="s-v ${cls || ""}">${v}</div></div>`;
    const tags = (a) => a.map((n) => `<span>${esc(n)}</span>`).join("");
    /* 氏名欄 */
    const hr = [];
    if (S.nm) hr.push(["氏名", esc(S.nm), "s-name"]);
    const acc = S.accts.filter((a) => a.id.trim());
    if (acc.length)
      hr.push([
        "連絡先",
        acc.map((a) => `<span class="s-ac"><em>${esc(a.sv)}</em>${esc(a.id.trim())}</span>`).join(""),
        "s-acs",
      ]);
    const uAll = [...S.units, ...(S.unitsF || [])];
    if (top) hr.push(["最推し", esc(top.f) + (top.u ? `<small>${esc(top.u)}</small>` : ""), "s-top1"]);
    if (uAll.length) hr.push(["推しユニット", tags(uAll), "s-tags"]);
    if (others.length) hr.push(["他の推し", tags(others), "s-tags"]);
    if (hr.length && hk) {
      const x = hr[0];
      if (x[3]) {
        x[4] += hk;
        x[5] += " hkr";
      } else {
        x[1] += hk;
        x[2] += " hkr";
      }
    }
    const head = `<div class="s-hd">${hr.length ? `<div class="s-box">${hr.map((r) => row(...r)).join("")}</div>` : "<div></div>"}${S.ph ? `<div class="s-ph on" style="background-image:url(${S.ph})"></div>` : '<div class="s-ph">写真をはる位置<br>縦 36～40mm<br>横 24～30mm</div>'}</div>`;
    /* 基本欄 */
    const pt =
      S.plh !== "" || S.plm !== ""
        ? `約 ${S.plh !== "" ? S.plh + "時間" : ""}${S.plm !== "" && +S.plm ? S.plm + "分" : ""}`.replace(
            /約 $/,
            "約 0分",
          )
        : "";
    const ppl = (v) => {
      v = String(v).trim();
      return /^[0-9０-９]+$/.test(v) ? v.normalize("NFKC") + "人" : v;
    };
    const famA = [];
    if (S.nui.trim()) famA.push(`ぬいぐるみ ${esc(ppl(S.nui))}`);
    if (S.acs.trim()) famA.push(`一緒に暮らすアクスタ ${esc(ppl(S.acs))}`);
    if (S.fam.trim()) famA.push(esc(S.fam.trim()));
    const br = [];
    if (S.ver) br.push(["プレイしている版", S.ver === "どちらも" ? "Basic・Music どちらも" : esc(S.ver), ""]);
    if (pt) br.push(["勤務時間<small>1日のプレイ時間</small>", pt, ""]);
    if (famA.length) br.push(["扶養家族", famA.join("　"), ""]);
    if (S.dotan) br.push(["同担について", esc(S.dotan), ""]);
    const basic = br.length ? `<div class="s-box s-mb">${br.map((r) => row(...r)).join("")}</div>` : "";
    /* 割合 */
    const showL = S.lives.length || S.lc.length || S.hama;
    const showT = top && ts && ts.t;
    const onCats = CATS.filter((c) => !S.offCats.includes(c));
    const catLine = onCats
      .filter((c) => ls.cats[c].t)
      .map((c) => `<span class="nb">${esc(c)} ${ls.cats[c].a}/${ls.cats[c].t}</span>`)
      .join("　");
    const stA = [];
    if (showL)
      stA.push(
        `<div class="s-st"><b>${ls.t ? ls.p : "—"}<small>${ls.t ? "%" : ""}</small></b><div><strong class="s-sth">ハマってからの参戦率<em class="s-ttl">${liveTitle(ls)}</em></strong>${ls.a}／${ls.t}公演${catLine ? "<br>" + catLine : ""}</div></div>`,
      );
    if (showT)
      stA.push(
        `<div class="s-st"><b>${ts.p}<small>%</small></b><div><strong>${esc(top.k)}☆5イベント走破率</strong>${ts.a}／${ts.t}イベント</div></div>`,
      );
    const stat = stA.length ? `<div class="s-stat${stA.length < 2 ? " one" : ""}">${stA.join("")}</div>` : "";
    /* 沿革 */
    const hist = [];
    // 2020年2月まで（『あんスタ！』の時代）は夢ノ咲学院、2020年3月以降（『あんスタ!!』）はアンサンブルスクエア
    const old = (ym) => ym < "2020-03";
    if (S.inst)
      hist.push({
        d: S.inst,
        t: old(S.inst) ? "夢ノ咲学院に転校生として入学" : "アンサンブルスクエアにプロデューサーとして就職",
      });
    if (S.hama)
      hist.push({ d: S.hama, t: old(S.hama) ? "あんスタにハマる（沼に入学）" : "あんスタにハマる（沼に就職）" });
    LIVES.filter((l) => S.lives.includes(l.id) && !S.offCats.includes(l.c)).forEach((l) =>
      hist.push({ d: l.d, c: l.c, t: l.t + " に参戦" }),
    );
    S.lc.forEach((c) => hist.push({ d: c.d, c: "ほか", t: c.n + " に参戦" }));
    const evL = S.evs.map((x) => {
      const e = evName(x.k);
      return { n: e ? e.n : x.name, d: e ? e.d : x.d || "" };
    });
    evL.forEach((e) => hist.push({ d: (e.d || "").slice(0, 7), c: "イベント", t: "「" + e.n + "」に従事" }));
    hist.sort((a, b) => ((a.d || "9999") < (b.d || "9999") ? -1 : 1));
    const ymrow = (d, body, cls) => {
      const [y, m] = splitYM(d);
      return `<div class="s-tr${cls || ""}"><div>${y}</div><div>${m}</div><div>${body}</div></div>`;
    };
    const table = (title, rows, end) =>
      rows.length
        ? `<div class="s-tb n3${end ? " s-hist" : ""}"><div class="s-th"><div>年</div><div>月</div><div>${title}</div></div>${rows.join("")}${end ? `<div class="s-tr s-end"><div></div><div></div><div class="end">以上</div></div>` : ""}</div>`
        : "";
    const histT = table(
      "経歴",
      hist.map((x) =>
        ymrow(x.d, `${x.c ? `<span class="c">${esc(x.c)}</span>` : ""}${esc(x.t)}`, hist.length > 20 ? " sm" : ""),
      ),
      1,
    );
    const lic = S.lic.slice().sort((a, b) => ((a.d || "9999") < (b.d || "9999") ? -1 : 1));
    const LICW = {
      スタライ現地参戦: "スタライ 現地参戦を経験",
      スタフォニ現地参戦: "スタフォニ 現地参戦を経験",
      遠征経験: "ライブ遠征を経験",
      遠征経験あり: "ライブ遠征を経験",
      "推しの☆5コンプリート": "推しの☆5カード 全種取得",
      推しのカード全所持: "推しのカード 全種所持",
      アイドルランクS: "アイドルランクS 取得",
      "アイドルランクS＋": "アイドルランクS＋ 取得",
      ソロライブSS: "ソロライブ SSランク 取得",
      "ソロライブSS＋": "ソロライブ SS＋ランク 取得",
      痛バ持ち: "痛バッグを作成",
      ぬい扶養: "ぬいぐるみの扶養を開始",
      祭壇職人: "祭壇制作を開始",
      同人誌職人: "同人誌制作を開始",
      ぬい服職人: "ぬい服制作を開始",
      コスプレデビュー: "推しのコスプレを開始",
      コス衣装職人: "コスプレ衣装制作を開始",
      カメコ: "カメラマン経験",
      コスプレカメラマン: "カメラマン経験",
      ウィッグ職人: "コスプレ用ウィッグの加工を開始",
    };
    const licT = table(
      "資格・免許",
      lic.map((x) => ymrow(x.d, esc(LICW[x.t] || x.t))),
      0,
    );
    /* 下段 */
    const blk = (t, body) => ({ t, body });
    const B = [];
    if (S.songs.length)
      B.push(
        blk(
          "好きな曲",
          `<div class="s-sg">${S.songs.map((s) => `<div>♪ ${esc(s.t)}${s.u ? `<i>${esc(uDisp(s.u))}</i>` : ""}</div>`).join("")}</div>`,
        ),
      );
    if (S.sts.length)
      B.push(
        blk("好きなストーリー", `<div class="s-sg">${S.sts.map((s) => `<div>・${esc(s.t)}</div>`).join("")}</div>`),
      );
    const pairs =
      B.length === 2
        ? `<div class="s-ft">${B.map((x) => `<div><h4>${x.t}</h4>${x.body}</div>`).join("")}</div>`
        : B.map((x) => `<div class="s-ft s-one"><div><h4>${x.t}</h4>${x.body}</div></div>`).join("");
    const full = (t, body) => `<div class="s-ft s-one"><div><h4>${t}</h4>${body}</div></div>`;
    /* サムネありを先に横へ並べ、その右にサムネなしの文字を並べる（多いと2〜3列に） */
    const gal = (a, mark, sub, kind, half) => {
      const im = a.filter((s) => s.img),
        tx = a.filter((s) => !s.img);
      return `<div class="s-gal s-gal-${kind}${half ? " s-half" : ""}">${
        im.length
          ? `<div class="s-tiles">${im.map((s) => plainTile(s, kind === "mv" ? mark : "", kind)).join("")}</div>`
          : ""
      }${
        tx.length
          ? `<div class="s-txt${tx.length > 3 && !half ? " multi" : ""}">${tx.map((s) => `<div>${mark} ${esc(s.t)}${sub && s.u ? `<i>${esc(uDisp(s.u))}</i>` : ""}</div>`).join("")}</div>`
          : ""
      }</div>`;
    };
    /* 点数が少なく半分の幅に収まる MV・衣装・カードは、続くもの同士を2つずつ横に並べる */
    const TILE_W = { mv: 200, cos: 126, card: 136 };
    const HALF_W = 441; // 半分の枠の中の幅（縦長 1080px のとき。横長の右列でもほぼ同じ）
    const fitsHalf = (a, kind) => {
      const im = a.filter((s) => s.img).length,
        tx = a.length - im;
      const tw = im ? im * TILE_W[kind] + (im - 1) * 12 : 0;
      if (tx > 4) return false;
      return tx ? (im ? tw + 22 + 200 : 0) <= HALF_W : tw <= HALF_W;
    };
    const GS = [
      ["好きなMV", S.mvs, TRI, 1, "mv"],
      ["好きな衣装", S.cos, "・", 0, "cos"],
      ["好きなカード", S.card, "・", 0, "card"],
    ].filter((g) => g[1].length);
    // 半分の幅に収まるもの同士を、離れていても順に2つずつ組む（組んだ枠は先のほうの位置に置く）
    const half = GS.map((g) => fitsHalf(g[1], g[4]));
    const used = [];
    let gals = "";
    for (let i = 0; i < GS.length; i++) {
      if (used[i]) continue;
      const g = GS[i];
      const j = half[i] ? GS.findIndex((_, k) => k > i && !used[k] && half[k]) : -1;
      if (j > 0) {
        used[j] = 1;
        gals += `<div class="s-ft">${[g, GS[j]].map((x) => `<div><h4>${x[0]}</h4>${gal(x[1], x[2], x[3], x[4], 1)}</div>`).join("")}</div>`;
      } else gals += full(g[0], gal(g[1], g[2], g[3], g[4]));
    }
    const why = S.why.trim() ? full("志望の動機", `<div class="s-msg">${esc(S.why)}</div>`) : "";
    const msg = S.msg.trim() ? full("本人希望記入欄", `<div class="s-msg">${esc(S.msg)}</div>`) : "";
    const L = head + basic + stat + histT,
      Rt = licT + pairs + gals + why + msg;
    sheetHTML.hasR = !!Rt && !!(basic + stat + histT);
    const rest = basic + stat + histT + licT + pairs + gals + why + msg;
    if (yoko)
      return `<div class="s-top"><div class="s-tt">ES履歴書</div><div class="s-dt">${TODAY}</div></div>
<div class="s-cols"><div class="s-col">${L}</div><div class="s-col">${Rt}</div></div>
<div class="s-foot"><span><b>#ES履歴書</b></span><span>非公式のファンメイドツールで作成</span></div>`;
    return `<div class="s-top"><div class="s-tt">ES履歴書</div><div class="s-dt">${TODAY}</div></div>
${head}${rest || '<p class="s-empty">左の欄に記入すると、ここに項目が増えていきます。<br>記入していない項目は画像に出ません。</p>'}
<div class="s-foot"><span><b>#ES履歴書</b></span><span>非公式のファンメイドツールで作成</span></div>`;
  }
  let lastH = "",
    lastMode = "",
    lastY = false;
  function upd() {
    const sh = $("#sheet");
    sh.style.setProperty("--sc", colOf());
    const mode = S.lay || "auto";
    const t = sheetHTML(false);
    if (t !== lastH || mode !== lastMode) {
      lastH = t;
      lastMode = mode;
      let y = mode === "yoko";
      if (mode === "auto") {
        sh.classList.remove("yoko");
        sh.innerHTML = t;
        y = sh.offsetHeight > 1900 && sheetHTML.hasR;
      }
      sh.classList.toggle("yoko", y);
      sh.innerHTML = y ? sheetHTML(true) : t;
      if (y) balance(sh);
      lastY = y;
      const pl = $("#pvl");
      if (pl) pl.textContent = `プレビュー（${y ? "横長" : "縦長"}・画像は横2160px）`;
    }
    fit();
    save();
  }
  /* 横長：左列の経歴が長くて右列が短いときは、経歴の後ろの行を右列の先頭の「経歴（つづき）」へ送って高さをそろえる */
  function balance(sh) {
    const cols = sh.querySelectorAll(".s-col");
    const tb = sh.querySelector(".s-col .s-hist");
    if (cols.length !== 2 || !tb || !cols[1].children.length) return;
    const [cl, cr] = cols;
    const gap = () => Math.abs(cl.offsetHeight - cr.offsetHeight);
    let cont = null;
    const end = tb.querySelector(".s-end");
    for (;;) {
      if (cl.offsetHeight <= cr.offsetHeight) break;
      const rows = tb.querySelectorAll(".s-tr:not(.s-end)");
      if (rows.length <= 3) break; // 左に最低3行は残す
      const before = gap(),
        row = rows[rows.length - 1],
        fresh = !cont;
      if (fresh) {
        cont = document.createElement("div");
        cont.className = "s-tb n3 s-hist2";
        cont.innerHTML = '<div class="s-th"><div>年</div><div>月</div><div>経歴（つづき）</div></div>';
        cr.insertBefore(cont, cr.firstChild);
        if (end) cont.appendChild(end);
      }
      cont.insertBefore(row, cont.children[1]);
      if (gap() >= before) {
        // そろわなくなったら1行戻して終わり
        tb.appendChild(row);
        if (fresh) {
          if (end) tb.appendChild(end);
          cont.remove();
          cont = null;
        }
        break;
      }
    }
  }
  const pvs = $("#pvs");
  {
    const bs = document.querySelectorAll("[data-lay]");
    const mark = () => bs.forEach((b) => b.setAttribute("aria-pressed", String((S.lay || "auto") === b.dataset.lay)));
    mark();
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          S.lay = b.dataset.lay;
          mark();
          upd();
        }),
    );
  }
  function fit() {
    const w = pvs.clientWidth;
    const sh = $("#sheet");
    const k = w / (sh.offsetWidth || 1080);
    sh.style.transform = `scale(${k})`;
    pvs.style.height = sh.offsetHeight * k + "px";
  }
  const ro = new ResizeObserver(fit);
  ro.observe(pvs);
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(() => {
      // 文字の幅が変わると経歴の送り方も変わるので組み直す
      lastH = "";
      upd();
    });

  /* ---- 画像化 ---- */
  let blob = null,
    postTxt = "";
  /* 書き出す倍率：画像の横幅が2160pxになるようにする（縦長1080→2倍、横長2160→等倍） */
  const IMG_SCALE = (w) => 2160 / w;
  async function make() {
    const m = $("#mdl");
    m.classList.add("on");
    $("#mstat").hidden = false;
    $("#mstat").textContent = "画像を作っています…";
    $("#mimg").hidden = true;
    $("#mmsg").textContent = "";
    blob = null;
    // 投稿文の最後にサイトのURLを入れる（Claude上で開いていても公開ページのURL）
    const SITE_URL = "https://mmtnhshs.github.io/enstars-rirekisho/";
    const txt0 = `${S.nm ? S.nm + "の" : ""}ES履歴書${S.top === "__all" ? "（最推し：みんな大好き）" : S.top === "__free" && (S.topTxt || "").trim() ? "（最推し：" + S.topTxt.trim() + "）" : S.top && CH[S.top] ? "（最推し：" + CH[S.top].f + "）" : ""}\n#ES履歴書`;
    const txt = txt0 + "\n" + SITE_URL;
    postTxt = txt;
    $("#mx").href = "https://x.com/intent/post?text=" + encodeURIComponent(txt);
    if (typeof html2canvas !== "function") {
      $("#mstat").textContent =
        "画像化の部品が読み込めませんでした。通信状態を確かめて、ページを再読み込みしてください。";
      return;
    }
    try {
      if (document.fonts) await document.fonts.ready;
      const host = $("#shot");
      host.innerHTML = "";
      const c = $("#sheet").cloneNode(true);
      c.removeAttribute("id");
      c.style.transform = "none";
      c.style.position = "static";
      c.style.boxShadow = "none";
      host.appendChild(c);
      const cv = await html2canvas(c, {
        scale: IMG_SCALE(c.offsetWidth),
        backgroundColor: "#ffffff",
        logging: false,
        useCORS: true,
        windowWidth: c.offsetWidth + 120,
        scrollX: 0,
        scrollY: 0,
      });
      host.innerHTML = "";
      const url = cv.toDataURL("image/png");
      blob = await new Promise((res) => cv.toBlob(res, "image/png"));
      $("#mimg").src = url;
      $("#mimg").hidden = false;
      $("#mstat").hidden = true;
    } catch (err) {
      $("#mstat").textContent = "画像を作れませんでした。もう一度お試しください。";
      $("#shot").innerHTML = "";
    }
  }
  $("#mk").onclick = make;
  $("#mk2").onclick = make;
  $("#mcl").onclick = () => $("#mdl").classList.remove("on");
  $("#mdl").onclick = (e) => {
    if (e.target.id === "mdl") $("#mdl").classList.remove("on");
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#mdl").classList.remove("on");
  });
  /* 画像をダウンロード（ファイル名は ES履歴書_年月日.png）
     Claudeのアーティファクトとして開いたときは、ページからの直接ダウンロードが使えないので downloads 機能を使う */
  let dlns = null;
  try {
    if (window.claude && typeof window.claude.use === "function")
      window.claude
        .use("downloads")
        .then((n) => (dlns = n))
        .catch(() => {});
  } catch (e) {}
  $("#mdlb").onclick = async () => {
    if (!blob) {
      $("#mmsg").textContent = "画像を作っている途中です。少し待ってからもう一度押してください。";
      return;
    }
    const d = new Date();
    const name = `ES履歴書_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}.png`;
    if (dlns) {
      try {
        await dlns.save({ filename: name, data: blob });
        $("#mmsg").textContent = "保存しました。";
      } catch (e) {
        $("#mmsg").textContent =
          e && e.code === "declined"
            ? "保存をやめました。"
            : e && e.code === "rate_limited"
              ? "少し待ってからもう一度押してください。"
              : "この環境ではダウンロードできませんでした。画像を長押し（右クリック）して保存してください。";
      }
      return;
    }
    try {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      $("#mmsg").textContent =
        "ダウンロードしました。うまく保存できないときは、画像を長押し（右クリック）して保存してください。";
    } catch (e) {
      $("#mmsg").textContent =
        "この環境ではダウンロードできませんでした。画像を長押し（右クリック）して保存してください。";
    }
  };
  $("#mcp").onclick = async () => {
    try {
      if (!blob) {
        $("#mmsg").textContent = "画像を作っている途中です。少し待ってからもう一度押してください。";
        return;
      }
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      $("#mmsg").textContent = "コピーしました。投稿画面に貼り付けできます。";
    } catch (e) {
      $("#mmsg").textContent = "この環境ではコピーできませんでした。画像を長押し（右クリック）して保存してください。";
    }
  };

  /* Xで投稿する：
     スマホなど共有機能が使えるときは、画像と文面を共有シートに渡す（共有先でXを選ぶと画像付きで投稿画面が開く）。
     使えないとき（パソコンなど）は、画像をクリップボードにコピーしてから投稿画面を開く。 */
  let shareOff = false;
  $("#mx").onclick = (e) => {
    if (!blob) {
      e.preventDefault();
      $("#mmsg").textContent = "画像を作っている途中です。少し待ってからもう一度押してください。";
      return;
    }
    const d = new Date();
    const file = new File([blob], `ES履歴書_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}.png`, {
      type: "image/png",
    });
    let can = false;
    try {
      can = !shareOff && !!navigator.canShare && navigator.canShare({ files: [file] });
    } catch (_) {}
    if (can) {
      e.preventDefault();
      navigator
        .share({ files: [file], text: postTxt })
        .then(() => ($("#mmsg").textContent = ""))
        .catch((err) => {
          if (err && err.name === "AbortError") return; // 共有シートを閉じただけ
          shareOff = true;
          $("#mmsg").textContent =
            "この環境では画像付きで共有できませんでした。もう一度「Xで投稿する」を押すと投稿画面が開くので、保存した画像を添付してください。";
        });
      return;
    }
    // パソコンなど：画像をコピーしてから、リンクのとおり投稿画面を開く
    try {
      navigator.clipboard
        .write([new ClipboardItem({ "image/png": blob })])
        .then(() => {
          $("#mmsg").textContent = "画像をコピーしました。開いた投稿画面に貼り付けてください（Ctrl+V／⌘+V）。";
        })
        .catch(() => {
          $("#mmsg").textContent = "画像は自動で付けられないので、保存した画像を投稿画面で添付してください。";
        });
    } catch (_) {
      $("#mmsg").textContent = "画像は自動で付けられないので、保存した画像を投稿画面で添付してください。";
    }
  };

  drawLives();
  drawLC();
  drawEvList();
  drawPick();
  picker({
    src: SONGS,
    key: "songs",
    q: "#sq",
    u: "#su",
    list: "#slist",
    pick: "#spick",
    cn: "#scn",
    cu: "#scu",
    ca: "#sca",
    units: [...UNITS, "全員曲", "その他・シャッフル"],
  });
  picker({
    src: MVS,
    key: "mvs",
    q: "#mq",
    u: "#mu",
    list: "#mlist",
    pick: "#mpick",
    cn: "#mcn",
    cu: "#mcu",
    ca: "#mca",
    img: 1,
    units: [...UNITS, "全員曲", "ソロ", "その他・シャッフル"],
  });
  picker({
    src: STORIES,
    key: "sts",
    q: "#tq",
    u: "#tu",
    list: "#tlist",
    pick: "#tpick",
    cn: "#tcn",
    ca: "#tca",
    story: 1,
    units: UNITS.filter((u) => u !== "Double Face"),
  });
  picker({
    src: COSS,
    key: "cos",
    q: "#oq",
    u: "#ou",
    list: "#olist",
    pick: "#opick",
    cn: "#ocn",
    ca: "#oca",
    chars: 1,
    img: 1,
    max: 6,
  });
  picker({
    src: CARDS,
    key: "card",
    q: "#kq",
    u: "#ku",
    list: "#klist",
    pick: "#kpick",
    cn: "#kcn",
    ca: "#kca",
    chars: 1,
    img: 1,
    max: 6,
  });
  upd();
})();

/* 入力欄の折りたたみ */
(() => {
  let F = {};
  try {
    const saved = localStorage.getItem("esRirekiFold3");
    if (saved) F = JSON.parse(saved) || {};
    else if (!localStorage.getItem("esRireki1")) {
      /* 初めて開いた人には「基本情報」だけ開いて見せる */
      document.querySelectorAll("section.pane").forEach((_, i) => (F[i] = i > 0));
      localStorage.setItem("esRirekiFold3", JSON.stringify(F));
    }
  } catch (e) {}
  document.querySelectorAll("section.pane").forEach((sec, i) => {
    const h2 = sec.querySelector(":scope>h2");
    if (!h2) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fold";
    b.innerHTML = h2.innerHTML;
    h2.innerHTML = "";
    h2.appendChild(b);
    const set = (c) => {
      sec.classList.toggle("closed", c);
      b.setAttribute("aria-expanded", String(!c));
    };
    set(!!F[i]);
    b.onclick = () => {
      const c = !sec.classList.contains("closed");
      set(c);
      F[i] = c;
      try {
        localStorage.setItem("esRirekiFold3", JSON.stringify(F));
      } catch (e) {}
    };
  });
})();
