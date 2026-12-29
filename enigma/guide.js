/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
"use strict";
const localeSelect=document.getElementById("language-select");
localeSelect.addEventListener("change",()=>setLanguage(localeSelect.value));
let initialLocale="en";
try {initialLocale=localStorage.getItem("enigma-language") || "en";} catch (_) {}
setLanguage(initialLocale);
function loadMachineExample(){
    if(document.querySelector("button[type='submit']").disabled)return;
    for(const [id,val] of Object.entries({order:"I II III",positions:"AAA",rings:"AAA",plugboard:"",message:"AAAAA",result:""})){
        document.getElementById(id).value=val;
    }
    selected=null;drawWires();lightLamp("");clearSignal();
    ["I","II","III"].forEach((name,i)=>{
        document.getElementById("name"+(i+1)).textContent=name;
        document.getElementById("rotor"+(i+1)).textContent="A";
    });
    localizedStatus(document.getElementById("status"),"");
    document.getElementById("message").focus();
}
document.getElementById("load-example").addEventListener("click",loadMachineExample);
document.getElementById("load-recovery-example").addEventListener("click",()=>{
    if(recoveryRunning)return;
    document.getElementById("attack-ciphertext").value="BDZGO";
    document.getElementById("crib").value="AAAAA";
    document.getElementById("crib-offset").value="0";
    document.getElementById("attack-ciphertext").focus();
});
