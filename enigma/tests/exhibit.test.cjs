const test=require('node:test'), assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs'), path=require('node:path');
test('Museum journey, language changes, restart',()=>{
 const nodes={},getElementById=id=>nodes[id]??={dataset:{},children:[],setAttribute(){},append(...x){this.children.push(...x)},classList:{toggle(){}},focus(){}};
 const context=vm.createContext({document:{getElementById,createElement:()=>getElementById(Symbol()),documentElement:{},body:{dataset:{}},querySelectorAll:s=>s==='[data-view]'?['guided','museum','clean'].map(view=>Object.assign(getElementById(view),{dataset:{view}})):[],addEventListener(){}},URL,location:{href:'https://example.org/?mode=museum'},history:{replaceState(){}},drawWires(){}});
 for(const name of ['i18n','core','exhibit'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',name+'.js'),'utf8'),context);
 const click=(id,n=1)=>{for(let i=0;i<n;i++)nodes[id].onclick()};
 assert.equal(context.document.body.dataset.mode,'museum');
 click('advance',3);assert.equal(nodes['tape-out'].textContent,'B D Z');
 click('continue');assert.equal(nodes.advance.disabled,true);
 for(const box of nodes.wheels.children)box.children[1].onclick();
 assert.equal(nodes.advance.disabled,false);click('advance',4);click('continue');
 click('advance',2);vm.runInContext('setLanguage("pl")',context);click('advance',3);
 assert.equal(nodes['tape-out'].textContent,'R A D I O');assert.equal(nodes['visit-score'].textContent,'Ukończono 3/3');
 click('continue');assert.equal(nodes['visit-end'].hidden,false);click('visit-again');assert.equal(nodes['visit-score'].textContent,'Ukończono 0/3');
});
