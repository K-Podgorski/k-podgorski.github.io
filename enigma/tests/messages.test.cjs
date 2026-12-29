const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const read=f=>fs.readFileSync(__dirname+"/../"+f,"utf8");
function desk(hash="",mask="disc"){
 const nodes={},html=read("messages.html");
 function element(){return {addEventListener(k,fn){this["on"+k]=fn},children:[],dataset:{},append(n){this.children.push(n)},replaceChildren(){this.children=[]},setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},selectedOptions:[{}],value:""}}
 for(const [,id] of html.matchAll(/ id="([^"]+)"/g))nodes[id]=element();
 let pixels;
 nodes.qr.getContext=()=>({fillRect(x,y,w,h){
  if(!x&&!y)pixels=Buffer.alloc(w*h,255);
  else for(let i=y;i<y+h;i++)pixels.fill(0,i*nodes.qr.width+x,i*nodes.qr.width+x+w);
 }});
 nodes.qr.toDataURL=()=>pixels;
 const document={createElement:element,documentElement:{},querySelectorAll:()=>[],getElementById:k=>nodes[k]};
 const c=vm.createContext({crypto:require("node:crypto").webcrypto,TextEncoder,TextDecoder,document,window:null,matchMedia:()=>({matches:true}),clearInterval,setInterval,addEventListener(){},location:{origin:"https://k-podgorski.com",pathname:"/enigma/messages.html",hash},history:{replaceState(){}},navigator:{clipboard:{writeText:v=>nodes.copied=v}}});
 c.window=c; c.getComputedStyle=()=>({getPropertyValue:()=>mask});
 for(const f of ["i18n.js","core.js","qr.js","radio.js","messages.js"])vm.runInContext(read(f),c);
 for(const [,k] of html.matchAll(/data-i18n="([^"]+)"/g)){c.k=k;assert(vm.runInContext("Object.hasOwn(locales.pl,k)",c),k)}
 return nodes;
}
test("Telegram round trip with separate key, language and QR",async()=>{
 const a=desk(),text="Łódź, 18:30! Meet me 🙂";
 a.expert.onclick();a.body.value=text;a.run.onclick();assert.equal(a.code.hidden,false);await a.link.onclick();
 assert.equal(a.copied,"https://k-podgorski.com/enigma/messages.html#u="+a.letters.textContent.replaceAll(" ",""));
 if(process.env.QR_TEST){fs.writeFileSync("/tmp/qr.raw",a.save.href);fs.writeFileSync("/tmp/expected",a.copied);}
 const b=desk("#"+a.copied.split("#")[1]);
 assert.equal(b.rotors.value,"");b["language-select"].onchange({target:{value:"pl"}});
 assert.equal(b.run.textContent,"Odszyfruj wiadomość");
 for(const k of ["rotors","start","ring","pairs"])b[k].value=a[k].value;
 b.run.onclick();assert.equal(b.letters.textContent,text);
 b.clear.onclick();assert.equal(b.letters.textContent,"");
});
test("Classic, limits and malformed QR",()=>{
 const a=desk();a.expert.onclick();a.format.value="a";a.rotors.value="I II III";a.start.value=a.ring.value="AAA";a.pairs.value="";
 a.body.value="AAAAA";a.run.onclick();assert.equal(a.letters.textContent,"BDZGO");
 a.body.value="A".repeat(800);a.run.onclick();assert.equal(a.code.hidden,false);
 a.body.value+="A";a.run.onclick();assert(a["result-box"].hidden);assert.equal(a.error.textContent,"Message too long");
 assert.equal(desk("#u=BAD%20LINK").error.textContent,"Invalid telegram link");
});
test("Easy by default, simulated receivers, decoded copy, reply, cancellation",async()=>{
 const a=desk();assert.equal(a.simple.hidden,false);assert(a.advanced.hidden);
 a.body.value="Poznań 18:30 🙂";await a.run.onclick();assert.equal(a.error.textContent,"Enter a passphrase.");
 a.phrase.value="Orzeł1918";await a.run.onclick();await a.link.onclick();
 assert.match(a.copied,/^https:\/\/k-podgorski.com\/enigma\/messages.html#e=[A-Z]+$/);
 const b=desk("#"+a.copied.split("#")[1]);assert(b.editor.hidden);assert(!b.phrase.value);
 b.phrase.value="wrong";await b.run.onclick();assert(b["result-box"].hidden);
 b.phrase.value=a.phrase.value;b.animate.checked=true;await b.run.onclick();
 assert.equal(b.skip.hidden,false);b.skip.onclick();assert.equal(b.letters.textContent,a.body.value);
 assert.equal(b.config.children.length,8);await b.plain.onclick();assert.equal(b.copied,a.body.value);
 b.reply.onclick();assert.equal(b.body.value,"");assert.equal(b.phrase.value,a.phrase.value);
 b.body.value="Tak!";await b.run.onclick();await b.link.onclick();
 const c=desk("#"+b.copied.split("#")[1]);c.phrase.value=a.phrase.value;await c.run.onclick();
 assert.equal(c.letters.textContent,"Tak!");
 const pending=c.run.onclick();c.clear.onclick();await pending;assert(c["result-box"].hidden);assert.equal(c.phrase.value,"");
});
test("Monthly sheet, leap year, historical links and paper settings",async()=>{
 const a=desk();a.history.onclick();a.day.value="1940-02-29";a.body.value="Łódź";
 await a.book.onclick();assert.equal(a.days.children.length,29);
 await a.run.onclick();await a.link.onclick();assert.match(a.copied,/#h1940-02-29a=[A-Z]+$/);
 const b=desk("#"+a.copied.split("#")[1]);assert.equal(b.day.value,a.day.value);assert.equal(b.seed.value,"");
 b.seed.value=a.seed.value;await b.run.onclick();assert.equal(b.letters.textContent,"LODZ");
 b.expert.onclick();["rotors","start","ring","pairs"].forEach((f,i)=>b[f].value=a.days.children[28].children[i+1].textContent);
 await b.run.onclick();assert.equal(b.letters.textContent,"LODZ");
 a.day.value="1941-02-01";await a.book.onclick();assert.equal(a.days.children.length,28);
 assert.equal(desk("#h1941-02-29a=ABC").error.textContent,"Invalid telegram link");
});
test("Easy telegram preserves multilingual text across interface languages",async()=>{
 const a=desk(), choose=(d,value)=>d["language-select"].onchange({target:{value}});
 choose(a,"ja");assert.equal(a.run.textContent,"暗号化する");
 a.phrase.value="DEMO1932";a.body.value="こんにちは 你好 Łódź! Grüße, été, sí.";
 await a.run.onclick();await a.link.onclick();
 const b=desk("#"+a.copied.split("#")[1]);choose(b,"zh-Hans");
 assert.equal(b.run.textContent,"解密消息");b.phrase.value=a.phrase.value;
 await b.run.onclick();assert.equal(b.letters.textContent,a.body.value);
 for(const code of ["de","es","fr"]) {
  choose(b,code);assert.equal(b.letters.textContent,a.body.value);
  assert.notEqual(b.run.textContent,"Decrypt message");
 }
});
test("game phrase stays a masked text field on supported browsers",()=>{
 const html=read("messages.html");
 assert.match(html,/id="phrase" type="text" data-masked="true"[^>]*autocomplete="off"/);
 assert.match(read("messages.css"),/#phrase\[data-masked="true"\].*-webkit-text-security:disc/);
 for(const mask of ["disc",""]){
  const a=desk("",mask), hiddenType=mask?"text":"password";
  a.phrase.value="Übung 例";
  assert.equal(a.phrase.type,hiddenType);
  let blocked=0;
  const event={preventDefault(){blocked++}};
  a.phrase.oncopy(event);a.phrase.oncut(event);a.phrase.ondragstart(event);
  assert.equal(blocked,3);
  a.show.checked=true;a.show.onchange();
  assert.equal(a.phrase.type,"text");assert.equal(a.phrase.dataset.masked,"false");
  a.phrase.oncopy(event);assert.equal(blocked,3);
  a.reply.onclick();assert.equal(a.phrase.value,"Übung 例");
  assert.equal(a.phrase.type,hiddenType);assert.equal(a.phrase.dataset.masked,"true");
  a.show.checked=true;a.show.onchange();a.clear.onclick();
  assert.equal(a.phrase.value,"");assert.equal(a.show.checked,false);
  assert.equal(a.phrase.type,hiddenType);assert.equal(a.phrase.dataset.masked,"true");
 }
});
