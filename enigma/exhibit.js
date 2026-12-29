/* Karol Podgorski | www.k-podgorski.com | Enigma M3 */
(()=>{
"use strict";
const el=id=>document.getElementById(id);
const chapters=[
 ["Poznań · Before the war","One key, three lamps","Marian Rejewski","Press A three","Each press","AAA","AAA"],
 ["Pyry · July 1939","A shared starting point","In Pyry","Use the arrows","The windows","PYR","PYRY"],
 ["Bletchley Park · Wartime","Receive a message","At Bletchley","The sender","RADIO!","BLE",Enigma.encrypt({positions:"BLE",message:"RADIO"}).result]
];
const phrase=prefix=>t(Object.keys(exhibitCopy).find(k=>k.startsWith(prefix)));
let chapter=0, offset=0, windows="AAA", finished=false;
const done=new Set();
const modeButtons=[...document.querySelectorAll("[data-view]")];
function emit(type,detail){if(document.dispatchEvent)document.dispatchEvent(new CustomEvent(type,{detail}));}
function view(mode){
 if(document.body.dataset.kiosk!==undefined){document.body.dataset.mode="museum";return;}
 if(!modeButtons.some(b=>b.dataset.view===mode))mode="guided";
 document.body.dataset.mode=mode;emit("view-change");
 document.querySelectorAll(".signal-stage").forEach(b=>{b.disabled=mode==="clean";});
 modeButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===mode)));
 if(mode!=="museum" && document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(mode!=="museum")drawWires();
 const url=new URL(location.href);
 if(mode==="guided")url.searchParams.delete("mode");else url.searchParams.set("mode",mode);
 history.replaceState(null,"",url);
}
modeButtons.forEach(b=>b.onclick=()=>view(b.dataset.view));
function start(i){
 chapter=i;offset=0;finished=false;windows=i===1?"OXQ":chapters[i][5];render();
}
function reset(){done.clear();start(0);emit("new-visit");}
function rotate(i,d){
 if(offset||chapter!==1)return;
 const chars=[...windows];chars[i]=String.fromCharCode(65+(chars[i].charCodeAt(0)-65+d+26)%26);
 windows=chars.join("");render();
}
function forward(){
 const item=chapters[chapter];
 if(windows!==item[5]||offset>=item[6].length)return;
 offset++;if(offset===item[6].length)done.add(chapter);render();
}
const cells=[], tabs=[];
chapters.forEach((item,i)=>{
 const btn=document.createElement("button");btn.onclick=()=>start(i);el("route").append(btn);tabs.push(btn);
 const box=document.createElement("div");
 const make=(label,d)=>{
  const control=document.createElement("button");control.textContent=label;control.onclick=()=>rotate(i,d);return control;
 };
 const up=make("＋",1),down=make("−",-1),letter=document.createElement("strong"),name=document.createElement("small");
 name.textContent="I".repeat(i+1);box.append(name,up,letter,down);el("wheels").append(box);cells.push({up,down,letter});
});
let previousFrame="";
function render(){
 const [place,title,story,task,lesson,key,input]=chapters[chapter];
 const ready=windows===key, complete=offset===input.length;
 const progress=Enigma.encrypt({positions:windows,message:input.slice(0,offset)});
 const frame=[chapter,windows,offset,finished].join("/");
 if(frame!==previousFrame){previousFrame=frame;emit("museum-path",finished?null:progress.trace.at(-1)?.signal||null);}
 const set=(id,s)=>el(id).textContent=s;
 set("visit-score",t("Completed")+" "+done.size+"/3");
 tabs.forEach((b,i)=>{b.textContent=(done.has(i)?"✓  ":"")+t(chapters[i][0]);b.setAttribute("aria-pressed",String(i===chapter));});
 set("mission-name",t(title));set("mission-story",phrase(story));set("mission-task",phrase(task));
 cells.forEach(({up,down,letter},i)=>{
  letter.textContent=progress.rotor_positions[i];
  up.hidden=down.hidden=chapter!==1;up.disabled=down.disabled=offset>0;
  up.setAttribute("aria-label",t("Next")+" · "+"I".repeat(i+1));
  down.setAttribute("aria-label",t("Previous")+" · "+"I".repeat(i+1));
 });
 set("tape-in",input.split("").join(" "));set("tape-out",progress.result.padEnd(input.length,"·").split("").join(" "));
 set("bulb",progress.result.slice(-1)||"–");el("bulb").classList.toggle("lit",offset>0);
 set("advance",complete?t("Try again"):t("Press")+"  "+input[offset]);
 el("advance").disabled=!ready;el("back-step").disabled=!offset;
 set("mission-feedback",complete?phrase(lesson):!ready?t("Set the windows to P Y R."):offset+" / "+input.length);
 el("continue").hidden=!complete;
 set("continue",t(done.size===3?"Finish visit":"Next mission"));
 el("mission-body").hidden=finished;el("visit-end").hidden=!finished;
 el("route").hidden=finished;
 set("fullscreen",t(document.fullscreenElement?"Exit full screen":"Full screen"));
}
el("advance").onclick=()=>offset===chapters[chapter][6].length?start(chapter):forward();
el("back-step").onclick=()=>{if(offset){offset--;render();}};
el("continue").onclick=()=>{
 if(done.size===3){finished=true;render();el("visit-end").focus();}
 else {start([1,2].map(n=>(chapter+n)%3).find(i=>!done.has(i)));el("mission-name").focus();}
};
el("visit-reset").onclick=reset;el("visit-again").onclick=reset;el("visit-lab").onclick=()=>view("guided");
el("fullscreen").hidden=!document.fullscreenEnabled;
el("fullscreen").onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
 catch{localizedStatus(el("screen-error"),"Full screen unavailable here.");}
};
document.addEventListener("fullscreenchange",render);
onLanguageChange(render);
setLanguage(language);
view(new URL(location.href).searchParams.get("mode"));
})();
