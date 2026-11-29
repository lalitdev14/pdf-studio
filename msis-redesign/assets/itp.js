/* ITP page interactions: project phase stepper. */
(function(){
  // Project phases stepper
  var phases=[
    ["01","Inception","Understand the organization, business objectives, users, constraints and existing systems to identify the solution requirements, the project scope and an initial plan."],
    ["02","Elaboration","Design a solution based on the requirements identified during inception."],
    ["03","Construction","Build a prototype solution, using modern GenAI code generation to reduce development time wherever that is meaningful and possible."],
    ["04","Deployment","Communicate results clearly, demonstrate the work, document decisions, package the solution, and work with the customer as needed to finalize deployment of the solution prototype."]
  ];
  var stepsEl=document.getElementById("steps"), stext=document.getElementById("stext"), cur=0;
  function show(i){
    cur=i;
    [].forEach.call(stepsEl.children,function(b,j){b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1;b.classList.toggle("done",j<i)});
    stext.textContent=phases[i][2];
    document.getElementById("sprev").disabled=i===0; document.getElementById("snext").disabled=i===phases.length-1;
  }
  phases.forEach(function(p,i){
    var b=document.createElement("button");b.className="step";b.type="button";b.setAttribute("role","tab");
    b.innerHTML="<small>"+p[0]+"</small><b>"+p[1]+"</b>";
    b.addEventListener("click",function(){show(i)});
    b.addEventListener("keydown",function(e){var n=null;if(e.key==="ArrowRight")n=Math.min(i+1,3);if(e.key==="ArrowLeft")n=Math.max(i-1,0);if(n!==null){e.preventDefault();show(n);stepsEl.children[n].focus()}});
    stepsEl.appendChild(b);
  });
  document.getElementById("sprev").addEventListener("click",function(){show(Math.max(cur-1,0))});
  document.getElementById("snext").addEventListener("click",function(){show(Math.min(cur+1,3))});
  show(0);
})();
