/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const root=path.join(__dirname,"..");
const src=fs.readFileSync(path.join(root,"i18n.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
function sandbox(){
  const document={documentElement:{lang:"en"},getElementById:()=>({value:""}),querySelectorAll:()=>[]};
  const ctx=vm.createContext({document,localStorage:{setItem(){}},JSON});
  vm.runInContext(src,ctx);return ctx;
}
test("all visible HTML translation keys have Polish text",()=>{
  const ctx=sandbox(); const keys=Array.from(html.matchAll(/data-i18n="([^"]+)"/g),m=>m[1]);
  assert.ok(keys.length>40);for(const k of keys){ctx.key=k;assert.ok(vm.runInContext('Object.hasOwn(locales.pl,key)',ctx),k);}
});
test("switch languages; interpolate real signal values; unknown locales fall back",()=>{
  const c=sandbox();
  assert.equal(vm.runInContext('t("Rotor order")',c),"Rotor order");
  vm.runInContext('setLanguage("pl")',c);
  assert.equal(c.document.documentElement.lang,"pl");
  assert.equal(vm.runInContext('t("Letter {input} → {output} · Rotor windows: {positions}",{input:"A",output:"B",positions:"A A B"})',c),"Litera A → B · Okienka wirników: A A B");
  assert.equal(vm.runInContext('t("Choose three different rotors I–V")',c),"Wybierz trzy różne wirniki I–V");
  vm.runInContext('setLanguage("unknown")',c);
  assert.equal(c.document.documentElement.lang,"en");
});
test("locale coverage, interpolation, language menus and independent video credits",()=>{
 const c=sandbox();
 const messages=fs.readFileSync(path.join(root,"messages.html"),"utf8");
 const museum=fs.readFileSync(path.join(root,"Enigma-Museum.html"),"utf8");
 const tables=vm.runInContext('locales',c);
 for(const code of ["de","es","fr","ja","zh-Hans"]){
  const dict=tables[code];
  for(const page of [html,messages,museum])assert.ok(page.includes('value="'+code+'"'));
  for(const [,k] of (messages+museum+html.split('data-i18n="Cryptanalysis Laboratory"')[0]).matchAll(/data-i18n="([^"]+)"/g))assert.ok(dict[k],code+" "+k);
  const slots=s=>(s.match(/\{\w+\}/g)||[]).sort();
  for(const [k,v] of Object.entries(dict))assert.deepEqual(slots(k),slots(v),k);
  c.code=code;vm.runInContext("setLanguage(code)",c);assert.equal(c.document.documentElement.lang,code);
 }
 assert.equal(new Set([...html.matchAll(/youtube\.com\/watch\?v=([\w-]{11})/g)].map(m=>m[1])).size,5);
 assert.doesNotMatch(museum,/youtube\.com/);
});
