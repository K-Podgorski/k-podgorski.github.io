const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),crypto=require("node:crypto");
const html=fs.readFileSync(__dirname+"/../Enigma-Museum.html","utf8");
test("standalone exhibit, playback, languages, timer",()=>{
 assert.doesNotMatch(html,/<(?:link|script|img)\b[^>]*(?:src|href)=/);
 for(const [,tag,data] of html.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g))
  assert.ok(html.includes("sha256-"+crypto.createHash("sha256").update(data).digest("base64")));
 let now=0;const events={},timers=new Map(),nodes={};
 const element=()=>({children:[],dataset:{},append(...a){this.children.push(...a)},focus(){},click(){this.onclick()},setAttribute(){},classList:{toggle(){}}});
 for(const [,key] of html.matchAll(/ id="([^"]+)"/g))nodes[key]=element();
 const document={getElementById:k=>nodes[k],createElement:element,body:{dataset:{kiosk:"",mode:"museum"},hasAttribute:()=>true},documentElement:{},querySelectorAll:()=>[],addEventListener:(k,f)=>events[k]=f,dispatchEvent:e=>events[e.type]?.(e)};
 const context=vm.createContext({document,URL,location:{href:"file:///Enigma-Museum.html"},MutationObserver:class{},Date:{now:()=>now},window:{scrollTo(){}},matchMedia:()=>({matches:false}),CustomEvent:class{constructor(type,{detail}){Object.assign(this,{type,detail})}},setInterval(f,n){timers.set(n,f);return n},clearInterval:n=>timers.delete(n)});
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
 nodes.advance.click();timers.get(850)();
 const [controls,track,desc]=nodes["museum-track"].children;
 assert.match(desc.textContent,/2\/10/);controls.children[1].click();assert.ok(!timers.has(850));
 controls.children[2].click();assert.match(desc.textContent,/3\/10/);
 nodes["language-select"].onchange({target:{value:"pl"}});nodes.years.children[3].click();assert.match(nodes["date-text"].textContent,/Lorenza/);
 now=105000;timers.get(1000)();assert.equal(nodes.idle.hidden,false);
 nodes.stay.click();now=120000;timers.get(1000)();assert.equal(nodes["tape-out"].textContent,"B · ·");
 now=225000;timers.get(1000)();assert.equal(nodes["tape-out"].textContent,"· · ·");assert.match(nodes["date-title"].textContent,/1932/);
});
