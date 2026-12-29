/* Enigma Secret Messages · Karol Podgorski · www.k-podgorski.com */
(()=>{
"use strict";
const $=id=>document.getElementById(id), alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fields=["rotors","start","ring","pairs"];
let incoming=false,link="",notice="",error="";
const format=()=>$("format").value;
function render(){
 document.title="Enigma M3 · "+t("Secret Messages");
 $("send").setAttribute("aria-pressed",String(!incoming));
 $("receive").setAttribute("aria-pressed",String(incoming));
 $("step").textContent=t(incoming?"Incoming telegram":"New telegram");
 $("paper").textContent=t(incoming?"Ciphertext":"Your message");
 $("run").textContent=t(incoming?"Decrypt message":"Encrypt message");
 $("tip").textContent=t(incoming?"Enter the sender’s settings, including the initial windows. Leave the plugboard blank if unused.":"Use the random settings below or enter your own. Keep a separate note of all four fields.");
 $("note").textContent=(incoming?t("Please select the same format as the sender.")+" ":"")+t(format()==="u"?"Modern encoding preserves spaces, accents and numbers. Up to 400 UTF-8 bytes.":"Classic mode keeps letters only, without accents or spaces. Up to 800 letters. It cannot detect a wrong key.");
 $("type").textContent=t(incoming?"Decoded text":"Ciphertext")+" / "+$("format").selectedOptions[0].textContent;
 $("error").textContent=t(error);$("status").textContent=t(notice);
}
function resetOutput(){
 link=notice=error="";$("letters").textContent=$("manual").value="";
 $("result-box").hidden=$("manual").hidden=true;
 $("save").removeAttribute("href");$("qr").width=1;render();
}
function shuffle(source){
 const pool=Array.from(source),out=[];
 while(pool.length){
  const x=crypto.getRandomValues(new Uint32Array(1))[0];
  if(x<4294967296-4294967296%pool.length)out.push(pool.splice(x%pool.length,1)[0]);
 }
 return out.join("");
}
function generate(){
 const order=shuffle("12345").slice(0,3).split("").map(n=>["","I","II","III","IV","V"][n]).join(" ");
 const key=()=>Array.from({length:3},()=>shuffle(alphabet)[0]).join("");
 const pairs=shuffle(alphabet).slice(0,20).match(/../g).join(" ");
 [order,key(),key(),pairs].forEach((v,i)=>$(fields[i]).value=v);
 resetOutput();notice="New key ready";render();
}
function openDesk(receive,body="",kind="u"){
 incoming=receive;$("body").value=body;$("format").value=kind;
 $("random").hidden=receive;$("outgoing").hidden=receive;
 fields.forEach(f=>$(f).value="");resetOutput();
 if(!receive){generate();notice="";render();}
 if(location.hash)history.replaceState(null,"",location.pathname);
}
function readLink(){
 const match=/^#([ua])=([A-Z]{1,800})$/.exec(location.hash);
 if(match)openDesk(true,match[2],match[1]);
 else if(location.hash){openDesk(true);error="Invalid telegram link";render();}
 else openDesk(false);
}
// Optional modern transport framing. It does not authenticate the message.
const bad="Check the format, ciphertext and settings.";
function pack(text){
 if(format()==="a")return text.toUpperCase().replaceAll("Ł","L").normalize("NFD").replace(/[^A-Z]/g,"");
 const bytes=new TextEncoder().encode(text);
 if(bytes.length>400)throw Error("Message too long");
 return Array.from(bytes,b=>alphabet[Math.floor(b/26)]+alphabet[b%26]).join("");
}
function unpack(text){
 if(format()==="a")return text;
 if(text.length%2)throw Error(bad);
 const bytes=[];
 for(let i=0;i<text.length;i+=2){
  const value=alphabet.indexOf(text[i])*26+alphabet.indexOf(text[i+1]);
  if(value>255)throw Error(bad);bytes.push(value);
 }
 try{return new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(bytes));}
 catch{throw Error(bad);}
}
function drawQR(){
 const qr=new TelegramQR(0,0);qr.addData(link);qr.make();
 const canvas=$("qr"),n=qr.getModuleCount(),scale=8;
 canvas.width=canvas.height=(n+8)*scale;
 const c=canvas.getContext("2d");c.fillStyle="white";c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle="black";
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))c.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
 $("save").href=canvas.toDataURL();
}
function process(){
 resetOutput();
 try{
  const raw=$("body").value;
  if(raw.length>4000)throw Error("Message too long");
  if(!raw.trim())throw Error("Enter a message");
  if(incoming&&/[^a-zA-Z\s]/.test(raw))throw Error(bad);
  const message=incoming?raw.toUpperCase().replace(/\s/g,""):pack(raw);
  if(!message)throw Error("Enter a message");
  if(message.length>800)throw Error("Message too long");
  const [order,positions,rings,plugboard]=fields.map(f=>$(f).value.trim().toUpperCase());
  const {result}=Enigma.encrypt({order,positions,rings,plugboard,message});
  $("letters").textContent=incoming?unpack(result):result.match(/.{1,5}/g).join(" ");
  if(!incoming){
   link=location.origin+location.pathname+"#"+format()+"="+result;
   $("code").hidden=false;$("qr-error").hidden=true;
   try{drawQR();}catch{$("code").hidden=true;$("qr-error").hidden=false;}
  }
  $("result-box").hidden=false;$("slip").focus();
 }catch(e){error=e.message;render();}
}
async function copy(value){
 if(!value)return;
 try{await navigator.clipboard.writeText(value);notice="Copied";}
 catch{$("manual").hidden=false;$("manual").value=value;$("manual").select();notice="Copy the selected text manually.";}
 render();$("status").scrollIntoView({block:"nearest"});
}
$("copy").onclick=()=>copy($("letters").textContent);
$("link").onclick=()=>copy(link);
$("share").onclick=async()=>{
 if(navigator.share){try{await navigator.share({url:link});return;}catch(e){if(e.name==="AbortError")return;}}
 await copy(link);
};
$("send").onclick=()=>{if(incoming)openDesk(false)};
$("receive").onclick=()=>{if(!incoming)openDesk(true)};
$("clear").onclick=()=>openDesk(incoming);
$("random").onclick=generate;$("run").onclick=process;
$("desk").oninput=resetOutput;$("format").onchange=resetOutput;
$("language-select").onchange=e=>setLanguage(e.target.value);
onLanguageChange(render);
let pref="en";try{pref=localStorage.getItem("enigma-language")||"en"}catch{}
setLanguage(pref);readLink();window.addEventListener("hashchange",readLink);
})();
