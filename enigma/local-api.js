/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
"use strict";
// Preserve the original UI contract without any network requests.
let recoveryRunning=false;
async function localRecovery(data, parallel) {
    if (recoveryRunning) throw Error("A recovery experiment is already running");
    const settings=Enigma.prepare(data,parallel);
    const count=parallel?Math.min(4,Math.max(1,navigator.hardwareConcurrency||1)):1;
    const chunk=Math.ceil(settings.orders.length/count), workers=[], jobs=[];
    const start=performance.now();
    recoveryRunning=true;
    try {
        for(let i=0;i<settings.orders.length;i+=chunk){
            const worker=new Worker("./recovery-worker.js");
            workers.push(worker);
            jobs.push(new Promise((resolve,reject)=>{
                worker.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.result);
                worker.onerror=()=>reject(Error("Browser worker failed"));
                worker.onmessageerror=()=>reject(Error("Browser worker message failed"));
                worker.postMessage({data:settings,parallel,orders:settings.orders.slice(i,i+chunk)});
            }));
        }
        const results=await Promise.all(jobs);
        const attempts=results.reduce((sum,r)=>sum+r.attempts,0);
        const elapsed=Math.max((performance.now()-start)/1000,0.001);
        return {attempts,workers:workers.length,time:Number(elapsed.toFixed(3)),
            keys_per_second:Math.round(attempts/elapsed),total_matches:results.reduce((sum,r)=>sum+r.total_matches,0),
            matches:results.flatMap(r=>r.matches).slice(0,20)};
    } finally {
        workers.forEach(w=>w.terminate());
        recoveryRunning=false;
    }
}
async function enigmaRequest(path, options) {
    try {
        const data=JSON.parse(options.body);
        let result;
        if(path==="/api/encrypt")result=Enigma.encrypt(data);
        else if(path==="/api/crib")result=Enigma.analyze(data);
        else if(path==="/api/recover")result=await localRecovery(data,false);
        else if(path==="/api/parallel")result=await localRecovery(data,true);
        else throw Error("Unknown local operation");
        return {ok:true,json:async()=>result};
    } catch(error) {
        return {ok:false,json:async()=>({error:error.message})};
    }
}
