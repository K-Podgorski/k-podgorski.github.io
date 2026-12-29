/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
const stages = [
 ["Input","The pressed letter enters the machine. The rotors have already stepped."],
 ["Plugboard IN","The plugboard swaps the letter if a cable connects it to another letter. Otherwise it remains unchanged."],
 ["Right →","The right rotor substitutes the letter according to its wiring, position and ring setting."],
 ["Middle →","The middle rotor performs another substitution."],
 ["Left →","The left rotor performs the third forward substitution."],
 ["Reflector","Reflector B pairs letters and sends the signal back through the rotors. This makes encryption and decryption reciprocal."],
 ["Left ←","The signal passes through the left rotor in the reverse direction using inverse wiring."],
 ["Middle ←","The middle rotor reverses its mapping at the current position."],
 ["Right ←","The right rotor applies its inverse mapping."],
 ["Plugboard OUT","The plugboard swaps the letter again if connected. The resulting letter lights up on the lampboard."]
];
const signalFlow=document.getElementById("signal-flow");
let selectedStage=0, lastSignal=null, lastSignalPositions=null;
stages.forEach(([name], index)=>{
    const stage=document.createElement("button");
    stage.type="button"; stage.className="signal-stage";
    stage.setAttribute("aria-pressed",String(index===selectedStage));
    const label=document.createElement("span");
    label.className="signal-label"; label.dataset.i18n=name; label.textContent=name;
    const letter=document.createElement("span");
    letter.className="signal-letter"; letter.id="signal-"+index; letter.textContent="–";
    stage.append(label,letter); signalFlow.appendChild(stage);
    stage.addEventListener("click",()=>{selectedStage=index;renderSignalDetail();});
});
function renderSignalDetail(){
    const current=stages[selectedStage];
    Array.from(signalFlow.children).forEach((el,i)=>el.setAttribute("aria-pressed",String(i===selectedStage)));
    const detail=document.getElementById("signal-detail");
    detail.textContent=t(current[0])+": "+t(current[1]);
    if(lastSignal && selectedStage>0){
        detail.textContent+=" "+t("At this stage: {before} → {after}.",{before:lastSignal[selectedStage-1],after:lastSignal[selectedStage]});
    }
    const live=document.getElementById("live-letter");
    live.textContent=lastSignal?t("Letter {input} → {output} · Rotor windows: {positions}",{input:lastSignal[0],output:lastSignal[9],positions:lastSignalPositions.join(" ")}):t("Waiting for the first letter.");
}
function showSignal(path,positions){
    if(!path || !positions)return;
    document.dispatchEvent(new CustomEvent("letter-path",{detail:path}));
    lastSignal=path; lastSignalPositions=positions;
    path.forEach((letter,index)=>document.getElementById("signal-"+index).textContent=letter);
    renderSignalDetail();
}
function clearSignal(){
    document.dispatchEvent(new CustomEvent("letter-path",{detail:null}));
    lastSignal=null;lastSignalPositions=null;
    stages.forEach((_,index)=>document.getElementById("signal-"+index).textContent="–");
    renderSignalDetail();
}
onLanguageChange(renderSignalDetail);
renderSignalDetail();
