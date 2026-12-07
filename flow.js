(function(){
"use strict";
var box=document.getElementById("flow");if(!box)return;
var $=function(i){return document.getElementById(i)};
var q=function(s){return box.querySelector('[data-s="'+s+'"]')};
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var wires={};[].forEach.call(box.querySelectorAll(".wire"),function(w){wires[w.dataset.w]=w});
function bar(id,v,t,ok){$("lb"+id).style.width=v+"%";$("lb"+id).className=ok?"ok":"ask";$("lv"+id).textContent=t}
function kern(name,state){var el=q(name),st=el.querySelector(".st");
  el.querySelector(".fbar i").style.width=state==="idle"?"0":state==="run"?"60%":"100%";
  st.textContent=state==="idle"?"○ idle":state==="run"?"◐ running":"✓ done"}
function reset(){
  $("fPlan").textContent="waiting for a request";
  bar(1,0,"—");bar(2,0,"—");bar(3,0,"—");
  ["observe","execute","verify"].forEach(function(k){kern(k,"idle")});
}
var STEPS=[
 ["planner",1500,function(){$("fPlan").textContent="reading the request and the screen…"}],
 ["laya",2000,function(){$("fPlan").textContent="next step chosen";bar(1,91,"0.91 sure",1);bar(2,88,"agrees",1);bar(3,84,"goes on",1)}],
 ["guard",1700,function(){}],
 ["observe",1100,function(){kern("observe","run")}],
 ["execute",1100,function(){kern("observe","done");kern("execute","run")}],
 ["verify",1300,function(){kern("execute","done");kern("verify","run")}],
 ["voice",2200,function(){kern("verify","done")}]
];
var i=0,timer=null,visible=false;
function show(k){
  [].forEach.call(box.querySelectorAll(".fb"),function(b){b.classList.toggle("on",b.dataset.s===k)});
  Object.keys(wires).forEach(function(w){wires[w].classList.remove("on")});
  var idx=STEPS.findIndex(function(s){return s[0]===k});
  var nxt=STEPS[idx+1];
  if(nxt){var w=k==="observe"||k==="execute"?null:k;if(w&&wires[w])wires[w].classList.add("on")}
}
function step(){
  var s=STEPS[i];show(s[0]);s[2]();
  timer=setTimeout(function(){i=(i+1)%STEPS.length;if(i===0){reset();timer=setTimeout(step,500)}else step()},s[1]);
}
function start(){if(!timer&&visible&&!reduce)step()}
function stop(){clearTimeout(timer);timer=null}
if(reduce){bar(1,91,"0.91 sure",1);bar(2,88,"agrees",1);bar(3,84,"goes on",1);["observe","execute","verify"].forEach(function(k){kern(k,"done")});$("fPlan").textContent="next step chosen"}
else{reset();
  if("IntersectionObserver" in window){new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible)start();else stop()},{threshold:.2}).observe(box)}
  else{visible=true;start()}}
})();

(function(){
"use strict";
var box=document.getElementById("hw");if(!box)return;
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var NOTES={
 codearts:"CodeArts builds and deploys the app to the phone.",
 obs:"OBS delivers signed model files; the app verifies them before use.",
 modelarts:"ModelArts fine-tunes the small on-device model.",
 maas:"ModelArts Studio gives larger models for synthetic training data.",
 redis:"DCS (Redis) caches the most requested plan templates.",
 ecs:"ECS hosts the Vald Cloud API and this page."
};
var ORDER=["codearts","obs","modelarts","maas","redis","ecs"];
var note=document.getElementById("hwNote"),i=0,timer=null,visible=false;
function show(k){
  var d=false;
  [].forEach.call(box.querySelectorAll("[data-h]"),function(e){var on=e.dataset.h===k;e.classList.toggle("on",on);if(on&&e.dataset.d)d=true});
  document.getElementById("laneDown").classList.toggle("on",d);
  note.textContent=NOTES[k];
}
function step(){show(ORDER[i]);timer=setTimeout(function(){i=(i+1)%ORDER.length;step()},2200)}
function stop(){clearTimeout(timer);timer=null}
if(!reduce){
  if("IntersectionObserver" in window){new IntersectionObserver(function(e){visible=e[0].isIntersecting;if(visible&&!timer)step();else if(!visible)stop()},{threshold:.25}).observe(box)}
  else{step()}
}
})();
