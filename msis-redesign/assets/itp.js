/* ITP page: project phase stepper (tabs plus previous / next buttons). */
(() => {
  const { $, tabs } = U;
  const PHASES = [
    ["01", "Inception", "Understand the organization, business objectives, users, constraints and existing systems to identify the solution requirements, the project scope and an initial plan."],
    ["02", "Elaboration", "Design a solution based on the requirements identified during inception."],
    ["03", "Construction", "Build a prototype solution, using modern GenAI code generation to reduce development time wherever that is meaningful and possible."],
    ["04", "Deployment", "Communicate results clearly, demonstrate the work, document decisions, package the solution, and work with the customer as needed to finalize deployment of the solution prototype."]
  ];
  let cur = 0;
  // Show phase i: earlier phases are marked done, prev/next disable at the ends.
  const go = tabs($("steps"), PHASES.map(([n, name]) => `<small>${n}</small><b>${name}</b>`), (i, btns) => {
    cur = i;
    btns.forEach((b, j) => b.classList.toggle("done", j < i));
    $("stext").textContent = PHASES[i][2];
    $("sprev").disabled = i === 0;
    $("snext").disabled = i === PHASES.length - 1;
  }, "step");
  $("sprev").onclick = () => go(cur - 1);
  $("snext").onclick = () => go(cur + 1);
})();
