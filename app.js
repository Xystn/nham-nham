/* Nham Nham — plano de alimentação */
(() => {
  "use strict";
  const { SLOTS, ORDER, DAYS, SNACKS, SECTIONS, SHOP } = window.NHAM;

  // ---------- Datas ----------
  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const WD = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const WDS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const pretty = (d) => `${WD[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
  const planOf = (d) => DAYS[(d.getDay() + 6) % 7]; // Seg = 0

  // ---------- Estado ----------
  const STORE = "nham-nham-v1";
  const defaults = () => ({ checks: {}, extras: {}, water: {}, waterGoal: 8, shop: {}, resetDay: 0, hideHave: false });
  let state;
  try { state = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE) || "{}")); } catch { state = defaults(); }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} };

  const shopWeek = () => { // data do último "dia de recomeçar"
    const t = today(); const back = (t.getDay() - state.resetDay + 7) % 7;
    return keyOf(addDays(t, -back));
  };
  const shopChecks = () => {
    const wk = shopWeek();
    for (const k of Object.keys(state.shop)) if (k !== wk) delete state.shop[k]; // reset semanal
    return (state.shop[wk] = state.shop[wk] || {});
  };

  const dayChecks = (d) => (state.checks[keyOf(d)] = state.checks[keyOf(d)] || {});
  const extrasOf = (d) => state.extras[keyOf(d)] || [];
  const snackById = (id) => SNACKS.find((s) => s.id === id);

  const kcalInfo = (d) => {
    const p = planOf(d), ch = state.checks[keyOf(d)] || {};
    const planned = p.meals.reduce((a, m) => a + m.kcal, 0);
    const eaten = p.meals.reduce((a, m) => a + (ch["m:" + m.slot] ? m.kcal : 0), 0);
    const extra = extrasOf(d).reduce((a, e) => a + (snackById(e.id)?.kcal || 0), 0);
    const doneMeals = p.meals.filter((m) => ch["m:" + m.slot]).length;
    return { planned, eaten: eaten + extra, extra, doneMeals, total: p.meals.length };
  };

  // ---------- UI helpers ----------
  const $ = (s) => document.querySelector(s);
  const view = $("#view");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const TICK = '<svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ring = (pct, size = 76, sw = 8) => {
    const r = (size - sw) / 2, c = 2 * Math.PI * r, p = Math.min(1, pct);
    const col = pct > 1.08 ? "#f0845c" : "#7fa36b";
    return `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#fdebdf" stroke-width="${sw}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" style="transition:stroke-dashoffset .4s"/></svg>`;
  };
  let tt; const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); };
  const confetti = () => {
    const box = $("#confetti"), bits = ["🍓", "✨", "🥑", "🍌", "💚", "🥝", "🍪"];
    for (let i = 0; i < 34; i++) { const e = document.createElement("i"); e.textContent = bits[i % bits.length]; e.style.left = Math.random() * 100 + "vw"; e.style.animationDuration = 1.8 + Math.random() * 1.6 + "s"; e.style.animationDelay = Math.random() * .5 + "s"; box.appendChild(e); setTimeout(() => e.remove(), 4200); }
  };
  const bounce = () => { const m = $(".mascot"); m.classList.remove("pop"); void m.offsetWidth; m.classList.add("pop"); };
  const hello = () => { const h = new Date().getHours(); return h < 12 ? "Bom dia ☀️" : h < 20 ? "Boa tarde 🌸" : "Boa noite 🌙"; };

  // ---------- Vistas ----------
  let tab = "today", viewDate = today(), pickId = null;

  function renderToday() {
    const d = viewDate, p = planOf(d), ch = state.checks[keyOf(d)] || {}, k = kcalInfo(d);
    const isToday = keyOf(d) === keyOf(today());
    $("#title").textContent = isToday ? "Hoje" : WD[d.getDay()];
    const water = state.water[keyOf(d)] || 0;
    const msg = k.doneMeals === k.total ? "Dia completo! 🎉" : k.doneMeals === 0 ? "Bom apetite 🍽️" : `${k.doneMeals} de ${k.total} refeições`;

    let h = `
      <div class="day-nav">
        <button data-act="prev" aria-label="Dia anterior">‹</button>
        <button class="mid" data-act="today">${isToday ? pretty(d) : "↩ Voltar a hoje"}</button>
        <button data-act="next" aria-label="Dia seguinte">›</button>
      </div>
      ${isToday ? "" : `<p style="text-align:center;margin:-4px 0 10px;font-weight:800">${pretty(d)}</p>`}
      <div class="card summary">
        <div class="ring">${ring(k.eaten / k.planned)}<div class="v">${k.eaten}<small>de ${k.planned} kcal</small></div></div>
        <div style="flex:1">
          <div class="msg">${msg}</div>
          ${k.extra ? `<div class="muted">inclui ${k.extra} kcal de snacks extra</div>` : `<div class="muted">Marca cada refeição quando comeres</div>`}
          <div class="water">${Array.from({ length: state.waterGoal }, (_, i) => `<button class="cup ${i < water ? "on" : ""}" data-act="water" data-i="${i}" aria-label="Copo ${i + 1}">${i + 1}</button>`).join("")}</div>
          <div class="muted" style="margin-top:4px">💧 ${water} de ${state.waterGoal} copos de água</div>
        </div>
      </div>`;

    if (p.tasks.length) {
      h += `<div class="card"><h3 style="font-size:15px;margin-bottom:4px">📝 Para hoje</h3>
        ${p.tasks.map((t, i) => { const on = ch["t:" + i]; return `<div class="task ${on ? "done" : ""}" data-act="task" data-i="${i}"><span class="box">${TICK}</span><span>${esc(t)}</span></div>`; }).join("")}
      </div>`;
    }

    for (const m of p.meals) {
      const on = ch["m:" + m.slot], S = SLOTS[m.slot];
      h += `<article class="meal ${on ? "done" : ""}">
        <div class="ph" data-act="meal" data-slot="${m.slot}"><img src="${m.img}" alt="" loading="lazy"><span class="slot">${S.emoji} ${S.label}</span></div>
        <div class="body">
          <h3 data-act="meal" data-slot="${m.slot}">${esc(m.title)}</h3>
          <div class="meta"><span class="chip">${m.estimate ? "~" : ""}${m.kcal} kcal</span>${m.recipe ? '<span class="chip sage">📖 receita</span>' : ""}${m.out ? '<span class="chip sage">🍴 fora</span>' : ""}</div>
          <div class="actions">
            <button class="eat" data-act="eat" data-slot="${m.slot}">${on ? "✓ Comi" : "Comi"}</button>
            <button class="link" data-act="meal" data-slot="${m.slot}">Ver ingredientes</button>
          </div>
        </div>
      </article>`;
    }

    const ex = extrasOf(d);
    h += `<div class="card">
      <div class="row" style="justify-content:space-between"><h3 style="font-size:15px">🍪 Snacks extra</h3><button class="btn small coral" data-act="addsnack">+ Apetece-me algo</button></div>
      ${ex.length ? ex.map((e, i) => { const s = snackById(e.id); return s ? `<div class="extra-item"><img src="${s.img}" alt=""><span class="n">${esc(s.name)}<br><span class="muted">${esc(s.portion)} · ${s.kcal} kcal</span></span><button class="x" data-act="rmsnack" data-i="${i}" aria-label="Remover">×</button></div>` : ""; }).join("") : `<p class="muted" style="margin:6px 0 0">Nenhum snack extra hoje.</p>`}
    </div>`;
    view.innerHTML = h;
  }

  function renderWeek() {
    $("#title").textContent = "A semana";
    const t = today(), mon = addDays(t, -((t.getDay() + 6) % 7));
    let h = "";
    for (let i = 0; i < 7; i++) {
      const d = addDays(mon, i), p = planOf(d), ch = state.checks[keyOf(d)] || {}, k = kcalInfo(d);
      h += `<div class="wday ${keyOf(d) === keyOf(t) ? "today" : ""}" data-act="openday" data-d="${keyOf(d)}">
        <div class="hd"><h3>${WD[d.getDay()]} <span class="muted">${d.getDate()}</span></h3><span class="chip">${k.planned} kcal · ${k.doneMeals}/${k.total} ✓</span></div>
        <div class="thumbs">${p.meals.map((m) => `<img src="${m.img}" alt="" loading="lazy" class="${ch["m:" + m.slot] ? "ok" : ""}">`).join("")}</div>
        ${p.tasks.length ? `<div class="tk">📝 ${esc(p.tasks.join(" · "))}</div>` : ""}
      </div>`;
    }
    view.innerHTML = h;
  }

  function renderShop() {
    $("#title").textContent = "Lista de compras";
    const sc = shopChecks();
    const items = SHOP.filter((i) => !i.pantry), pantry = SHOP.filter((i) => i.pantry);
    const have = SHOP.filter((i) => sc[i.id]).length;
    const wk = fromKey(shopWeek());
    let h = `<div class="card">
      <div class="shop-head"><div style="flex:1"><div style="font-weight:800">${have} de ${SHOP.length} itens ✓</div><div class="bar"><i style="width:${(have / SHOP.length) * 100}%"></i></div>
      <div class="muted" style="margin-top:6px">Lista da semana de ${wk.getDate()} de ${MONTHS[wk.getMonth()]} · recomeça ao/à
        <select data-act="resetday">${WD.map((n, i) => `<option value="${i}" ${i === state.resetDay ? "selected" : ""}>${n}</option>`).join("")}</select></div></div></div>
      <div class="row" style="margin-top:10px">
        <button class="btn small" data-act="pantry">🧂 Já tenho os básicos</button>
        <button class="btn small ghost" data-act="hidehave">${state.hideHave ? "👀 Mostrar tudo" : "🙈 Esconder o que tenho"}</button>
        <button class="btn small ghost" data-act="resetshop">↺ Recomeçar</button>
      </div>
      <p class="muted" style="margin:8px 0 0">Toca num item quando já o tiveres (em casa ou no carrinho).</p>
    </div>`;
    for (const sec of SECTIONS) {
      const list = SHOP.filter((i) => i.sec === sec.id), shown = list.filter((i) => !(state.hideHave && sc[i.id]));
      const n = list.filter((i) => sc[i.id]).length;
      if (!shown.length && state.hideHave) continue;
      h += `<div class="sec"><span style="font-size:20px">${sec.emoji}</span><h2>${sec.label}</h2><span class="count">${n}/${list.length}</span></div>`;
      h += shown.map((i) => `<div class="item ${sc[i.id] ? "on" : ""}" data-act="shop" data-id="${i.id}">
        <div class="pic">${i.img ? `<img src="${i.img}" alt="" loading="lazy" onerror="this.parentNode.textContent='🛒'">` : i.emoji || "🛒"}</div>
        <div class="t"><div class="nm">${esc(i.name)}</div><div class="q">${[i.qty, i.uses].filter(Boolean).map(esc).join(" · ")}</div></div>
        <span class="box">${TICK}</span></div>`).join("");
    }
    if (state.hideHave && have === SHOP.length) h += `<div class="card" style="text-align:center">🎉 Tens tudo para a semana!</div>`;
    view.innerHTML = h;
  }

  function snackGrid(inSheet) {
    const todayEx = extrasOf(viewDate);
    return `<div class="sgrid">${SNACKS.map((s) => {
      const n = todayEx.filter((e) => e.id === s.id).length;
      return `<div class="snack ${pickId === s.id ? "pick" : ""}" data-act="snack" data-id="${s.id}">
        ${n ? `<span class="badge">×${n} hoje</span>` : ""}
        <img src="${s.img}" alt="" loading="lazy"><div class="nm">${esc(s.name)}</div>
        <div class="kc">${s.kcal} kcal</div><div class="po">${esc(s.portion)}</div></div>`;
    }).join("")}</div>`;
  }

  function renderSnacks() {
    $("#title").textContent = "Snacks";
    const k = kcalInfo(today());
    view.innerHTML = `<div class="card">
      <div style="font-weight:800">Apetece-te mais alguma coisa? 🍪</div>
      <p class="muted" style="margin:4px 0 10px">Toca num snack para o juntar a hoje. Hoje já levas ${k.eaten} de ${k.planned} kcal do plano.</p>
      <button class="btn coral" data-act="random">🎲 Escolhe por mim</button>
    </div>${snackGrid(false)}<p class="muted" style="text-align:center">Calorias por porção, a partir da informação nutricional do Continente.</p>`;
  }

  function render() {
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $("#hello").textContent = hello();
    ({ today: renderToday, week: renderWeek, shop: renderShop, snacks: renderSnacks })[tab]();
  }

  // ---------- Folha (detalhe) ----------
  const sheet = $("#sheet");
  const openSheet = (html) => { $("#sheetBody").innerHTML = `<button class="close" data-act="close" aria-label="Fechar">×</button>` + html; sheet.classList.add("open"); sheet.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); $(".sheet-card").scrollTop = 0; };
  const closeSheet = () => { sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); };

  const mealSheet = (slot) => {
    const m = planOf(viewDate).meals.find((x) => x.slot === slot), S = SLOTS[slot];
    const on = (state.checks[keyOf(viewDate)] || {})["m:" + slot];
    openSheet(`<img class="hero" src="${m.img}" alt="">
      <div class="in">
        <span class="chip sage">${S.emoji} ${S.label}</span> <span class="chip">${m.estimate ? "~" : ""}${m.kcal} kcal</span>
        <h2>${esc(m.title)}</h2>
        ${m.estimate ? `<p class="muted">As calorias deste lanche estavam em branco no PDF; este valor é uma estimativa.</p>` : ""}
        <h3>Ingredientes</h3><ul>${m.ing.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        ${m.note ? `<div class="note">💡 ${esc(m.note)}</div>` : ""}
        ${m.recipe ? `<h3>Receita</h3><ol>${m.recipe.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>` : ""}
        <div style="margin-top:18px"><button class="btn" data-act="eat" data-slot="${slot}" data-sheet="1">${on ? "✓ Já comi" : "Comi esta refeição"}</button></div>
      </div>`);
  };

  // ---------- Ações ----------
  const addSnack = (id) => {
    const k = keyOf(viewDate); (state.extras[k] = state.extras[k] || []).push({ id, t: Date.now() }); save();
    const s = snackById(id); toast(`${s.name} adicionado · ${s.kcal} kcal`); bounce();
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const a = el.dataset.act;
    if (a === "close") { closeSheet(); return; }
    if (a === "prev") { viewDate = addDays(viewDate, -1); render(); return; }
    if (a === "next") { viewDate = addDays(viewDate, 1); render(); return; }
    if (a === "today") { viewDate = today(); render(); return; }
    if (a === "meal") { mealSheet(el.dataset.slot); return; }
    if (a === "eat") {
      const ch = dayChecks(viewDate), key = "m:" + el.dataset.slot, before = kcalInfo(viewDate).doneMeals;
      if (ch[key]) delete ch[key]; else ch[key] = true; save();
      const k = kcalInfo(viewDate);
      if (ch[key]) { bounce(); if (navigator.vibrate) navigator.vibrate(12); }
      if (el.dataset.sheet) closeSheet();
      render();
      if (ch[key] && k.doneMeals === k.total && before < k.total) { confetti(); toast("Todas as refeições do dia! 🎉"); }
      return;
    }
    if (a === "task") { const ch = dayChecks(viewDate), key = "t:" + el.dataset.i; if (ch[key]) delete ch[key]; else ch[key] = true; save(); render(); return; }
    if (a === "water") {
      const k = keyOf(viewDate), i = Number(el.dataset.i), cur = state.water[k] || 0;
      state.water[k] = i + 1 === cur ? i : i + 1; save(); render();
      if (state.water[k] === state.waterGoal && cur < state.waterGoal) toast("Objetivo de água cumprido 💧");
      return;
    }
    if (a === "addsnack") { pickId = null; openSheet(`<div class="in"><h2>Apetece-te algo? 🍪</h2><p class="muted">Toca num snack para o juntar a este dia.</p>${snackGrid(true)}</div>`); return; }
    if (a === "snack") {
      addSnack(el.dataset.id);
      if (sheet.classList.contains("open")) closeSheet();
      render(); return;
    }
    if (a === "rmsnack") { const k = keyOf(viewDate); state.extras[k].splice(Number(el.dataset.i), 1); if (!state.extras[k].length) delete state.extras[k]; save(); render(); return; }
    if (a === "random") {
      const opts = SNACKS.filter((s) => s.id !== pickId); pickId = opts[Math.floor(Math.random() * opts.length)].id;
      viewDate = today(); render(); const s = snackById(pickId);
      toast(`Que tal: ${s.name}? Toca nele para adicionar`);
      document.querySelector(".snack.pick")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (a === "openday") { viewDate = fromKey(el.dataset.d); tab = "today"; render(); window.scrollTo({ top: 0 }); return; }
    if (a === "shop") {
      const sc = shopChecks(), id = el.dataset.id; if (sc[id]) delete sc[id]; else sc[id] = true; save();
      render(); if (SHOP.every((i) => sc[i.id])) { confetti(); toast("Lista completa! 🛒✨"); }
      return;
    }
    if (a === "pantry") { const sc = shopChecks(); SHOP.filter((i) => i.pantry).forEach((i) => (sc[i.id] = true)); save(); render(); toast("Básicos marcados 🧂"); return; }
    if (a === "hidehave") { state.hideHave = !state.hideHave; save(); render(); return; }
    if (a === "resetshop") { if (confirm("Recomeçar a lista de compras desta semana?")) { state.shop = {}; save(); render(); toast("Lista recomeçada"); } return; }
  });
  document.addEventListener("change", (e) => {
    if (e.target.dataset.act === "resetday") { state.resetDay = Number(e.target.value); state.shop = {}; save(); render(); toast(`A lista recomeça ao/à ${WD[state.resetDay]}`); }
  });
  document.querySelector(".tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; tab = b.dataset.tab; if (tab === "snacks") { pickId = null; viewDate = today(); } closeSheet(); render(); window.scrollTo({ top: 0 });
  });

  let lastToday = keyOf(today());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return; const t = keyOf(today());
    if (t !== lastToday) { if (keyOf(viewDate) === lastToday) viewDate = today(); lastToday = t; }
    render();
  });

  render();
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
})();
