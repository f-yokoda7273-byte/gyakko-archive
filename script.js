// ============================================================
//  逆光アーカイブ  動きの部分（ふだんは触らなくてOK）
// ============================================================
const $ = (s) => document.querySelector(s);
const byId = Object.fromEntries(PHOTOS.map((p) => [p.id, p]));
const state = { q: "", tag: "", verdict: "all", view: "type" };

// ---------- 検索の判定 ----------
function textOf(p) {
  return [p.title, p.note, p.tags.join(" "), TYPES[p.type].name, LIGHTS[p.light].name,
    p.verdict === "cool" ? "かっこいい" : "ダサい 失敗"].join(" ").toLowerCase();
}
function match(p) {
  if (state.verdict !== "all" && p.verdict !== state.verdict) return false;
  if (state.tag && !p.tags.includes(state.tag)) return false;
  if (state.q) {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const t = textOf(p);
    if (!words.every((w) => t.includes(w))) return false;
  }
  return true;
}

// ---------- 部品 ----------
function card(p) {
  const v = p.verdict === "cool" ? "COOL" : "DASAI";
  return `<button class="card" data-id="${p.id}">
    <div class="ph"><img loading="lazy" src="images/thumb/${p.id}.jpg" alt="${p.title}"></div>
    <span class="badge ${p.verdict}">${v}</span>
    <div class="cap"><span>${p.title}</span><small>${TYPES[p.type].name.replace(/（.*）/, "")}</small></div>
  </button>`;
}
function grid(list) {
  return list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">該当する写真はありません。</p>`;
}
function head(en, name, count, desc, why, whyLabel = "問いとのつながり") {
  return `<div class="section-head">
    <div><p class="en">${en}</p><h2>${name}</h2><span class="count">${count} PHOTOS</span></div>
    <div><p class="desc">${desc}</p><p class="why"><b>${whyLabel}</b>${why}</p></div>
  </div>`;
}

// ---------- ビュー1：分類 ----------
function renderType(list) {
  return Object.entries(TYPES).map(([key, t]) => {
    const items = list.filter((p) => p.type === key);
    if (!items.length && (state.q || state.tag)) return "";
    return `<div class="section ${key === "fail" ? "fail" : ""}" id="type-${key}">
      ${head(t.en, t.name, items.length, t.desc, t.why)}${grid(items)}</div>`;
  }).join("") || `<p class="empty">該当する写真はありません。</p>`;
}

// ---------- ビュー2：光源・時間帯 ----------
function renderTime(list) {
  const sorted = [...list].sort((a, b) => a.hour - b.hour);
  const rows = [];
  const dots = sorted.map((p) => {
    let r = 0;
    while (rows[r] !== undefined && p.hour - rows[r] < 1.6) r++;
    rows[r] = p.hour;
    const left = ((p.hour + 0.5) / 24) * 100;
    return `<button class="dot ${p.verdict}" data-id="${p.id}" title="${p.hour}時台｜${p.title}"
      style="left:${left}%;top:${r * 46 + 20}px;margin-top:0"><img src="images/thumb/${p.id}.jpg" alt=""></button>`;
  }).join("");
  const h = Math.max(1, rows.length) * 46 + 30;
  const clock = `<div class="clock">
    <h3>24時間の中の逆光</h3>
    <p>撮影した時刻ごとに並べました（現地時間）。昼は太陽、夜は人工の光。光源を選べるかどうかで、逆光のつくり方が変わります。</p>
    <div class="bar" style="height:${h}px">${dots}</div>
    <div class="ticks">${[0, 3, 6, 9, 12, 15, 18, 21, 24].map((n) => `<span>${n}</span>`).join("")}</div>
    <div class="legend"><span><i></i>COOL</span><span><i class="d"></i>DASAI</span></div>
  </div>`;
  const groups = Object.entries(LIGHTS).map(([key, l]) => {
    const items = list.filter((p) => p.light === key).sort((a, b) => a.hour - b.hour);
    const c = items.filter((p) => p.verdict === "cool").length;
    return `<div class="section">${head(key === "sun" ? "Sunlight" : "Night Light", l.name, items.length, l.desc,
      `かっこいい ${c}枚 ／ ダサい ${items.length - c}枚。` + (key === "sun"
        ? "太陽は動かせないので、自分の立ち位置で太陽を「何かに重ねる」ことが勝負になる。"
        : "光源を自由に置けるぶん、照明そのものを写さずに効果だけを見せられるかが勝負になる。"),
      "観察メモ")}${grid(items)}</div>`;
  }).join("");
  return clock + groups;
}

