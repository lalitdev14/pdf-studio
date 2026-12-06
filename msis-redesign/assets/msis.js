/* MSIS page: hero replay, advisor finder, course explorer, requirements,
   tabs, alumni, students, recognition and faculty.
   Content comes from msis-data.js; helpers (U) from site.js. */
(() => {
  const { $, esc, av, isLi, uniq, val, pick, chips, tabs, LI } = U;

  /** Repeat a placeholder card n times. */
  const ph = (n, html) => html.repeat(n);
  /** Dashed "data needed" label. */
  const todo = t => `<span class="todo">${t}</span>`;
  /** "1 role" / "3 roles". */
  const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  /** LinkedIn link, only for a real profile URL. */
  const liLink = url => isLi(url) ? `<a class="li" href="${esc(url)}" target="_blank" rel="noopener">${LI}LinkedIn profile</a>` : "";
  /** Message shown across a whole grid when nothing matches. */
  const empty = (msg, tag = "div") => `<${tag} class="empty" style="grid-column:1/-1">${msg}</${tag}>`;

  // ---------- Hero: replay the Computer Science + Business animation ----------
  const merge = $("merge");
  $("replay").onclick = () => { merge.classList.remove("play"); void merge.offsetWidth; merge.classList.add("play"); };

  // ---------- Advisor finder: last names A–M and N–Z ----------
  const advisors = [...document.querySelectorAll(".contact[data-range]")], found = $("finderOut");
  $("lastName").oninput = e => {
    const name = e.target.value.trim(), first = name.charAt(0).toUpperCase();
    advisors.forEach(a => a.classList.remove("match", "dim"));
    if (!/[A-Z]/.test(first)) {
      found.innerHTML = name ? "Enter a last name that starts with a letter A to Z." : "A&ndash;M: Betty Tsang &middot; N&ndash;Z: Cristina Domingo";
      return;
    }
    const am = first <= "M";
    advisors[am ? 0 : 1].classList.add("match");
    advisors[am ? 1 : 0].classList.add("dim");
    found.textContent = "Your advisor: " + (am ? "Betty Tsang (btsang@cs.nyu.edu)" : "Cristina Domingo (cdomingo@cs.nyu.edu)");
  };

  // ---------- Copy buttons: copy the email, or select it if copying is blocked ----------
  document.querySelectorAll(".copy").forEach(b => b.onclick = () => {
    const flash = t => { b.textContent = t; setTimeout(() => b.textContent = "Copy", 1600); };
    const select = () => { getSelection().selectAllChildren(b.previousElementSibling); flash("Selected"); };
    try { navigator.clipboard.writeText(b.dataset.copy).then(() => flash("Copied"), select); } catch { select(); }
  });

  // ---------- Course explorer: filter by school, topic and search ----------
  const cf = { school: "all", topic: "All", q: "" }, schools = [...document.querySelectorAll(".seg button")];
  /** One course card; required courses get a badge, the capstone links to the ITP page. */
  const course = c => {
    const stern = c.school === "stern";
    const body = (c.capstone || c.required ? '<span class="badge">Required</span>' : "") +
      `<span class="code"><span class="dot ${stern ? "s" : "k"}"></span>${esc(c.code)}</span><h3>${esc(c.name)}</h3>` +
      `<div class="meta"><span>${stern ? "Stern" : "Courant CS"}</span><span>${esc(c.topic)}</span></div>`;
    return c.capstone ? `<a class="course capstone" href="${ITP_URL}">${body}</a>` : `<div class="course${c.required ? " required" : ""}">${body}</div>`;
  };
  const showCourses = () => {
    const list = courses.filter(c => (cf.school === "all" || c.school === cf.school) &&
      (cf.topic === "All" || c.topic === cf.topic) && (c.name + " " + c.code).toLowerCase().includes(cf.q));
    $("courses").innerHTML = list.length ? list.map(course).join("") : empty("No sample courses match. Try another topic or clear the search.");
  };
  chips($("chips"), ["All", ...uniq(courses.map(c => c.topic))], t => { cf.topic = t; showCourses(); });
  schools.forEach(b => b.onclick = () => { pick(schools, b); cf.school = b.dataset.school; showCourses(); });
  $("courseSearch").oninput = e => { cf.q = val(e.target); showCourses(); };
  showCourses();

  // ---------- Requirements: how the courses add up (REQS in msis-data.js) ----------
  const bar = [...document.querySelectorAll(".splitbar button")], detail = $("reqDetail");
  const showReqs = side => {
    const r = REQS[side];
    detail.innerHTML = `<h3>${r.title}</h3><p class="req-intro">${r.intro}</p><ul class="req-rows">` +
      r.rows.map(([n, what, note]) => `<li><b>${n}</b><span><strong>${esc(what)}</strong><small>${esc(note)}</small></span></li>`).join("") + "</ul>" +
      (side === "all"
        ? '<p class="req-foot">Select Stern or Courant above to see how its 5 courses break down.</p>'
        : `<p class="req-foot"><a href="#curriculum" data-jump>Browse ${side === "stern" ? "Stern" : "Courant"} courses in the course list &rarr;</a></p>`);
    const jump = detail.querySelector("[data-jump]");
    if (jump) jump.onclick = () => schools.find(b => b.dataset.school === side).click();
  };
  // Clicking the selected side again returns to the overview.
  bar.forEach(b => b.onclick = () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    bar.forEach(x => x.setAttribute("aria-pressed", on && x === b));
    showReqs(on ? b.dataset.side : "all");
  });
  showReqs("all");

  // ---------- Typical roles by employer type ----------
  const CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  tabs($("careerTabs"), careers.map(c => `<span>${c.label}</span><small>${count(c.roles.length, "role")}</small>`), i => {
    const c = careers[i];
    $("careerPanel").innerHTML = `<p class="eyebrow">At ${c.label.toLowerCase()}</p><h3 style="margin-top:8px;font-size:1.5rem">${count(c.roles.length, "typical role")}</h3>` +
      `<div class="roles">${c.roles.map(r => `<div class="role">${CHECK}${esc(r)}</div>`).join("")}</div>`;
  }, "tab", 1);

  // ---------- Technology trends ----------
  tabs($("trendTabs"), trends.map(t => esc(t.area)), i => {
    const t = trends[i];
    $("trendPanel").innerHTML = `<h3>${esc(t.area)}</h3><ul>${t.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` +
      `<p class="src" style="margin-top:18px">Related MSIS sample courses</p><div class="rel">${t.rel.map(([code, name]) => `<span><code>${code}</code>${esc(name)}</span>`).join("")}</div>`;
  }, "ttab");

  // ---------- Alumni outcome figures ----------
  $("alumniStats").innerHTML = ALUMNI.stats.map(s => `<div class="stat">${s.value ? `<b>${esc(s.value)}</b>` : '<b class="none">&mdash;</b>'}` +
    `<span>${esc(s.label)}</span>${s.value ? "" : `<span>${todo("Data needed")}</span>`}</div>`).join("");

  // ---------- Internship companies: search, A–Z filter, first 18 then all ----------
  const comps = [...INTERNSHIPS].sort((a, b) => a.localeCompare(b)), co = { q: "", letter: "All", all: false }, more = $("coMore");
  const showComps = () => {
    const list = comps.filter(c => (co.letter === "All" || c[0].toUpperCase() === co.letter) && c.toLowerCase().includes(co.q));
    const short = !co.all && !co.q && co.letter === "All";
    $("coGrid").innerHTML = list.length
      ? list.slice(0, short ? 18 : list.length).map(c => `<li><i aria-hidden="true">${esc(c[0])}</i><span>${esc(c)}</span></li>`).join("")
      : '<li style="grid-column:1/-1;justify-content:center;color:var(--muted);font-weight:400">No companies match. Try another letter or search.</li>';
    more.hidden = !(list.length > 18 && !co.q && co.letter === "All");
    more.textContent = co.all ? "Show fewer" : `Show all ${list.length} companies`;
  };
  const letters = new Set(comps.map(c => c[0].toUpperCase()));
  chips($("coLetters"), ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], l => { co.letter = l; showComps(); }, "")
    .forEach(b => b.disabled = b.textContent !== "All" && !letters.has(b.textContent));
  $("coCount").textContent = comps.length + " companies";
  $("coSearch").oninput = e => { co.q = val(e.target); showComps(); };
  more.onclick = () => { co.all = !co.all; showComps(); };
  showComps();

  // ---------- Current students (STUDENTS in msis-data.js) ----------
  const sf = { q: "", cohort: "All" };
  const showStudents = () => {
    if (!STUDENTS.length) {
      $("stuGrid").innerHTML = ph(6, `<div class="stu ph"><div class="av">?</div><div><b>Student name</b><small>Cohort</small><span class="li">${LI}LinkedIn profile</span></div></div>`);
      return;
    }
    const list = STUDENTS.filter(s => (sf.cohort === "All" || s.cohort === sf.cohort) && s.name.toLowerCase().includes(sf.q));
    $("stuGrid").innerHTML = list.length ? list.map(s => `<div class="stu">${av(s.photo, s.name)}<div><b>${esc(s.name)}</b>` +
      `<small>${esc([s.cohort, s.background].filter(Boolean).join(" · "))}</small>${liLink(s.linkedin)}</div></div>`).join("") : empty("No students match your search.");
  };
  if (STUDENTS.length) {
    $("stuNote").hidden = true;
    chips($("stuCohorts"), ["All", ...uniq(STUDENTS.map(s => s.cohort))], c => { sf.cohort = c; showStudents(); });
  } else $("stuCohorts").hidden = true;
  $("stuSearch").oninput = e => { sf.q = val(e.target); showStudents(); };
  showStudents();

  // ---------- Alumni spotlights ----------
  $("spots").innerHTML = ALUMNI.spotlights.length
    ? ALUMNI.spotlights.map(a => {
        const role = [a.title, a.company].filter(Boolean).join(", ");
        const year = a.year ? `, <span style="white-space:nowrap">MSIS &rsquo;${esc(String(a.year).slice(-2))}</span>` : "";
        return `<div class="spot"><div class="who">${av(a.photo, a.name)}<div><b>${esc(a.name)}${year}</b>${role ? `<span>${esc(role)}</span>` : ""}` +
          `${liLink(a.linkedin)}</div></div>${a.quote ? `<p>&ldquo;${esc(a.quote)}&rdquo;</p>` : ""}</div>`;
      }).join("")
    : ph(3, `<div class="spot ph"><div class="who"><div class="av">?</div><div><b>Alumni name, MSIS &rsquo;YY</b><span>Job title, Company</span></div></div><p>A short quote about how the MSIS shaped their career.</p><span>${todo("Story needed")}</span></div>`);

  // ---------- Recognition: highlight tiles, analyst quotes, rankings ----------
  const R = RECOGNITION;
  if (R.rankings.length || R.quotes.length || R.highlights.length) $("recNote").hidden = true;
  const tiles = R.highlights.length ? R.highlights : [
    { title: "Ranking highlight", text: "A headline ranking or award for the program.", ph: 1 },
    { title: "Diverse community", text: "A story about MSIS students and their backgrounds.", ph: 1 },
    { title: "Leader in innovation", text: "A Courant or Stern research or industry highlight.", ph: 1 }];
  $("hlTiles").innerHTML = tiles.slice(0, 3).map(h => {
    const tag = h.url ? "a" : "div", art = h.image ? ` style="background-image:url('${esc(h.image)}')"` : "";
    return `<${tag} class="hl"${h.url ? ` href="${esc(h.url)}"` : ""}><div class="art"${art}></div><div class="cap"><h3>${esc(h.title)}</h3>` +
      `<p>${esc(h.text)}</p>${h.ph ? todo("Story needed") : ""}</div></${tag}>`;
  }).join("");
  const quotes = R.quotes.length ? R.quotes : Array(3).fill({ quote: "A short quote from an industry analyst or publication about the program.", name: "Analyst name", org: "Firm or publication", ph: 1 });
  $("quotes").innerHTML = quotes.map(q => `<figure class="qcard${q.ph ? " ph" : ""}"><blockquote>${esc(q.quote)}</blockquote><figcaption><b>${esc(q.name)}</b>${esc(q.org)}` +
    `${q.url ? ` &middot; <a href="${esc(q.url)}">Read</a>` : ""}${q.ph ? `<br><span class="todo" style="margin-top:8px">Quote needed</span>` : ""}</figcaption></figure>`).join("");
  const ranks = R.rankings.length ? R.rankings : Array(2).fill({ headline: "#N in Category", source: "Ranking publisher", ph: 1 });
  $("ranks").innerHTML = ranks.map(r => `<div class="rank"><h3>${esc(r.headline)}</h3><p>${r.url ? `<a href="${esc(r.url)}">${esc(r.source)}</a>` : esc(r.source)}</p>` +
    `${r.ph ? todo("Ranking needed") : ""}</div>`).join("");
  const rankMore = $("ranksMore");
  if (R.moreUrl) rankMore.href = R.moreUrl; else rankMore.hidden = true;

  // ---------- Faculty (FACULTY in msis-data.js), padded to 4 with placeholders ----------
  const people = FACULTY.map(f => `<div class="person">${av(f.photo, f.name)}<div><h3>${esc(f.name).replace(/-/g, "‑")}</h3><p>${esc(f.title)}</p>` +
    `<div class="tags"><span>${esc(f.school)}</span>${(f.courses || []).map(([t, url]) => `<a href="${url}">${esc(t)}</a>`).join("")}</div></div></div>`);
  ["Courant", "Stern", "Courant"].slice(0, Math.max(0, 4 - FACULTY.length)).forEach(s => people.push(
    `<div class="person ph"><div class="av">?</div><div><h3>Faculty name</h3><p>Title</p><div class="tags"><span>${s}</span>${todo("Profile needed")}</div></div></div>`));
  $("facultyList").innerHTML = people.join("");
})();
