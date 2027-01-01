{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const map = (a, f) => (a || []).map(f).join("");

  // Мову задає сторінка: index.html українська, en/index.html англійська
  const TEXT = {
    uk: { all: "Усі", open: "Відкрити кейс", back: "← Усі кейси", video: "Дивитися відео", problem: "Проблема", how: "Як це працює", safe: "Надійність", example: "Приклад", shots: "Скриншоти", stack: "Технології", next: "Наступний кейс", go: "Відкрити", zoom: "Збільшити" },
    en: { all: "All", open: "Open case study", back: "← All case studies", video: "Watch the video", problem: "The problem", how: "How it works", safe: "Reliability", example: "Example", shots: "Screenshots", stack: "Tech stack", next: "Next case study", go: "Open", zoom: "Enlarge" }
  };
  const lang = document.documentElement.lang;
  const t = TEXT[lang];
  const root = lang === "en" ? "../" : "";
  const pageTitle = document.title;
  const otherLang = $("lang").getAttribute("href");

  // Кейс потрібною мовою; якщо перекладу немає, лишається українська
  function loc(p) {
    if (lang !== "en" || !p.en) return p;
    const e = p.en;
    return {
      ...p, ...e,
      cover: { ...p.cover, alt: e.cover || p.cover.alt },
      gallery: (p.gallery || []).map((g, i) => ({ ...g, alt: e.gallery?.[i] || g.alt }))
    };
  }

  const pic = i => `<img src="${root + esc(i.src)}" alt="${esc(i.alt)}"${i.flow ? ' class="flow"' : ""}>`;
  const zoom = i => `<button class="zoom" aria-label="${t.zoom}: ${esc(i.alt)}">${pic(i)}</button>`;
  const nums = m => map(m, ([n, d]) => `<div><dt>${esc(n)}</dt><dd>${esc(d)}</dd></div>`);
  const meta = p => `<p class="meta"><span>${esc(p.type)}</span><span>${esc(p.client)}</span>${p.note ? `<span>${esc(p.note)}</span>` : ""}</p>`;

  // Список кейсів: фільтр і кнопка «Дивитися більше»
  let type = "";
  let open = false;
  function drawList() {
    const types = new Map(PROJECTS.map(p => [p.type, loc(p).type]));
    $("chips").innerHTML = map([["", t.all], ...types], ([key, name]) =>
      `<button data-type="${esc(key)}" aria-pressed="${key === type}">${esc(name)}</button>`);
    const found = PROJECTS.filter(p => !type || p.type === type);
    $("list").innerHTML = map((open ? found : found.slice(0, SHOW_FIRST)).map(loc), p => `
      <a class="case" href="#case-${esc(p.id)}">
        <div class="shot">${pic(p.cover)}</div>
        <div class="info">${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
          <dl class="nums">${nums(p.metrics.slice(0, 2))}</dl>
          <span class="more">${t.open}</span></div>
      </a>`);
    $("all").hidden = open || found.length <= SHOW_FIRST;
  }
  $("chips").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    type = b.dataset.type;
    drawList();
    $("chips").querySelector("[aria-pressed=true]").focus();
  });
  $("all").addEventListener("click", () => {
    open = true;
    drawList();
    $("list").children[SHOW_FIRST].focus({ preventScroll: true });
  });

  // Сторінка одного кейсу
  function drawCase(project) {
    const p = loc(project);
    const next = loc(PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length]);
    $("case").innerHTML = `
      <section class="hero"><div class="wrap" style="display:block;padding-block:0"><div class="top">
        <a class="back" href="#cases">${t.back}</a>
        <h1 tabindex="-1">${esc(p.title)}</h1>${meta(p)}
        <p class="lead" style="margin:16px 0 0">${esc(p.summary)}</p>
        ${p.video ? `<div class="row"><a class="btn main" href="${esc(p.video)}">${t.video}</a></div>` : ""}
      </div></div></section>
      <section class="wrap"><dl class="big">${nums(p.metrics)}</dl><div class="cover">${zoom(p.cover)}</div></section>
      <section class="band"><div class="wrap two">
        <div><h2>${t.problem}</h2><ul class="list">${map(p.problem, x => `<li>${esc(x)}</li>`)}</ul></div>
        <div><h2>${t.how}</h2><ol class="chain">${map(p.steps, ([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`)}</ol></div>
      </div></section>
      <section class="band tone"><div class="wrap two">
        <div><h2>${t.safe}</h2><ul class="list">${map(p.details, x => `<li>${esc(x)}</li>`)}</ul></div>
        ${p.example?.length ? `<div><h2>${t.example}</h2><div class="chat">${map(p.example, ([a, b]) => `<p><b>${esc(a)}</b>${esc(b)}</p>`)}</div></div>` : ""}
      </div></section>
      <section class="band"><div class="wrap">
        ${p.gallery?.length ? `<h2 class="sub">${t.shots}</h2><div class="shots">${map(p.gallery, i => `<figure>${zoom(i)}<figcaption>${esc(i.alt)}</figcaption></figure>`)}</div>` : ""}
        <h2 class="sub" style="margin-top:40px">${t.stack}</h2><ul class="tags">${map(p.stack, x => `<li>${esc(x)}</li>`)}</ul>
        ${next.id !== p.id ? `<div class="next" style="margin-top:64px"><div><p class="lead">${t.next}</p><h3>${esc(next.title)}</h3></div><a class="btn" href="#case-${esc(next.id)}">${t.go}</a></div>` : ""}
      </div></section>`;
  }

  // Головна або кейс: визначає адреса
  let shown = null;
  function route(first) {
    const key = location.hash.slice(1);
    $("lang").setAttribute("href", otherLang + location.hash);

    // Контакти є і на головній, і на сторінці кейсу, тож сторінку не змінюємо
    if (key !== "contact" || first) shown = PROJECTS.find(x => "case-" + x.id === key) || null;
    $("home").hidden = !!shown;
    $("case").hidden = !shown;
    document.title = shown ? loc(shown).title : pageTitle;
    if (shown && key !== "contact") drawCase(shown);

    if (key.startsWith("case-") && shown) {
      scrollTo({ top: 0, behavior: "instant" });
      if (!first) $("case").querySelector("h1").focus({ preventScroll: true });
    } else if (key) $(key)?.scrollIntoView({ behavior: "instant" });
    else if (!first) scrollTo({ top: 0, behavior: "instant" });
  }
  addEventListener("hashchange", () => route(false));

  // Збільшення картинок
  document.addEventListener("click", e => {
    const img = e.target.closest(".zoom")?.querySelector("img");
    if (!img) return;
    Object.assign($("full"), { src: img.src, alt: img.alt, className: img.className });
    $("box").showModal();
  });
  $("box").addEventListener("click", () => $("box").close());

  // Фото та відео
  function drawCreative() {
    $("creative").hidden = !CREATIVE.length;
    $("gal").innerHTML = map(CREATIVE, c => {
      const title = esc(lang === "en" && c.en || c.title);
      return `<figure>${/\.(mp4|webm)$/i.test(c.src)
        ? `<video src="${root + esc(c.src)}" controls preload="metadata" playsinline></video>`
        : `<img src="${root + esc(c.src)}" alt="${title}">`}<figcaption>${title}</figcaption></figure>`;
    });
  }

  drawList();
  drawCreative();
  route(true);

  // Після завантаження шрифтів висота сторінки змінюється, тож уточнюємо позицію розділу
  let moved = false;
  for (const x of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(x, () => moved = true, { once: true, passive: true });
  addEventListener("load", () => document.fonts.ready.then(() => {
    const key = location.hash.slice(1);
    if (key && !moved && !shown) $(key)?.scrollIntoView({ behavior: "instant" });
  }));
}
