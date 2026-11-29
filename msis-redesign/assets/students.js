/* Current students page: renders the STUDENTS list from msis-data.js as a photo grid. */
(function(){
  var grid=document.getElementById("spGrid"), count=document.getElementById("spCount"), q=document.getElementById("spSearch"), coh=document.getElementById("spCohort");
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  var li='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  var list=(typeof STUDENTS!=="undefined"?STUDENTS:[]).slice().sort(function(a,b){return a.name.localeCompare(b.name)});
  var cohorts=list.map(function(s){return s.cohort}).filter(function(c,i,a){return c&&a.indexOf(c)===i});
  if(cohorts.length){cohorts.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=c;coh.appendChild(o)})} else {coh.hidden=true}
  function card(s){
    var ini=s.name.split(" ").map(function(w){return w[0]}).join("").slice(0,2);
    var photo=s.photo?'<img src="'+esc(s.photo)+'" alt="Photo of '+esc(s.name)+'" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'ini\',textContent:\''+esc(ini)+'\'}))">':'<span class="ini">'+esc(ini)+'</span>';
    var okLink=/^https:\/\/(www\.)?linkedin\.com\//.test(s.linkedin||"");
    var over=(s.background||okLink)?'<span class="sp-over">'+(s.background?esc(s.background):'')+(okLink?'<br><span class="li">'+li+'LinkedIn</span>':'')+'</span>':'';
    var inner='<span class="sp-photo">'+photo+over+'</span><span class="sp-name">'+esc(s.name)+'</span>'+(s.cohort?'<span class="sp-sub">'+esc(s.cohort)+'</span>':'');
    return '<li class="sp-card">'+(okLink?'<a href="'+esc(s.linkedin)+'" target="_blank" rel="noopener" aria-label="'+esc(s.name)+' on LinkedIn">'+inner+'</a>':'<div>'+inner+'</div>')+'</li>';
  }
  function render(){
    var t=q.value.trim().toLowerCase(), c=coh.value;
    var shown=list.filter(function(s){return (!t||s.name.toLowerCase().indexOf(t)>-1)&&(!c||s.cohort===c)});
    grid.innerHTML=shown.length?shown.map(card).join(""):'<li style="grid-column:1/-1;color:var(--muted)">'+(list.length?'No students match your search.':'No student profiles yet.')+'</li>';
    count.textContent=shown.length+(shown.length===1?" student":" students");
  }
  q.addEventListener("input",render); coh.addEventListener("change",render); render();
})();