// ---------- ビュー3：比較 ----------
function side(p, label) {
  return `<div class="side ${p.verdict}"><h4>${label}</h4>${card(p)}<p>${p.note}</p></div>`;
}
function renderCompare(list) {
  const ok = new Set(list.map((p) => p.id));
  const pairs = COMPARE.filter((c) => ok.has(c.cool) || ok.has(c.dasai)).map((c) => `
    <div class="section"><div class="section-head"><div><p class="en">Evidence</p><h2>${c.title}</h2></div><div></div></div>
      <div class="pair">${side(byId[c.cool], "Cool")}${side(byId[c.dasai], "Dasai")}</div>
      <p class="diff">${c.diff}</p></div>`).join("");
  const hypo = `<div class="hypo"><h3>なぜ逆光はカッコよく感じるのか？ ― 比較から見えた答え</h3><p class="lead-in">カッコいい写真とダサい写真を同じ条件で並べると、違いは顔や被写体の種類ではなく「光の扱い方」の3つにあった。</p>
    <ol>${HYPOTHESES.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("")}</ol>
    <p class="note">下のペアは、この答えを確かめるための証拠です。各ペアの「違い」が、どの条件に当てはまるかを見てください。</p></div>`;
  const cool = list.filter((p) => p.verdict === "cool"), dasai = list.filter((p) => p.verdict === "dasai");
  const all = `<div class="section"><div class="section-head"><div><p class="en">All</p><h2>全体で並べる</h2></div><div><p class="desc">左がかっこいい ${cool.length}枚、右がダサい ${dasai.length}枚。</p></div></div>
    <div class="pair"><div class="side cool"><h4>Cool</h4>${grid(cool)}</div><div class="side dasai"><h4>Dasai</h4>${grid(dasai)}</div></div></div>`;
  return hypo + (pairs || "") + all;
}

// ---------- ビュー4：一覧 ----------
function renderAll(list) {
  return `<div class="section">${grid([...list].sort((a, b) => b.date.localeCompare(a.date)))}</div>`;
}

// ---------- 描画 ----------
function render() {
  const list = PHOTOS.filter(match);
  const views = { type: renderType, time: renderTime, compare: renderCompare, all: renderAll };
  for (const v of Object.keys(views)) $("#view-" + v).hidden = v !== state.view;
  $("#view-" + state.view).innerHTML = views[state.view](list);
  const filtered = state.q || state.tag || state.verdict !== "all";
  $("#result").textContent = filtered ? `${list.length} / ${PHOTOS.length} 枚が該当` : "";
  document.querySelectorAll(".tag").forEach((b) => b.classList.toggle("on", b.dataset.tag === state.tag));
}

function renderTags() {
  const count = {};
  PHOTOS.forEach((p) => p.tags.forEach((t) => (count[t] = (count[t] || 0) + 1)));
  const tags = Object.keys(count).sort((a, b) => count[b] - count[a]);
  $("#tagList").innerHTML = tags.map((t) => `<button class="tag" data-tag="${t}">#${t}</button>`).join("");
}

// ---------- 拡大表示 ----------
function openPhoto(id) {
  const p = byId[id]; if (!p) return;
  $("#lbImg").src = `images/full/${p.id}.jpg`;
  $("#lbImg").alt = p.title;
  const t = TYPES[p.type];
  $("#lbInfo").innerHTML = `
    <span class="badge ${p.verdict}">${p.verdict === "cool" ? "COOL ― かっこいい" : "DASAI ― ダサい"}</span>
    <h3>${p.title}</h3>
    <p>${p.note}</p>
    <dl><dt>分類</dt><dd>${t.name}</dd><dt>光源</dt><dd>${LIGHTS[p.light].name}</dd>
      <dt>撮影</dt><dd>${p.date.replace(/-/g, ".")}　${p.hour}時台</dd><dt>設定</dt><dd>${p.exif}</dd></dl>
    <div class="tags">${p.tags.map((x) => `<button class="tag" data-tag="${x}">#${x}</button>`).join("")}</div>
    ${p.pair ? `<button class="pairlink" data-id="${p.pair}">比較：${byId[p.pair].title} →</button>` : ""}`;
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}
function closePhoto() { $("#lightbox").hidden = true; document.body.style.overflow = ""; }

// ---------- 操作 ----------
function toTop() {
  const y = $("main").offsetTop - $("#toolbar").offsetHeight;
  if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
}
document.addEventListener("click", (e) => {
  const tag = e.target.closest(".tag");
  if (tag) {
    state.tag = state.tag === tag.dataset.tag ? "" : tag.dataset.tag;
    closePhoto(); render(); toTop(); return;
  }
  const c = e.target.closest("[data-id]");
  if (c) { openPhoto(c.dataset.id); return; }
  if (e.target.id === "lightbox" || e.target.id === "lbClose") closePhoto();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePhoto(); });
$("#search").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
$("#verdictFilter").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  state.verdict = b.dataset.v;
  document.querySelectorAll("#verdictFilter button").forEach((x) => x.classList.toggle("on", x === b));
  render();
});
$("#viewNav").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  state.view = b.dataset.view;
  document.querySelectorAll("#viewNav button").forEach((x) => x.classList.toggle("on", x === b));
  render();
  toTop();
});

const nCool = PHOTOS.filter((p) => p.verdict === "cool").length;
$("#stats").textContent = `${PHOTOS.length} PHOTOS　/　COOL ${nCool}　/　DASAI ${PHOTOS.length - nCool}　/　${Object.keys(TYPES).length} TYPES`;
renderTags();
render();
