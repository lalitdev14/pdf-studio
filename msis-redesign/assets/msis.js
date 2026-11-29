/* MSIS page interactions. Needs msis-data.js loaded first. */
(function(){
  // ---------- Hero merge animation replay ----------
  var mg=document.getElementById("merge");
  document.getElementById("replay").addEventListener("click",function(){mg.classList.remove("play");void mg.offsetWidth;mg.classList.add("play")});


  // ---------- Advisor finder + copy ----------
  var ln=document.getElementById("lastName"), fo=document.getElementById("finderOut"), cards=[].slice.call(document.querySelectorAll(".contact[data-range]"));
  ln.addEventListener("input",function(){
    var c=(ln.value.trim().charAt(0)||"").toUpperCase();
    cards.forEach(function(k){k.classList.remove("match","dim")});
    if(!/[A-Z]/.test(c)){fo.innerHTML=ln.value.trim()?"Enter a last name that starts with a letter A to Z.":"A&ndash;M: Betty Tsang &middot; N&ndash;Z: Cristina Domingo";return}
    var am=c<="M", hit=cards[am?0:1];
    hit.classList.add("match"); cards[am?1:0].classList.add("dim");
    fo.innerHTML="Your advisor: "+(am?"Betty Tsang (btsang@cs.nyu.edu)":"Cristina Domingo (cdomingo@cs.nyu.edu)");
  });
  document.querySelectorAll(".copy").forEach(function(b){
    b.addEventListener("click",function(){
      var t=b.dataset.copy, done=function(){b.textContent="Copied";setTimeout(function(){b.textContent="Copy"},1600)};
      var fallback=function(){var m=b.previousElementSibling,r=document.createRange();r.selectNodeContents(m);var sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent="Selected";setTimeout(function(){b.textContent="Copy"},1600)};
      try{navigator.clipboard.writeText(t).then(done,fallback)}catch(e){fallback()}
    });
  });

  // ---------- Curriculum explorer ----------
  var state={school:"all",topic:"All",q:""};
  var topics=["All"].concat(courses.map(function(c){return c.topic}).filter(function(t,i,a){return a.indexOf(t)===i}));
  var chipsEl=document.getElementById("chips"), listEl=document.getElementById("courses");
  topics.forEach(function(t){
    var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=t;
    b.setAttribute("aria-pressed",t==="All");
    b.addEventListener("click",function(){state.topic=t;chipsEl.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===b)});render()});
    chipsEl.appendChild(b);
  });
  document.querySelectorAll(".seg button").forEach(function(b){
    b.addEventListener("click",function(){state.school=b.dataset.school;document.querySelectorAll(".seg button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});render()});
  });
  document.getElementById("courseSearch").addEventListener("input",function(e){state.q=e.target.value.trim().toLowerCase();render()});
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  // Round avatar: photo when given, initials otherwise (and if the photo fails to load)
  function avatar(photo,name,initials){
    var fallback='<div class="av">'+esc(initials)+'</div>';
    if(!photo) return fallback;
    return '<img class="av" src="'+esc(photo)+'" alt="Photo of '+esc(name)+'" loading="lazy" onerror="this.outerHTML=this.dataset.fb" data-fb="'+esc(fallback)+'">';
  }
  function render(){
    var shown=courses.filter(function(c){
      return (state.school==="all"||c.school===state.school)&&(state.topic==="All"||c.topic===state.topic)&&
        (!state.q||(c.name+" "+c.code).toLowerCase().indexOf(state.q)>-1);
    });
    if(!shown.length){listEl.innerHTML='<div class="empty" style="grid-column:1/-1">No sample courses match. Try another topic or clear the search.</div>';return}
    listEl.innerHTML=shown.map(function(c){
      var dot=c.school==="stern"?"s":"k", school=c.school==="stern"?"Stern":"Courant CS";
      var inner='<span class="code"><span class="dot '+dot+'"></span>'+esc(c.code)+'</span><h3>'+esc(c.name)+'</h3><div class="meta"><span>'+school+'</span><span>'+esc(c.topic)+'</span></div>';
      if(c.capstone) return '<a class="course capstone" href="'+ITP_URL+'"><span class="badge">Required</span>'+inner+'</a>';
      if(c.required) return '<div class="course required"><span class="badge">Required</span>'+inner+'</div>';
      return '<div class="course">'+inner+'</div>';
    }).join("");
  }
  render();

  // ---------- Requirements split bar: how the courses add up (no course lists; those live in the explorer) ----------
  var detail=document.getElementById("reqDetail");
  var BREAKDOWN={
    all:{title:"How the 13 courses add up", intro:"39 credits in total, 3 credits per course unless noted.", rows:[
      ["5","Stern School of Business","Business core and technology courses"],
      ["5","Courant Computer Science","Algorithms, core systems and CS electives"],
      ["1","Innovative Technology Projects","The required CSCI-GA.3812 capstone"],
      ["2","Electives","From either CS or Stern. At most 21 credits can be taken at Stern."]]},
    stern:{title:"Stern School of Business", intro:"5 of the 13 courses.", rows:[
      ["2","General business core courses","6 credits"],
      ["3","Technology courses","9 credits from Stern's technology (TECH-GB) courses"]]},
    courant:{title:"Courant Computer Science", intro:"5 of the 13 courses.", rows:[
      ["1","Fundamental Algorithms","CSCI-GA.1170, required"],
      ["2","Core systems courses","Two of: Data Communications and Networks, Operating Systems, Database Systems"],
      ["2","CS electives","Computing in Finance (MATH-GA.2041) can count as one"]]}
  };
  function showBreakdown(side){
    var d=BREAKDOWN[side];
    var html='<h3>'+d.title+'</h3><p class="req-intro">'+d.intro+'</p><ul class="req-rows">'+
      d.rows.map(function(r){return '<li><b>'+r[0]+'</b><span><strong>'+esc(r[1])+'</strong><small>'+esc(r[2])+'</small></span></li>'}).join("")+'</ul>';
    if(side==="all") html+='<p class="req-foot">Select Stern or Courant above to see how its 5 courses break down.</p>';
    else html+='<p class="req-foot"><a href="#curriculum" data-jump="'+side+'">Browse '+(side==="stern"?"Stern":"Courant")+' courses in the course list &rarr;</a></p>';
    detail.innerHTML=html;
    var jump=detail.querySelector("[data-jump]");
    if(jump) jump.addEventListener("click",function(){var t=document.querySelector('.seg button[data-school="'+side+'"]'); if(t) t.click();});
  }
  document.querySelectorAll(".splitbar button").forEach(function(b){
    b.addEventListener("click",function(){
      var on=b.getAttribute("aria-pressed")!=="true";
      document.querySelectorAll(".splitbar button").forEach(function(x){x.setAttribute("aria-pressed",on&&x===b)});
      showBreakdown(on?b.dataset.side:"all");
    });
  });
  showBreakdown("all");

  // ---------- Careers tabs ----------
  var tabsEl=document.getElementById("careerTabs"), panel=document.getElementById("careerPanel");
  var check='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  function showCareer(i){
    tabsEl.querySelectorAll(".tab").forEach(function(t,j){t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1});
    var c=careers[i];
    panel.innerHTML='<p class="eyebrow">At '+c.label.toLowerCase()+'</p><h3 style="margin-top:8px;font-size:1.5rem">'+c.roles.length+(c.roles.length===1?' typical role':' typical roles')+'</h3><div class="roles">'+
      c.roles.map(function(r){return '<div class="role">'+check+esc(r)+'</div>'}).join("")+'</div>';
  }
  careers.forEach(function(c,i){
    var b=document.createElement("button");b.className="tab";b.type="button";b.setAttribute("role","tab");
    b.innerHTML='<span>'+c.label+'</span><small>'+c.roles.length+(c.roles.length===1?' role':' roles')+'</small>';
    b.addEventListener("click",function(){showCareer(i)});
    b.addEventListener("keydown",function(e){
      if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();var n=(i+1)%careers.length;showCareer(n);tabsEl.children[n].focus()}
      if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();var p=(i-1+careers.length)%careers.length;showCareer(p);tabsEl.children[p].focus()}
    });
    tabsEl.appendChild(b);
  });
  showCareer(1);


  // ---------- Trend tabs ----------
  var tt=document.getElementById("trendTabs"), tp=document.getElementById("trendPanel");
  function showTrend(i){
    [].forEach.call(tt.children,function(b,j){b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1});
    var t=trends[i];
    tp.innerHTML='<h3>'+esc(t.area)+'</h3><ul>'+t.items.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
      '<p class="src" style="margin-top:18px">Related MSIS sample courses</p><div class="rel">'+t.rel.map(function(r){return '<span><code>'+r[0]+'</code>'+esc(r[1])+'</span>'}).join("")+'</div>';
  }
  trends.forEach(function(t,i){
    var b=document.createElement("button");b.className="ttab";b.type="button";b.setAttribute("role","tab");b.textContent=t.area;
    b.addEventListener("click",function(){showTrend(i)});
    b.addEventListener("keydown",function(e){var n=null;if(e.key==="ArrowDown"||e.key==="ArrowRight")n=(i+1)%trends.length;if(e.key==="ArrowUp"||e.key==="ArrowLeft")n=(i-1+trends.length)%trends.length;if(n!==null){e.preventDefault();showTrend(n);tt.children[n].focus()}});
    tt.appendChild(b);
  });
  showTrend(0);

  // ---------- Alumni outcomes ----------
  document.getElementById("alumniStats").innerHTML=ALUMNI.stats.map(function(st){
    return '<div class="stat">'+(st.value?'<b>'+esc(st.value)+'</b>':'<b class="none">&mdash;</b>')+'<span>'+esc(st.label)+'</span>'+(st.value?'':'<span><span class="todo">Data needed</span></span>')+'</div>';
  }).join("");

  // Internship companies: search, A-Z filter, show more
  var co={q:"",letter:"All",all:false}, coGrid=document.getElementById("coGrid"), coMore=document.getElementById("coMore"), coLetters=document.getElementById("coLetters");
  var comps=INTERNSHIPS.slice().sort(function(a,b){return a.localeCompare(b)});
  document.getElementById("coCount").textContent=comps.length+" companies";
  var present={}; comps.forEach(function(c){present[c.charAt(0).toUpperCase()]=1});
  ["All"].concat("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")).forEach(function(L){
    var b=document.createElement("button");b.type="button";b.textContent=L;b.setAttribute("aria-pressed",L==="All");
    if(L!=="All"&&!present[L]) b.disabled=true;
    b.addEventListener("click",function(){co.letter=L;[].forEach.call(coLetters.children,function(x){x.setAttribute("aria-pressed",x===b)});renderCo()});
    coLetters.appendChild(b);
  });
  document.getElementById("coSearch").addEventListener("input",function(e){co.q=e.target.value.trim().toLowerCase();renderCo()});
  coMore.addEventListener("click",function(){co.all=!co.all;renderCo()});
  function renderCo(){
    var list=comps.filter(function(c){return (co.letter==="All"||c.charAt(0).toUpperCase()===co.letter)&&(!co.q||c.toLowerCase().indexOf(co.q)>-1)});
    var limit=(co.all||co.q||co.letter!=="All")?list.length:18;
    coGrid.innerHTML=list.length?list.slice(0,limit).map(function(c){return '<li><i aria-hidden="true">'+esc(c.charAt(0))+'</i><span>'+esc(c)+'</span></li>'}).join(""):'<li style="grid-column:1/-1;justify-content:center;color:var(--muted);font-weight:400">No companies match. Try another letter or search.</li>';
    coMore.hidden=!(list.length>18&&!co.q&&co.letter==="All");
    coMore.textContent=co.all?"Show fewer":"Show all "+list.length+" companies";
  }
  renderCo();

  // Current students directory
  var stu={q:"",cohort:"All"}, stuGrid=document.getElementById("stuGrid"), stuCoh=document.getElementById("stuCohorts");
  var liIcon='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="currentColor"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
  if(STUDENTS.length){
    document.getElementById("stuNote").hidden=true;
    var cohorts=STUDENTS.map(function(x){return x.cohort}).filter(function(c,i,a){return c&&a.indexOf(c)===i});
    ["All"].concat(cohorts).forEach(function(c){
      var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=c;b.setAttribute("aria-pressed",c==="All");
      b.addEventListener("click",function(){stu.cohort=c;[].forEach.call(stuCoh.children,function(x){x.setAttribute("aria-pressed",x===b)});renderStu()});
      stuCoh.appendChild(b);
    });
  } else { stuCoh.hidden=true; }
  document.getElementById("stuSearch").addEventListener("input",function(e){stu.q=e.target.value.trim().toLowerCase();renderStu()});
  function renderStu(){
    if(!STUDENTS.length){
      stuGrid.innerHTML=[1,2,3,4,5,6].map(function(){return '<div class="stu ph"><div class="av">?</div><div><b>Student name</b><small>Cohort</small><span class="li">'+liIcon+'LinkedIn profile</span></div></div>'}).join("");
      return;
    }
    var list=STUDENTS.filter(function(x){return (stu.cohort==="All"||x.cohort===stu.cohort)&&(!stu.q||x.name.toLowerCase().indexOf(stu.q)>-1)});
    stuGrid.innerHTML=list.length?list.map(function(x){
      var ini=x.name.split(" ").map(function(w){return w[0]}).join("").slice(0,2);
      var link=/^https:\/\/(www\.)?linkedin\.com\//.test(x.linkedin||"")?'<a class="li" href="'+esc(x.linkedin)+'" target="_blank" rel="noopener">'+liIcon+'LinkedIn profile</a>':'';
      var av=avatar(x.photo,x.name,ini);
      return '<div class="stu">'+av+'<div><b>'+esc(x.name)+'</b><small>'+esc([x.cohort,x.background].filter(Boolean).join(" · "))+'</small>'+link+'</div></div>';
    }).join(""):'<div class="empty" style="grid-column:1/-1">No students match your search.</div>';
  }
  renderStu();
  var spots=document.getElementById("spots");
  if(ALUMNI.spotlights.length){
    spots.innerHTML=ALUMNI.spotlights.map(function(a){
      var ini=a.name.split(" ").map(function(w){return w[0]}).join("").slice(0,2);
      var role=[a.title,a.company].filter(Boolean).join(", ");
      var okLi=/^https:\/\/(www\.)?linkedin\.com\//.test(a.linkedin||"");
      return '<div class="spot"><div class="who">'+avatar(a.photo,a.name,ini)+'<div><b>'+esc(a.name)+(a.year?', <span style="white-space:nowrap">MSIS &rsquo;'+esc(String(a.year).slice(-2))+'</span>':'')+'</b>'+(role?'<span>'+esc(role)+'</span>':'')+
        (okLi?'<a class="li" href="'+esc(a.linkedin)+'" target="_blank" rel="noopener">'+liIcon+'LinkedIn profile</a>':'')+'</div></div>'+(a.quote?'<p>&ldquo;'+esc(a.quote)+'&rdquo;</p>':'')+'</div>';
    }).join("");
  } else {
    spots.innerHTML=[1,2,3].map(function(){return '<div class="spot ph"><div class="who"><div class="av">?</div><div><b>Alumni name, MSIS &rsquo;YY</b><span>Job title, Company</span></div></div><p>A short quote about how the MSIS shaped their career.</p><span><span class="todo">Story needed</span></span></div>'}).join("");
  }

  // ---------- Recognition ----------
  var R=RECOGNITION, anyRec=R.rankings.length||R.quotes.length||R.highlights.length;
  if(anyRec) document.getElementById("recNote").hidden=true;
  var hls=R.highlights.length?R.highlights:[{title:"Ranking highlight",text:"A headline ranking or award for the program.",ph:1},{title:"Diverse community",text:"A story about MSIS students and their backgrounds.",ph:1},{title:"Leader in innovation",text:"A Courant or Stern research or industry highlight.",ph:1}];
  document.getElementById("hlTiles").innerHTML=hls.slice(0,3).map(function(h){
    var tag=h.url?'a href="'+esc(h.url)+'"':'div';
    var art='<div class="art"'+(h.image?' style="background-image:url(\''+esc(h.image)+'\')"':'')+'></div>';
    return '<'+tag+' class="hl">'+art+'<div class="cap"><h3>'+esc(h.title)+'</h3><p>'+esc(h.text)+'</p>'+(h.ph?'<span class="todo">Story needed</span>':'')+'</div></'+(h.url?'a':'div')+'>';
  }).join("");
  var qs=R.quotes.length?R.quotes:[1,2,3].map(function(){return {quote:"A short quote from an industry analyst or publication about the program.",name:"Analyst name",org:"Firm or publication",ph:1}});
  document.getElementById("quotes").innerHTML=qs.map(function(q){
    return '<figure class="qcard'+(q.ph?' ph':'')+'"><blockquote>'+esc(q.quote)+'</blockquote><figcaption><b>'+esc(q.name)+'</b>'+esc(q.org)+(q.url?' &middot; <a href="'+esc(q.url)+'">Read</a>':'')+(q.ph?'<br><span class="todo" style="margin-top:8px">Quote needed</span>':'')+'</figcaption></figure>';
  }).join("");
  var rk=R.rankings.length?R.rankings:[{headline:"#N in Category",source:"Ranking publisher",ph:1},{headline:"#N in Category",source:"Ranking publisher",ph:1}];
  document.getElementById("ranks").innerHTML=rk.map(function(r){
    return '<div class="rank"><h3>'+esc(r.headline)+'</h3><p>'+(r.url?'<a href="'+esc(r.url)+'">'+esc(r.source)+'</a>':esc(r.source))+'</p>'+(r.ph?'<span class="todo">Ranking needed</span>':'')+'</div>';
  }).join("");
  var rm=document.getElementById("ranksMore"); if(R.moreUrl) rm.href=R.moreUrl; else rm.hidden=true;

  // ---------- Faculty ----------
  var fl=document.getElementById("facultyList");
  var fac=FACULTY.map(function(f){
    var ini=f.name.replace(/^(Dr|Prof)\.\s*/,"").split(" ").map(function(w){return w[0]}).join("").slice(0,2);
    var tags='<span>'+esc(f.school)+'</span>'+(f.courses||[]).map(function(c){return '<a href="'+c[1]+'">'+esc(c[0])+'</a>'}).join("");
    return '<div class="person">'+avatar(f.photo,f.name,ini)+'<div><h3>'+esc(f.name).replace(/-/g,'\u2011')+'</h3><p>'+esc(f.title)+'</p><div class="tags">'+tags+'</div></div></div>';
  });
  ["Courant","Stern","Courant"].slice(0,Math.max(0,4-FACULTY.length)).forEach(function(sch){
    fac.push('<div class="person ph"><div class="av">?</div><div><h3>Faculty name</h3><p>Title</p><div class="tags"><span>'+sch+'</span><span class="todo">Profile needed</span></div></div></div>');
  });
  fl.innerHTML=fac.join("");
})();
