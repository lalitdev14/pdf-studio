/* Current students page: photo grid of STUDENTS (msis-data.js) with search and cohort filter. */
(() => {
  const { $, esc, ini, isLi, uniq, val, LI } = U;
  const grid = $("spGrid"), search = $("spSearch"), cohort = $("spCohort");
  const list = [...STUDENTS].sort((a, b) => a.name.localeCompare(b.name));
  const cohorts = uniq(list.map(s => s.cohort));
  cohorts.forEach(c => cohort.add(new Option(c, c)));
  cohort.hidden = !cohorts.length;

  /** One profile: square photo (initials if missing), name and cohort; links to LinkedIn. */
  const card = s => {
    const li = isLi(s.linkedin), fb = `<span class="ini">${esc(ini(s.name))}</span>`;
    const photo = s.photo ? `<img src="${esc(s.photo)}" alt="Photo of ${esc(s.name)}" loading="lazy" data-fb="${esc(fb)}" onerror="this.outerHTML=this.dataset.fb">` : fb;
    const over = s.background || li ? `<span class="sp-over">${esc(s.background)}${li ? `<br><span class="li">${LI}LinkedIn</span>` : ""}</span>` : "";
    const body = `<span class="sp-photo">${photo}${over}</span><span class="sp-name">${esc(s.name)}</span>${s.cohort ? `<span class="sp-sub">${esc(s.cohort)}</span>` : ""}`;
    return `<li class="sp-card">${li ? `<a href="${esc(s.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(s.name)} on LinkedIn">${body}</a>` : `<div>${body}</div>`}</li>`;
  };

  const show = () => {
    const q = val(search), c = cohort.value;
    const shown = list.filter(s => s.name.toLowerCase().includes(q) && (!c || s.cohort === c));
    grid.innerHTML = shown.length ? shown.map(card).join("")
      : `<li style="grid-column:1/-1;color:var(--muted)">${list.length ? "No students match your search." : "No student profiles yet."}</li>`;
    $("spCount").textContent = `${shown.length} student${shown.length === 1 ? "" : "s"}`;
  };
  search.oninput = cohort.onchange = show;
  show();
})();
