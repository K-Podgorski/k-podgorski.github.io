/* Karol Podgorski | www.k-podgorski.com */
(()=>{
"use strict";
const id=s=>document.getElementById(s), kiosk=document.body.hasAttribute("data-kiosk");
const dates=[
  [
    "1929",
    "Poznań · A secret invitation",
    "Poznań · Tajne zaproszenie",
    "Imagine a lecturer inviting you to a course you cannot discuss with friends. In 1929 Professor Zdzisław Krygowski recommended Jerzy Różycki for just such a course. The Polish Cipher Bureau had selected a group of mathematics students in Poznań.\n\nRóżycki spoke excellent German. Two other young mathematicians on the course were Marian Rejewski and Henryk Zygalski. Within a few years all three were working in Warsaw on the same problem.",
    "Wyobraź sobie, że wykładowca zaprasza cię na zajęcia, o których nie możesz opowiedzieć znajomym. W 1929 roku profesor Zdzisław Krygowski skierował Jerzego Różyckiego właśnie na taki kurs. Biuro Szyfrów Wojska Polskiego wybrało w Poznaniu grupę studentów matematyki.\n\nRóżycki świetnie znał niemiecki. Na kurs trafili też Marian Rejewski i Henryk Zygalski. Kilka lat później cała trójka pracowała już w Warszawie nad tym samym problemem."
  ],
  [
    "1932",
    "Warsaw · A mathematical breakthrough",
    "Warszawa · Matematyczny przełom",
    "The letters on an Enigma keyboard were visible to anyone. The connections inside its military rotors were secret. In December 1932 Marian Rejewski reconstructed that hidden wiring mathematically. Intelligence passed on by the French helped make the breakthrough possible.\n\nWhat happened the next morning? Operators could change the settings again. The Polish team still faced a daily task, even once it understood the machine.",
    "Litery na klawiaturze Enigmy widział każdy. Połączenia wewnątrz wojskowych wirników pozostawały tajne. W grudniu 1932 roku Marian Rejewski odtworzył je matematycznie. W przełomie pomogły materiały przekazane przez francuski wywiad.\n\nA co następnego ranka? Operatorzy mogli już korzystać z nowych ustawień. Nawet gdy polski zespół poznał budowę maszyny, wciąż miał przed sobą zadanie, które powracało każdego dnia."
  ],
  [
    "1932–39",
    "Three mathematicians, three objects",
    "Trzech matematyków, trzy przedmioty",
    "Marian Rejewski · The cyclometer\nPicture a box with two sets of rotors. Rejewski designed an instrument to automate repetitive calculations. His later inventions included the Polish bomba kryptologiczna.\n\nJerzy Różycki · The clock\nThe name of his “clock method” evokes a timepiece. His subject was the movement of the machine’s wheels. He studied how to identify the rotor on the right.\n\nHenryk Zygalski · A sheet of paper\nZygalski turned an abstract mathematical problem into a physical object. His perforated sheets made it possible to compare many possibilities on paper. Behind each sheet lay hours of painstaking work.",
    "Marian Rejewski · Cyklometr\nWyobraź sobie skrzynkę z dwoma zestawami wirników. Rejewski zaprojektował urządzenie do wykonywania powtarzalnych obliczeń. Później opracował także polską bombę kryptologiczną.\n\nJerzy Różycki · Zegar\nNazwa „metoda zegara” przywodzi na myśl wskazówki. Różyckiego interesował ruch wirników. Badał, jak rozpoznać wirnik znajdujący się po prawej stronie maszyny.\n\nHenryk Zygalski · Kartka papieru\nZygalski nadał abstrakcyjnemu problemowi matematycznemu materialną postać. Jego perforowane płachty pozwalały porównywać wiele możliwości na papierze. Za każdym arkuszem kryły się godziny żmudnej pracy."
  ],
  [
    "1939",
    "Pyry · Sharing knowledge",
    "Pyry · Wymiana wiedzy",
    "On 25 and 26 July, in the Kabaty Forest near Warsaw, Polish specialists showed their British and French guests what years of secret work had produced. The visitors learned about the methods and the machines. Each delegation was to receive a working Polish replica of Enigma made by the AVA company in Warsaw.\n\nThink of the difference between hearing that a machine has been reconstructed and being able to put one on your own desk. Just over five weeks later Germany invaded Poland.",
    "25 i 26 lipca w Lesie Kabackim pod Warszawą polscy specjaliści pokazali gościom z Wielkiej Brytanii i Francji wyniki wieloletniej tajnej pracy. Przedstawili metody i urządzenia. Do każdej z delegacji miała trafić działająca polska replika Enigmy wykonana przez warszawską wytwórnię AVA.\n\nWyobraź sobie różnicę między wiadomością, że udało się odtworzyć maszynę, a możliwością postawienia jej na własnym biurku. Nieco ponad pięć tygodni później Niemcy napadły na Polskę."
  ],
  [
    "1940",
    "Bletchley Park · Victory",
    "Bletchley Park · Victory",
    "The first British Bombe, named Victory, began work in March. Alan Turing and Gordon Welchman helped shape this generation of electromechanical machines.\n\nMeanwhile, the Polish mathematicians had escaped via Romania to France. At PC Bruno near Paris they worked with the British team across the Channel. The Polish bomba and the British Bombe shared a family name, but the British design was different.",
    "W marcu rozpoczęła pracę pierwsza brytyjska Bombe o nazwie Victory. Alan Turing i Gordon Welchman współtworzyli tę generację urządzeń elektromechanicznych.\n\nW tym czasie polscy matematycy byli już we Francji, dokąd dotarli przez Rumunię. W ośrodku PC Bruno pod Paryżem współpracowali z Brytyjczykami po drugiej stronie kanału La Manche. Polska bomba i brytyjska Bombe nosiły podobne nazwy, lecz miały różne konstrukcje."
  ],
  [
    "1942",
    "Jerzy Różycki · The voyage home to France",
    "Jerzy Różycki · Powrót do Francji",
    "After the fall of France, the Polish team continued its work in secret at Cadix near Uzès. Some of the work took Różycki to Algiers. He travelled under the name Julien Rouget.\n\nOn 9 January 1942, the passenger ship Lamoricière sank near the Balearic Islands on his return to France. Różycki died aged 32. The youngest of the three mathematicians never saw the public recognition of their work.",
    "Po kapitulacji Francji Polacy kontynuowali pracę w konspiracji w ośrodku Cadix niedaleko Uzès. Część zadań zaprowadziła Różyckiego do Algieru. Jego przybrane nazwisko brzmiało Julien Rouget.\n\n9 stycznia 1942 roku, podczas powrotu do Francji, statek pasażerski Lamoricière zatonął w pobliżu Balearów. Różycki zginął w wieku 32 lat. Najmłodszy z trójki matematyków nie doczekał publicznego uznania ich pracy."
  ],
  [
    "1944",
    "Colossus · Electronic computing",
    "Colossus · Obliczenia elektroniczne",
    "By February, Colossus was working at Bletchley Park. Tommy Flowers and his team built this programmable electronic computer to help analyse Lorenz traffic, separate from Enigma.",
    "W lutym w Bletchley Park działał już Colossus. Tommy Flowers i jego zespół zbudowali ten programowalny komputer elektroniczny do pomocy w analizie korespondencji szyfrowanej maszyną Lorenza. Był to odrębny projekt od prac nad Enigmą."
  ],
  [
    "1946–77",
    "Two lives after the war",
    "Dwie powojenne drogi",
    "In 1946 Rejewski returned to his family in Poland. He worked in factories in Bydgoszcz as an office clerk. In 1967 he revealed his part in the Enigma story.\n\nZygalski stayed in England and taught mathematics. In 1977 the Polish University in Exile in London awarded him an honorary doctorate. Imagine learning that your maths teacher had once helped to change the course of a war.",
    "W 1946 roku Rejewski wrócił do rodziny w Polsce. Pracował jako urzędnik w bydgoskich fabrykach. W 1967 roku ujawnił swój udział w pracach nad Enigmą.\n\nZygalski pozostał w Anglii i uczył matematyki. W 1977 roku Polski Uniwersytet na Obczyźnie w Londynie nadał mu doktorat honoris causa. Wyobraź sobie, że dowiadujesz się, jaką rolę w czasie wojny odegrał twój nauczyciel matematyki."
  ]
];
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
