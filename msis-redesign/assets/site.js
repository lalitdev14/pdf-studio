/* Shared behaviour for MSIS and ITP pages: hero art, mobile menu, section highlighting. */
(function(){
  // ---------- Hero photo (data-hero="assets/images/hero/file.jpg"), else skyline art ----------
  var hero=document.querySelector(".phero[data-hero]");
  if(hero&&hero.dataset.hero){
    var probe=new Image();
    probe.onload=function(){hero.style.backgroundImage="url('"+hero.dataset.hero+"')";hero.classList.add("has-photo");var n=hero.querySelector(".photo-note");if(n)n.hidden=true};
    probe.src=hero.dataset.hero;
  }
  // ---------- Placeholder hero art: dusk skyline ----------
  var cv=document.getElementById("sky");
  function drawSky(){
    if(!cv) return;
    var r=cv.getBoundingClientRect(), d=window.devicePixelRatio||1, w=r.width, h=r.height;
    cv.width=w*d; cv.height=h*d; var g=cv.getContext("2d"); g.scale(d,d);
    var sky=g.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,"#2b0a3d"); sky.addColorStop(.45,"#6e1a3a"); sky.addColorStop(.8,"#c4483f"); sky.addColorStop(1,"#e88a5a");
    g.fillStyle=sky; g.fillRect(0,0,w,h);
    var seed=7; function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
    [[.55,"#3d1528",.55],[.35,"#1f0b17",.85]].forEach(function(L){
      var x=0; while(x<w){
        var bw=24+rnd()*70, bh=h*(L[0]*(.35+rnd()*.9)); if(rnd()<.08) bh*=1.5;
        g.fillStyle=L[1]; g.fillRect(x,h-bh,bw-2,bh);
        if(L[2]>.8){ for(var yy=h-bh+10; yy<h-8; yy+=12){ for(var xx=x+6; xx<x+bw-8; xx+=10){ if(rnd()<.28){ g.fillStyle="rgba(255,214,150,"+(.35+rnd()*.5)+")"; g.fillRect(xx,yy,4,5);} } } }
        x+=bw;
      }
    });
  }
  drawSky(); var rt; window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(drawSky,150)});


  // ---------- Mobile menu ----------
  var menuBtn=document.getElementById("menuBtn"), siteNav=document.getElementById("siteNav");
  menuBtn.addEventListener("click",function(){var o=siteNav.classList.toggle("open");menuBtn.setAttribute("aria-expanded",o)});

  // ---------- Highlight current section in sub-nav ----------
  var links=[].slice.call(document.querySelectorAll("#subnav a, .side ul a")).filter(function(l){return (l.getAttribute("href")||"").charAt(0)==="#"});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){links.forEach(function(l){l.classList.toggle("active",l.getAttribute("href")==="#"+en.target.id)})}
      });
    },{rootMargin:"-45% 0px -50% 0px"});
    links.forEach(function(l){var s=document.querySelector(l.getAttribute("href"));if(s)io.observe(s)});
  }
})();
