/* Karol Podgorski | www.k-podgorski.com */
(()=>{
"use strict";
const id=s=>document.getElementById(s), kiosk=document.body.hasAttribute("data-kiosk");
const dates=[
["1932","Warsaw · A mathematical breakthrough","Warszawa · Matematyczny przełom","Marian Rejewski reconstructed the wiring of the German military Enigma. Together with Jerzy Różycki and Henryk Zygalski, he developed the Polish Cipher Bureau’s work on Enigma.","Marian Rejewski odtworzył połączenia niemieckiej Enigmy wojskowej. Wraz z Jerzym Różyckim i Henrykiem Zygalskim rozwijał prace polskiego Biura Szyfrów nad Enigmą."],
["1939","Pyry · Sharing knowledge","Pyry · Wymiana wiedzy","In July, Polish specialists met British and French representatives near Warsaw. They shared their achievements and offered replicas of Enigma.","W lipcu pod Warszawą polscy specjaliści spotkali się z przedstawicielami Wielkiej Brytanii i Francji. Przekazali im wyniki swoich prac i zaoferowali repliki Enigmy."],
["1940","Bletchley Park · Victory","Bletchley Park · Victory","The first British Bombe, named Victory, began work in March. Alan Turing and Gordon Welchman helped shape this generation of electromechanical machines.","W marcu rozpoczęła pracę pierwsza brytyjska Bombe o nazwie Victory. Alan Turing i Gordon Welchman współtworzyli tę generację urządzeń elektromechanicznych."],
["1944","Colossus · Electronic computing","Colossus · Obliczenia elektroniczne","By February, Colossus was working at Bletchley Park. Tommy Flowers and his team built this programmable electronic computer to help analyse Lorenz traffic, separate from Enigma.","W lutym w Bletchley Park działał już Colossus. Tommy Flowers i jego zespół zbudowali ten programowalny komputer elektroniczny do pomocy w analizie korespondencji szyfrowanej maszyną Lorenza. Był to odrębny projekt od prac nad Enigmą."]];
for(const [,a,b,c,d] of dates){locales.pl[a]=b;locales.pl[c]=d;}
let era=0;
function timeline(){
 const [year,title,,desc]=dates[era];
 id("date-title").textContent=year+" · "+t(title);id("date-text").textContent=t(desc);
 [...id("years").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===era)));
}
dates.forEach(([year],i)=>{const b=document.createElement("button");b.textContent=year;b.onclick=()=>{era=i;timeline()};id("years").append(b)});
function animator(host,lab){
 let path=null,index=0,timer=null;
 const track=document.createElement("div"),bar=document.createElement("div"),desc=document.createElement("p");
 track.className="contacts";bar.className="transport";
 const keys=stages.map(([name],i)=>{
  const b=document.createElement("button");b.type="button";b.onclick=()=>seek(i);track.append(b);return b;
 });
 function control(fn){const b=document.createElement("button");b.type="button";b.onclick=fn;bar.append(b);return b;}
 const prev=control(()=>seek(index-1)),play=control(()=>{if(timer)stop();else run()}),next=control(()=>seek(index+1));
 host.append(bar,track,desc);
 function paint(){
  host.hidden=!path;if(!path)return;
  prev.textContent=t("Previous stage");next.textContent=t("Next stage");play.textContent=t(timer?"Pause":index===9?"Replay":"Play");
  prev.disabled=index===0;next.disabled=index===9;
  keys.forEach((b,i)=>{b.textContent=path[i];b.setAttribute("aria-label",t(stages[i][0])+" "+path[i]);b.setAttribute("aria-pressed",String(i===index));b.classList.toggle("passed",i<index)});
  desc.textContent=(index+1)+"/10 · "+t(stages[index][0])+"   "+(index?path[index-1]+" → ":"")+path[index]+"  ·  "+t(stages[index][1]);
  if(lab){selectedStage=index;renderSignalDetail();}
 }
 function stop(){clearInterval(timer);timer=null;paint()}
 function seek(i){index=Math.max(0,Math.min(i,9));stop();}
 function run(){if(!path)return;if(index===9)index=0;clearInterval(timer);timer=setInterval(()=>{index++;if(index>=9)stop();else paint()},850);paint()}
 function show(p){clearInterval(timer);timer=null;path=p;index=0;paint();
 if(path&&!matchMedia("(prefers-reduced-motion: reduce)").matches)run();}
 onLanguageChange(paint);return {show,stop,seek};
}
const museum=animator(id("museum-track"),false);
let lab;
if(!kiosk){
 lab=animator(id("lab-track"),true);
 signalFlow.addEventListener("click",e=>{const i=[...signalFlow.children].indexOf(e.target.closest("button"));if(i>=0)lab.seek(i)});
 document.addEventListener("letter-path",e=>lab.show(e.detail));
}
document.addEventListener("museum-path",e=>museum.show(e.detail));
let deadline=0;
function active(){return document.body.dataset.mode==="museum"}
function arm(){deadline=Date.now()+120000;id("idle").hidden=true;}
function restart(){
 era=0;timeline();museum.show(null);arm();
 document.querySelectorAll("#museum details").forEach(d=>d.open=false);
 id("screen-error").textContent="";window.scrollTo(0,0);
}
document.addEventListener("new-visit",restart);
document.addEventListener("view-change",()=>{museum.stop();lab?.stop();arm()});
function check(){
 if(!active())return;
 const left=Math.ceil((deadline-Date.now())/1000);
 if(left<=0){id("visit-reset").click();return}
 id("idle").hidden=left>15;
 if(left<=15)id("idle-text").textContent=t("New visit in {n} s",{n:left});
}
for(const evt of ["pointerdown","keydown","wheel","touchstart"])document.addEventListener(evt,()=>{if(active())arm()},{capture:true,passive:true});
id("stay").onclick=arm;document.addEventListener("visibilitychange",check);
arm();setInterval(check,1000);
onLanguageChange(timeline);setLanguage(language);
if(kiosk){id("language-select").onchange=e=>setLanguage(e.target.value);}
})();
const wheelObserver=new MutationObserver(records=>{
 for(const {target,removedNodes} of records){
  if(removedNodes[0]?.textContent===target.textContent)continue;
  target.classList.remove("roll");void target.offsetWidth;target.classList.add("roll");
 }
});
document.querySelectorAll(".rotor-window,#wheels strong").forEach(node=>wheelObserver.observe(node,{childList:true}));
