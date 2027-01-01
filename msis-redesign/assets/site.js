/* Shared by every page: small helpers (window.U), side menu, mobile menu,
   hero art and highlighting the current section in the menus. */
(() => {
  // ---------- Helpers, also used by msis.js, itp.js and students.js ----------
  const $ = id => document.getElementById(id);

  /** Escape text for use inside HTML. */
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /** Two-letter initials, ignoring titles such as "Prof.". */
  const ini = name => name.replace(/^(Dr|Prof)\.\s*/, "").split(/\s+/).map(w => w[0]).join("").slice(0, 2);

  /** True for a LinkedIn profile URL. */
  const isLi = url => /^https:\/\/(www\.)?linkedin\.com\//.test(url || "");

  /** Unique, non-empty values in their original order. */
  const uniq = list => [...new Set(list.filter(Boolean))];

  /** Lower-cased, trimmed value of a text input. */
  const val = el => el.value.trim().toLowerCase();

  /** Round avatar: the photo, or initials when there is none or it fails to load. */
  const av = (photo, name) => {
    const fb = `<div class="av">${esc(ini(name))}</div>`;
    return photo ? `<img class="av" src="${esc(photo)}" alt="Photo of ${esc(name)}" loading="lazy" data-fb="${esc(fb)}" onerror="this.outerHTML=this.dataset.fb">` : fb;
  };

  /** Mark one button in a group as pressed and the rest as not. */
  const pick = (btns, on) => btns.forEach(b => b.setAttribute("aria-pressed", b === on));

  /** Create a single-choice button group in `box`; calls go(item) on click. */
  const chips = (box, items, go, cls = "chip") => {
    const btns = items.map(t => {
      const b = Object.assign(document.createElement("button"), { type: "button", className: cls, textContent: t });
      b.onclick = () => { pick(btns, b); go(t); };
      return box.appendChild(b);
    });
    pick(btns, btns[0]);
    return btns;
  };

  /** Accessible tab list in `box` (arrow keys move between tabs).
      show(i, buttons) renders tab i; returns a function that selects a tab. */
  const tabs = (box, labels, show, cls, start = 0) => {
    const sel = (i, focus) => {
      btns.forEach((b, j) => { b.setAttribute("aria-selected", i === j); b.tabIndex = i === j ? 0 : -1; });
      if (focus) btns[i].focus();
      show(i, btns);
    };
    const btns = labels.map((html, i) => {
      const b = Object.assign(document.createElement("button"), { type: "button", className: cls, innerHTML: html });
      b.setAttribute("role", "tab");
      b.onclick = () => sel(i);
      b.onkeydown = e => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); sel((i + d + btns.length) % btns.length, true); }
      };
      return box.appendChild(b);
    });
    sel(start);
    return sel;
  };

  /** LinkedIn icon used on student and alumni cards. */
  const LI = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';

  window.U = { $, esc, ini, isLi, uniq, val, av, pick, chips, tabs, LI };

  // ---------- Side menu: one definition for every page ----------
  // <aside id="sideMenu" data-page="msis|itp|students"> decides which group opens.
  const side = $("sideMenu");
  if (side) {
    const page = side.dataset.page || "msis";
    const M = page === "msis" ? "" : "index.html";   // MSIS page prefix
    const I = page === "itp" ? "" : "itp.html";      // ITP page prefix
    const P = "https://cs.nyu.edu/dynamic/masters/prospective-overview/";
    const N = "https://cs.nyu.edu/dynamic/masters/incoming-overview/";
    const D = "https://cs.nyu.edu/dynamic/masters/current-overview/";
    const groups = [
      ["MSIS program", M || "./", [   // heading doubles as a button to the MSIS page
        ["Overview", M + "#overview"],
        ["Why Now", M + "#why"],
        ["Requirements", M + "#requirements"],
        ["Courses", M + "#curriculum"],
        ["ITP Capstone", M + "#itp", "itp", page === "itp", [
          ["ITP course page", "itp.html", page === "itp"],
          ["Experience", I + "#experience"],
          ["Career pathway", I + "#career"],
          ["Approach", I + "#approach"],
          ["What you practice", I + "#practice"]]]]],
      ["People", null, [
        ["Alumni", M + "#careers"],
        ["Current Students", M + "#students"],
        ["Student profiles", "students.html", page === "students"],
        ["Faculty", M + "#faculty"],
        ["Advisor", M + "#advisor"]]],
      // The cs.nyu.edu MASTERS sidebar, link for link.
      ["Masters", null, [
        ["Prospective Students", P, "pros", true, [
          ["MSCS", P + "masters-in-computer-science-mscs/"],
          ["MSIS", P + "masters-of-science-in-information-systems-msis/", true],
          ["MS-CEI", "https://cs.nyu.edu/ms-cei/index.html"],
          ["FAQ", P + "masters-program-admissions-faqs/"]]],
        ["Incoming Students", N, "inc", false, [
          ["Checklist", N + "checklist-for-incoming-students/"],
          ["Orientation", N + "orientation-archive/"]]],
        ["Current Students", D, "cur", false, [
          ["MSCS Requirements", D + "requirements-for-masters-in-computer-science/"],
          ["MSIS Requirements", D + "requirements-for-masters-in-information-systems/"],
          ["MS-CEI Requirements", "https://cs.nyu.edu/ms-cei/program_requirements.html"],
          ["Student Advisement", D + "student-advisement/"],
          ["Registration", D + "registration-information-for-masters-students/"],
          ["Internships", D + "ms-internships/"],
          ["Research", D + "research-opportunities/"],
          ["Academic Integrity Policy", D + "policy-rules/"],
          ["Forms", D + "forms/"],
          ["FAQ", D + "faqs-for-current-masters-students/"]]],
        ["Resources", "https://cs.nyu.edu/dynamic/masters/resources/"]]]
    ];
    const chev = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    const link = ([t, href, here]) => `<li><a href="${href}"${here === true ? ' class="active" aria-current="page"' : ""}>${esc(t)}</a></li>`;
    // An item with a sub-list: the label goes to its section, the arrow opens the list.
    const item = it => {
      const [t, href, id, open, sub] = it;
      if (!sub) return link(it);
      return `<li class="has-sub"><div class="sub-head${open ? " open" : ""}"><a class="sub-link" href="${href}">${esc(t)}</a>` +
        `<button class="sub-toggle" type="button" aria-expanded="${open}" aria-controls="sub-${id}" aria-label="Show ${esc(t)} links">${chev}</button></div>` +
        `<ul class="sub" id="sub-${id}"${open ? "" : " hidden"}>${sub.map(link).join("")}</ul></li>`;
    };
    const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    // A group heading with a link is drawn as a button (MSIS program); the others are plain labels.
    const head = (title, href) => href ? `<a class="side-head" href="${href}">${title}${arrow}</a>` : `<h4>${title}</h4>`;
    side.innerHTML = groups.map(([title, href, items]) => `${head(title, href)}<ul>${items.map(item).join("")}</ul>`).join("") +
      `<a class="side-apply" href="${M}#apply">Apply for Fall 2027</a>`;

    /** Open or close a sub-list. */
    const toggle = (btn, open) => {
      btn.setAttribute("aria-expanded", open);
      btn.parentNode.classList.toggle("open", open);
      $(btn.getAttribute("aria-controls")).hidden = !open;
    };
    side.querySelectorAll(".sub-toggle").forEach(b => b.onclick = () => toggle(b, b.getAttribute("aria-expanded") !== "true"));
    side.querySelectorAll(".sub-link").forEach(a => a.addEventListener("click", () => toggle(a.nextElementSibling, true)));
  }

  // ---------- Department menu: the same links as the cs.nyu.edu top menu ----------
  const navList = $("navList");
  if (navList) {
    const C = "https://cs.nyu.edu/";
    const cal = ["Calendar", C + "dynamic/calendar/graduate/"];
    const menu = [
      ["About", C + "home/about/", [
        ["News & Events", C + "dynamic/news/"], ["Directions", C + "home/about/directions.html"],
        ["Contacts", C + "dynamic/about/contacts/"]]],
      ["Research", C + "dynamic/research/research-overview/", [
        ["Overview", C + "dynamic/research/research-overview/"], ["Centers", C + "dynamic/research/research-centers/"],
        ["Areas", C + "dynamic/research/areas/"], ["Faculty Achievements", C + "dynamic/people/achievements/"],
        ["Theses & Reports", C + "dynamic/reports/"], ["Colloquium", C + "dynamic/news/colloquium/"],
        ["Seminars", C + "home/research/seminars.html"]]],
      ["People", C + "home/people/", [
        ["Faculty", C + "dynamic/people/faculty/"], ["Researchers", C + "dynamic/people/researchers/"],
        ["Administration & Staff", C + "dynamic/people/staff/"], ["Ph.D. Students", C + "dynamic/people/phd_students/"],
        ["Alumni", C + "home/people/alumni.html"], ["In Memoriam", C + "home/people/in_memoriam.html"],
        ["Courant Directory (login required)", "https://cims.nyu.edu/webapps/directory/?hide_photos=1"]]],
      ["Undergraduates", C + "dynamic/undergraduates/overview/", [
        ["Overview", C + "dynamic/undergraduates/overview/"], ["CS Major", C + "dynamic/undergraduates/cs-major/"],
        ["CS Minor", C + "dynamic/undergraduates/cs-minor/"], ["Calendar", C + "dynamic/calendar/undergraduate/"],
        ["Resources", C + "dynamic/undergraduates/resources/"], ["Achievements", C + "dynamic/undergraduates/achievements/"]]],
      ["Masters", C + "dynamic/masters/prospective-overview/", [
        ["Prospective Students", C + "dynamic/masters/prospective-overview/"], ["Incoming Students", C + "dynamic/masters/incoming-overview/"],
        ["Current Students", C + "dynamic/masters/current-overview/"], cal,
        ["Resources", C + "dynamic/masters/resources/"], ["Achievements", C + "dynamic/achievements/masters/"]], true],
      ["Ph.D.", C + "dynamic/phd/index/", [
        ["Overview", C + "dynamic/phd/index/"], ["Admissions", C + "dynamic/phd/admissions/"],
        ["Degree Requirements", C + "dynamic/phd/degree_requirements/"], cal,
        ["Resources", C + "dynamic/phd/resources/"], ["Achievements", C + "dynamic/achievements/phd/"]]],
      ["Courses", C + "home/courses/", [
        ["Course Catalog", C + "dynamic/courses/catalog/"], ["Course Schedule", C + "dynamic/courses/schedule/"]]],
      ["Jobs", C + "home/jobs/", [
        ["Job Openings", C + "dynamic/jobs/openings/"], ["Prospective Employers", C + "dynamic/jobs/employers/"]]]
    ];
    const chev = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    // Each item: the label opens its section page; the arrow opens the dropdown.
    navList.innerHTML = menu.map(([t, href, sub, here], i) =>
      `<li><a href="${href}"${here ? ' aria-current="page"' : ""}>${esc(t)}</a>` +
      `<button class="nav-caret" type="button" aria-expanded="false" aria-controls="drop-${i}" aria-label="Show ${esc(t)} links">${chev}</button>` +
      `<ul class="drop" id="drop-${i}">${sub.map(([s, u]) => `<li><a href="${u}">${esc(s)}</a></li>`).join("")}</ul></li>`).join("");

    /** Open one dropdown and close the others (or close all with null). */
    const openDrop = li => navList.querySelectorAll(":scope > li").forEach(x => {
      const on = x === li && !x.classList.contains("open");
      x.classList.toggle("open", on);
      x.querySelector(".nav-caret").setAttribute("aria-expanded", on);
    });
    navList.querySelectorAll(".nav-caret").forEach(b => b.onclick = e => { e.stopPropagation(); openDrop(b.parentNode); });
    document.addEventListener("click", e => { if (!navList.contains(e.target)) openDrop(null); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") openDrop(null); });
  }

  // ---------- Site search: results from cs.nyu.edu only ----------
  const search = $("headSearch");
  if (search) search.onsubmit = e => {
    e.preventDefault();
    const q = $("siteSearch").value.trim();
    if (q) location.href = "https://www.google.com/search?q=" + encodeURIComponent("site:cs.nyu.edu " + q);
  };

  // ---------- Mobile menu ----------
  const btn = $("menuBtn"), nav = $("siteNav");
  if (btn && nav) btn.onclick = () => btn.setAttribute("aria-expanded", nav.classList.toggle("open"));

  // ---------- Hero: photo from data-hero, otherwise a drawn skyline ----------
  const hero = document.querySelector(".phero[data-hero]");
  if (hero && hero.dataset.hero) {
    const img = new Image();
    img.onload = () => {
      hero.style.backgroundImage = `url('${hero.dataset.hero}')`;
      hero.classList.add("has-photo");
    };
    img.src = hero.dataset.hero;
  }

  /** Draw the hero skyline (two rows of buildings with lit windows). */
  const sky = () => {
    const cv = $("sky");
    if (!cv) return;
    const { width: w, height: h } = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1, g = cv.getContext("2d");
    cv.width = w * dpr; cv.height = h * dpr; g.scale(dpr, dpr);
    const grad = g.createLinearGradient(0, 0, 0, h);
    [[0, "#2b0a3d"], [.45, "#4a0f7a"], [.8, "#7a2bbf"], [1, "#b56ee8"]].forEach(([o, c]) => grad.addColorStop(o, c));
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    let seed = 7;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;   // repeatable random
    [[.55, "#2a0f45", false], [.35, "#160629", true]].forEach(([tall, color, lit]) => {
      for (let x = 0; x < w;) {
        const bw = 24 + rnd() * 70;
        let bh = h * tall * (.35 + rnd() * .9);
        if (rnd() < .08) bh *= 1.5;
        g.fillStyle = color; g.fillRect(x, h - bh, bw - 2, bh);
        if (lit) for (let y = h - bh + 10; y < h - 8; y += 12) for (let wx = x + 6; wx < x + bw - 8; wx += 10)
          if (rnd() < .28) { g.fillStyle = `rgba(255,214,150,${.35 + rnd() * .5})`; g.fillRect(wx, y, 4, 5); }
        x += bw;
      }
    });
  };
  sky();
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(sky, 150); });

  // ---------- Highlight the section in view in the side menu and tabs ----------
  const links = [...document.querySelectorAll("#subnav a, .side ul a")].filter(a => a.getAttribute("href").startsWith("#"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => {
        if (a.getAttribute("aria-current") !== "page") a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
      });
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }
})();
