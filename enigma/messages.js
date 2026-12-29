/* Enigma Secret Messages · Karol Podgorski · www.k-podgorski.com */
(()=>{
"use strict";
const $=id=>document.getElementById(id), alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fields=["rotors","start","ring","pairs"],modes=["easy","history","expert"];
let incoming=false,mode="easy",link="",notice="",error="",decoded="",loaded=false,reply=false;
let revision=0,bookRevision=0,timer,context;
// This is a game phrase, not a login. Keep native masking if CSS is unavailable.
const phrase=$("phrase");
const visualMask=window.getComputedStyle?.(phrase).getPropertyValue("-webkit-text-security")==="disc";
function showPhrase(visible){
 $("show").checked=visible;
 phrase.dataset.masked=String(!visible);
 phrase.type=visualMask||visible?"text":"password";
}
for(const event of ["copy","cut","dragstart"]){
 phrase.addEventListener(event,e=>{if(phrase.dataset.masked==="true")e.preventDefault()});
}
showPhrase(false);
const format=()=>$("format").value;
const text=(id,key)=>$(id).textContent=t(key);
function render(){
 document.title="Enigma M3 · "+t("Secret Messages");
 modes.forEach(m=>$(m).setAttribute("aria-pressed",String(mode===m)));
 $("send").setAttribute("aria-pressed",String(!incoming));
 $("receive").setAttribute("aria-pressed",String(incoming));
 $("simple").hidden=mode!=="easy";$("format-box").hidden=mode==="easy";
 $("archive").hidden=mode!=="history";$("advanced").hidden=mode!=="expert";
 $("motion").hidden=$("answer").hidden=!incoming;$("outgoing").hidden=incoming;
 $("random").hidden=$("newbook").hidden=incoming;
 $("inspect").hidden=!loaded;
 text("inspect",$("editor").hidden?"Show ciphertext":"Hide ciphertext");
 text("step",incoming?"Incoming telegram":reply?"Reply with the same settings":"New telegram");
 text("paper",incoming?"Ciphertext":"Your message");
 text("run",$("run").disabled?"Working…":incoming?"Decrypt message":"Encrypt message");
 text("hint",incoming?"Enter the sender’s passphrase. Upper and lower case matter.":"Choose a game passphrase and give it to the receiver separately. Use up to 400 UTF-8 bytes for the message.");
 text("sharing",mode==="easy"?"The link and QR omit the passphrase. Share it separately.":mode==="history"?"The link and QR include the date. Send the book code separately.":"Send the four settings separately from the link or QR.");
 text("tip",incoming?"Enter the sender’s settings, including the initial windows. Leave the plugboard blank if unused.":"Use the random settings below or enter your own. Keep a separate note of all four fields.");
 $("note").textContent=(incoming?t("Please select the same format as the sender.")+" ":"")+t(format()==="u"?"Modern encoding preserves spaces, accents and numbers. Up to 400 UTF-8 bytes.":"Classic mode keeps letters only, without accents or spaces. Up to 800 letters. It cannot detect a wrong key.");
 $("type").textContent=t(incoming?"Decoded text":"Ciphertext")+" / "+$("format").selectedOptions[0].textContent;
 text("error",error);text("status",notice);
 $("month").textContent=t("Key book")+" · "+$("day").value.slice(0,7);
}
function stop(){
 clearInterval(timer);$("skip").hidden=true;$("letters").className="";
}
function resetOutput(){
 revision++;stop();$("run").disabled=false;
 link=notice=error=decoded="";$("letters").textContent=$("manual").value="";
 $("result-box").hidden=$("manual").hidden=true;$("reveal").open=false;
 $("config").replaceChildren();$("save").removeAttribute("href");$("qr").width=1;render();
}
function closeBook(){
 bookRevision++;$("sheet").hidden=true;$("days").replaceChildren();$("sheet-error").textContent="";
}
function add(parent,tag,value){
 const el=document.createElement(tag);el.textContent=value;parent.append(el);return el;
}
async function book(){
 closeBook();const version=bookRevision,date=$("day").value;
 try{
  const rows=await Radio.month($("seed").value,date);
  if(version!==bookRevision)return;
  for(const [day,...data] of rows){
   const tr=add($("days"),"tr","");
   if(day===date)tr.setAttribute("aria-current","date");
   for(const v of [day.slice(-2),...data])add(tr,"td",v);
  }
  $("sheet").hidden=false;$("month").focus();$("sheet").scrollIntoView({block:"start"});
 }catch(e){if(version===bookRevision)text("sheet-error",e.message)}
}
function sound(){
 if(!$("sound").checked)return;
 try{
  context??=new AudioContext();
  if(context.state==="suspended")context.resume().catch(()=>{});
  for(const [hz,delay] of [[810,0],[320,.023]]){
   const o=context.createOscillator(),g=context.createGain(),now=context.currentTime+delay;
   o.type="triangle";o.frequency.setValueAtTime(hz,now);o.frequency.exponentialRampToValueAtTime(110,now+.021);
   g.gain.setValueAtTime(.065,now);g.gain.exponentialRampToValueAtTime(.0001,now+.028);
   o.connect(g);g.connect(context.destination);o.start(now);o.stop(now+.03);
  }
 }catch{$("sound").checked=false;notice="Sound unavailable";render()}
}
function reveal(){
 stop();const out=$("letters");
 if(!$("animate").checked){out.textContent=decoded;return}
 const chars=Array.from(decoded);let i=0;
 out.textContent="";out.className="playing";$("skip").hidden=false;
 timer=setInterval(()=>{
  out.textContent+=chars[i++];if(i%2)sound();
  if(i===chars.length)stop();
 },Math.max(24,Math.min(85,8500/chars.length)));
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
function newBook(){
 $("seed").value=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join("");
 closeBook();resetOutput();
}
function choose(m,kind){
 mode=m;closeBook();reply=false;
 $("format").value=kind||(m==="history"?"a":"u");
 if(m==="expert"&&!incoming&&!$("rotors").value)generate();
 if(m==="history"&&!incoming&&!$("seed").value)newBook();
 resetOutput();
}
function openDesk(receive,m=mode,body="",kind,date){
 incoming=receive;loaded=!!body;$("editor").hidden=loaded;
 $("body").value=body;
 [...fields,"phrase","seed"].forEach(f=>$(f).value="");
 showPhrase(false);
 $("day").value=date||new Date().toISOString().slice(0,10);
 choose(m,kind);
 if(location.hash)window.history.replaceState(null,"",location.pathname);
}
function readLink(){
 const match=/^#(e|[ua]|h(\d{4}-\d{2}-\d{2})([ua]))=([A-Z]{1,800})$/.exec(location.hash);
 if(match&&(!match[2]||Radio.valid(match[2]))){
  const [,tag,date,kind,body]=match;
  if(date)openDesk(true,"history",body,kind,date);
  else if(tag==="e")openDesk(true,"easy",body,"u");
  else openDesk(true,"expert",body,tag);
 }else if(location.hash){openDesk(true,"easy");error="Invalid telegram link";render();}
 else openDesk(false,"easy");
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
async function process(){
 resetOutput();const version=revision;
 $("run").disabled=true;render();sound();
 try{
  const raw=$("body").value;
  if(raw.length>4000)throw Error("Message too long");
  if(!raw.trim())throw Error("Enter a message");
  if(incoming&&/[^a-zA-Z\s]/.test(raw))throw Error(bad);
  const message=incoming?raw.toUpperCase().replace(/\s/g,""):pack(raw);
  if(!message)throw Error("Enter a message");
  if(message.length>800)throw Error("Message too long");
  const date=$("day").value;
  let settings;
  if(mode==="expert")settings=fields.map(f=>$(f).value.trim().toUpperCase());
  else{
   const make=await Radio.prepare(mode,$(mode==="easy"?"phrase":"seed").value,date);
   settings=await make(date);
  }
  if(version!==revision)return;
  const [order,positions,rings,plugboard]=settings;
  const {result}=Enigma.encrypt({order,positions,rings,plugboard,message});
  if(incoming){
   decoded=unpack(result);
   if(mode==="easy"&&!decoded.trim())throw Error(bad);
   reveal();
  }else{
   $("letters").textContent=result.match(/.{1,5}/g).join(" ");
   const tag=mode==="easy"?"e":mode==="history"?"h"+date+format():format();
   link=location.origin+location.pathname+"#"+tag+"="+result;
   $("code").hidden=false;$("qr-error").hidden=true;
   try{drawQR();}catch{$("code").hidden=true;$("qr-error").hidden=false;}
  }
  ["Rotor order","Starting positions","Ring settings","Plugboard"].forEach((key,i)=>{
   const label=add($("config"),"dt",t(key));label.dataset.i18n=key;
   const value=add($("config"),"dd",settings[i]||t("None"));
   if(!settings[i])value.dataset.i18n="None";
  });
  $("result-box").hidden=false;$("slip").focus();$("result-box").scrollIntoView({block:"start"});
 }catch(e){
  if(version===revision)error=e.message===bad&&mode==="easy"?"Check the passphrase and ciphertext.":e.message;
 }finally{if(version===revision){$("run").disabled=false;render()}}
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
$("inspect").onclick=()=>{$("editor").hidden=!$("editor").hidden;render()};
$("show").onchange=()=>showPhrase($("show").checked);
$("animate").checked=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
$("skip").onclick=()=>{stop();$("letters").textContent=decoded};
$("animate").onchange=()=>{if(decoded)$("skip").onclick()};
$("sound").onchange=sound;
$("plain").onclick=()=>copy(decoded);
$("reply").onclick=()=>{
 incoming=loaded=false;reply=true;
 $("editor").hidden=false;$("body").value="";showPhrase(false);
 closeBook();resetOutput();$("body").focus();
};
$("book").onclick=book;$("newbook").onclick=newBook;
$("close").onclick=()=>{closeBook();$("book").focus()};
$("print").onclick=()=>window.print();
modes.forEach(m=>$(m).onclick=()=>{if(m!==mode)choose(m,m==="expert"?format():undefined)});
$("desk").oninput=e=>{
 const id=e.target.id;
 if(["animate","sound","show"].includes(id))return;
 if(["day","seed"].includes(id))closeBook();
 resetOutput();
};
$("format").onchange=resetOutput;
$("language-select").onchange=e=>setLanguage(e.target.value);
onLanguageChange(render);
let pref="en";try{pref=localStorage.getItem("enigma-language")||"en"}catch{}
setLanguage(pref);readLink();window.addEventListener("hashchange",readLink);
})();
