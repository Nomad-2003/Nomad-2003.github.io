{
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lang = "ar";
  const t = (k) => S.i18n[lang][k] ?? k;
  const L = (o) => (o && (o[lang] ?? o.ar ?? o.en)) || "";

  const playIcon = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="#14122b"/></svg>';
  const icons = {
    cap:   '<path d="M2 9l10-5 10 5-10 5z" fill="#14122b"/><path d="M6 11v5c3 3 9 3 12 0v-5l-6 3z" fill="#14122b"/>',
    pad:   '<rect x="2" y="7" width="20" height="11" rx="5" fill="#14122b"/><path d="M7 10v5M4.5 12.5h5" stroke="#fff" stroke-width="2"/><circle cx="16" cy="11" r="1.5" fill="#fff"/><circle cx="18.5" cy="14" r="1.5" fill="#fff"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="2" fill="#14122b"/><path d="M8 20l4-4 4 4" stroke="#14122b" stroke-width="2" fill="none"/><path d="M7 9h7M7 12h4" stroke="#fff" stroke-width="2"/>',
    film:  '<rect x="3" y="5" width="18" height="14" rx="2" fill="#14122b"/><path d="M10 9v6l5-3z" fill="#fff"/>',
    star:  '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21l1.4-7L2 9.3l7-.8z" fill="#14122b"/>',
    lock:  '<rect x="5" y="10" width="14" height="10" rx="2" fill="#14122b"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#14122b" stroke-width="2.5" fill="none"/>'
  };

  /* ---------- renderers ---------- */
  const galIcon = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#14122b" stroke-width="2.4"/><circle cx="9" cy="10" r="2" fill="#14122b"/><path d="M4 18l6-6 4 4 3-3 3 3" fill="none" stroke="#14122b" stroke-width="2.2"/></svg>';
  let filter = "all";
  const ytOf = (p) => (p.media || []).find((m) => m.type === "youtube" && m.id);
  function coverOf(p) {
    if (p.cover) return p.cover;
    const y = ytOf(p); if (y) return "https://i.ytimg.com/vi/" + y.id + "/hqdefault.jpg";
    const im = (p.media || []).find((m) => (m.type === "image" && m.src) || (m.type === "video" && m.poster));
    return im ? (im.src && im.type === "image" ? im.src : im.poster) : "";
  }
  function renderFilters() {
    const cats = Object.keys(S.categories || {}).filter((c) => S.projects.some((p) => p.cat === c));
    $("#filters").innerHTML = ["all", ...cats].map((c) =>
      `<button type="button" class="chip${c === filter ? " on" : ""}" data-c="${esc(c)}" aria-pressed="${c === filter}">${esc(c === "all" ? t("all") : L(S.categories[c]))}</button>`).join("");
  }
  const PAGE = 6;
  let expanded = false;
  function renderProjects() {
    renderFilters();
    const list = S.projects.map((p, i) => [p, i]).filter(([p]) => filter === "all" || p.cat === filter);
    const shown = expanded ? list : list.slice(0, PAGE);
    const mb = $("#moreBtn");
    mb.hidden = list.length <= PAGE;
    mb.textContent = expanded ? t("less") : `${t("more")} (+${list.length - PAGE})`;
    mb.setAttribute("aria-expanded", String(expanded));
    $("#projects").innerHTML = shown.map(([p, i]) => {
      const cv = coverOf(p);
      const isVid = !!(p.media || []).find((m) => m.type === "youtube" || m.type === "video");
      const pv = p.preview ? `<video class="pv" muted loop playsinline preload="none" data-src="${esc(p.preview)}"></video>` : "";
      const thumb = cv ? `<img src="${esc(cv)}" alt="" loading="lazy">` : `<span class="num">${i + 1}</span>`;
      const cat = S.categories && S.categories[p.cat] ? `<span>${esc(L(S.categories[p.cat]))}</span>` : "";
      const tags = cat + (p.tags || []).map((x) => `<span>${esc(x)}</span>`).join("") + (p.year ? `<span>${esc(p.year)}</span>` : "");
      return `<button class="proj rv" type="button" data-i="${i}" aria-label="${esc(t("media"))}: ${esc(L(p.title))}">
        <div class="thumb t${i % 3}">${thumb}${pv}<span class="lvl">${esc(t("level"))} ${i + 1}</span><span class="playbtn">${isVid ? playIcon : galIcon}</span></div>
        <div class="pbody"><h3 class="display">${esc(L(p.title))}</h3><p>${esc(L(p.desc))}</p>${tags ? `<div class="tags">${tags}</div>` : ""}</div>
      </button>`;
    }).join("");
  }
  const hoverOK = window.matchMedia && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
  $("#projects").addEventListener("mouseover", (e) => {
    if (!hoverOK) return; const c = e.target.closest(".proj"); if (!c || c.contains(e.relatedTarget)) return;
    const v = c.querySelector(".pv"); if (!v) return;
    if (!v.src) v.src = v.dataset.src;
    v.classList.add("on"); const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  });
  $("#projects").addEventListener("mouseout", (e) => {
    const c = e.target.closest(".proj"); if (!c || c.contains(e.relatedTarget)) return;
    const v = c.querySelector(".pv"); if (v) { v.pause(); v.classList.remove("on"); }
  });
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; filter = b.dataset.c; expanded = false; renderProjects(); observe(); });
  $("#moreBtn").addEventListener("click", () => {
    expanded = !expanded; renderProjects(); observe();
    if (!expanded) $("#work").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function renderAch() {
    $("#ach").innerHTML = S.achievements.map((a) => `
      <div class="card badge rv${a.locked ? " locked" : ""}">
        <span class="ic"><svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">${icons[a.icon] || icons.pad}</svg></span>
        <div><h3 class="display">${esc(L(a.title))}</h3><p>${esc(L(a.desc))}</p>${a.link ? `<a class="ach-link" href="${esc(a.link.href)}" target="_blank" rel="noopener">${esc(L(a.link))} ↗</a>` : ""}</div>
      </div>`).join("");
  }

  function renderStatic() {
    $("#skills").innerHTML = (S.skills ? S.skills[lang] : []).map((x) => `<li>${esc(x)}</li>`).join("");
    $("#tools").innerHTML = S.tools.map((x) => `<li>${esc(x)}</li>`).join("");
    const words = [t("roles").split("·").map((s) => s.trim()), S.tools.map((x) => x.replace(/ \(.*\)/, ""))].flat();
    const row = words.map((w) => `<span>${esc(w)}</span>`).join("");
    $("#ticker").innerHTML = row + row;
  }

  function applyLang(l) {
    lang = S.i18n[l] ? l : "ar";
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.title = t("metaTitle");
    document.querySelectorAll(".note").forEach((n) => { n.hidden = !t("sampleNote"); });
    renderProjects(); renderAch(); renderStatic(); observe();
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  /* ---------- links ---------- */
  const k = S.links;
  $("#lnEmail").href = "mailto:" + k.email;
  $("#emailText").textContent = k.email;
  $("#lnBehance").href = k.behance;
  $("#lnLinked").href = k.linkedin;
  $("#lnCv").href = k.cv;
  $("#cvHero").href = k.cv;
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  function observe() {
    document.querySelectorAll(".rv:not(.in)").forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io ? io.observe(el) : el.classList.add("in");
    });
  }

  /* ---------- video modal ---------- */
  const modal = $("#modal"), frame = $("#frame");
  let cur = null;
  function mediaHTML(m, title) {
    if (!m) return `<div class="soon">${esc(t("soon"))}</div>`;
    if (m.type === "youtube") return m.id
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : `<div class="soon">${esc(t("soon"))}</div>`;
    if (m.type === "video") return m.src
      ? `<video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} controls autoplay playsinline preload="metadata"></video>`
      : `<div class="soon">${esc(t("soon"))}</div>`;
    if (m.type === "image") return m.src ? `<img src="${esc(m.src)}" alt="${esc(title)}">` : `<div class="soon">${esc(t("soonImg"))}</div>`;
    if (m.type === "behance") return m.id
      ? `<div class="be"><iframe src="https://www.behance.net/embed/project/${encodeURIComponent(m.id)}?ilo0=1" title="${esc(title)}" allowfullscreen loading="lazy" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="btn yellow" href="https://www.behance.net/gallery/${encodeURIComponent(m.id)}" target="_blank" rel="noopener">${esc(t("viewBehance"))}</a></div>`
      : `<div class="soon">${esc(t("soonImg"))}</div>`;
    return "";
  }
  function show(k) {
    const p = S.projects[cur], m = (p.media || [])[k];
    frame.innerHTML = mediaHTML(m, L(p.title));
    document.querySelectorAll("#strip button").forEach((b, j) => b.classList.toggle("on", j === k));
    const yt = $("#mYt");
    yt.hidden = !(m && m.type === "youtube" && m.id);
    if (!yt.hidden) yt.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(m.id);
  }
  function openProject(i) {
    const p = S.projects[i]; if (!p) return;
    cur = i;
    const media = p.media || [];
    $("#strip").innerHTML = media.length > 1 ? media.map((m, j) => {
      const src = m.type === "youtube" && m.id ? "https://i.ytimg.com/vi/" + m.id + "/default.jpg" : m.type === "image" ? m.src : m.type === "video" ? (m.poster || "") : "";
      const lbl = m.type === "youtube" || m.type === "video" ? "▶" : m.type === "behance" ? "Bē" : String(j + 1);
      const vid = m.type === "youtube" || m.type === "video";
      return `<button type="button" data-k="${j}" aria-label="${j + 1}"${vid ? ' class="vid"' : ""}>${src ? `<img src="${esc(src)}" alt="">` : `<span>${lbl}</span>`}</button>`;
    }).join("") : "";
    $("#mTitle").textContent = L(p.title);
    $("#mDesc").textContent = L(p.desc);
    show(0);
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
  }
  $("#strip").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.k); });
  function closeModal() { if (modal.close) modal.close(); else modal.removeAttribute("open"); }
  $("#projects").addEventListener("click", (e) => { const b = e.target.closest(".proj"); if (b) openProject(+b.dataset.i); });
  $("#closeBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { if (!modal.open) frame.innerHTML = ""; });

  /* ---------- language ---------- */
  $("#langBtn").addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar"));
  let start = "ar";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    start = q || localStorage.getItem("lang") || "ar";
  } catch (e) {}
  applyLang(start);
}
