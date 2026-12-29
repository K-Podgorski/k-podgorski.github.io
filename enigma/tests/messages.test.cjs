const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const read=f=>fs.readFileSync(__dirname+"/../"+f,"utf8");
function desk(hash=""){
 const nodes={},html=read("messages.html");
 for(const [,id] of html.matchAll(/ id="([^"]+)"/g))nodes[id]={setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},selectedOptions:[{}],value:""};
 let pixels;
 nodes.qr.getContext=()=>({fillRect(x,y,w,h){
  if(!x&&!y)pixels=Buffer.alloc(w*h,255);
  else for(let i=y;i<y+h;i++)pixels.fill(0,i*nodes.qr.width+x,i*nodes.qr.width+x+w);
 }});
 nodes.qr.toDataURL=()=>pixels;
 const document={documentElement:{},querySelectorAll:()=>[],getElementById:k=>nodes[k]};
 const c=vm.createContext({crypto:require("node:crypto").webcrypto,TextEncoder,TextDecoder,document,window:null,addEventListener(){},location:{origin:"https://k-podgorski.com",pathname:"/enigma/messages.html",hash},history:{replaceState(){}},navigator:{clipboard:{writeText:v=>nodes.copied=v}}});
 c.window=c;
 for(const f of ["i18n.js","core.js","qr.js","messages.js"])vm.runInContext(read(f),c);
 for(const [,k] of html.matchAll(/data-i18n="([^"]+)"/g)){c.k=k;assert(vm.runInContext("Object.hasOwn(locales.pl,k)",c),k)}
 return nodes;
}
test("Telegram round trip with separate key, language and QR",async()=>{
 const a=desk(),text="Łódź, 18:30! Meet me 🙂";
 a.body.value=text;a.run.onclick();assert.equal(a.code.hidden,false);await a.link.onclick();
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
 const a=desk();a.format.value="a";a.rotors.value="I II III";a.start.value=a.ring.value="AAA";a.pairs.value="";
 a.body.value="AAAAA";a.run.onclick();assert.equal(a.letters.textContent,"BDZGO");
 a.body.value="A".repeat(800);a.run.onclick();assert.equal(a.code.hidden,false);
 a.body.value+="A";a.run.onclick();assert(a["result-box"].hidden);assert.equal(a.error.textContent,"Message too long");
 assert.equal(desk("#u=BAD%20LINK").error.textContent,"Invalid telegram link");
});
