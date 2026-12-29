/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
(function (root) {
    "use strict";
    const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const configs = {
        I: ["EKMFLGDQVZNTOWYHXUSPAIBRCJ", "Q"],
        II: ["AJDKSIRUXBLHWTMCQGZNPYFVOE", "E"],
        III: ["BDFHJLCPRTXVZNYEIWGAKMUSQO", "V"],
        IV: ["ESOVPZJAYQUIRHXLNFTGKDCMWB", "J"],
        V: ["VZBRGITYUPSDNHLXAWMJQOFECK", "Z"]
    };
    const numbers = s => Array.from(s, c => A.indexOf(c));
    const reflector = numbers("YRUHQSLDPXNGOKMIEBFZCWVJAT");
    const normalize = s => {
        if (typeof s !== "string") throw Error("Invalid input type");
        if (s.length > 10000) throw Error("Message too long (maximum 10,000 characters)");
        return s.toUpperCase().replace(/[^A-Z]/g, "");
    };
    const parseOrder = s => {
        if (typeof s !== "string" || s.length > 30) throw Error("Invalid rotor order");
        const order = s.trim().toUpperCase().split(/\s+/);
        if (order.length !== 3 || new Set(order).size !== 3 ||
            order.some(x => !Object.hasOwn(configs, x))) throw Error("Choose three different rotors I–V");
        return order;
    };
    const parseKey = s => {
        if (typeof s !== "string" || !/^[A-Z]{3}$/.test(s.toUpperCase())) throw Error("Key must contain three A-Z letters");
        return numbers(s.toUpperCase());
    };
    const parsePlug = s => {
        if (typeof s !== "string" || s.length > 200) throw Error("Invalid plugboard");
        const p = Array.from({length:26}, (_, i) => i), used = new Set();
        const pairs = s.trim().toUpperCase().split(/\s+/).filter(Boolean);
        if (pairs.length > 10) throw Error("Maximum 10 plugboard pairs");
        for (const pair of pairs) {
            if (!/^[A-Z]{2}$/.test(pair) || pair[0] === pair[1] || used.has(pair[0]) || used.has(pair[1]))
                throw Error("Invalid or repeated plugboard connection");
            const [a,b] = numbers(pair); p[a] = b; p[b] = a;
            used.add(pair[0]); used.add(pair[1]);
        }
        return p;
    };
    const mod = x => (x + 26) % 26;
    // Precompute forward and reverse permutations for all rotor positions.
    const rotorCache = new Map();
    function rotor(name, ring) {
        const cacheKey = name + ":" + ring;
        if (rotorCache.has(cacheKey)) return rotorCache.get(cacheKey);
        const [wiring, notch] = configs[name], w = numbers(wiring), inv = new Uint8Array(26);
        w.forEach((v,i) => inv[v] = i);
        const f = [], b = [];
        for (let pos = 0; pos < 26; pos++) {
            const shift = pos - ring, fw = new Uint8Array(26), bw = new Uint8Array(26);
            for(let i=0;i<26;i++) {
                fw[i] = mod(w[mod(i+shift)]-shift);
                bw[i] = mod(inv[mod(i+shift)]-shift);
            }
            f.push(fw); b.push(bw);
        }
        const r = {f,b,notch:A.indexOf(notch)};
        rotorCache.set(cacheKey,r); return r;
    }
    function machine(order, rings, plug) {
        const [l,m,r] = order.map((name,i)=>rotor(name,rings[i]));
        function step(p) {
            if (p[1] === m.notch) {p[0]=(p[0]+1)%26; p[1]=(p[1]+1)%26;}
            else if (p[2] === r.notch) p[1]=(p[1]+1)%26;
            p[2]=(p[2]+1)%26;
        }
        function letter(n,p,trace) {
            step(p);
            const a=plug[n], b=r.f[p[2]][a], c=m.f[p[1]][b], d=l.f[p[0]][c],
                e=reflector[d], f=l.b[p[0]][e], g=m.b[p[1]][f], h=r.b[p[2]][g], i=plug[h];
            if(trace) return [n,a,b,c,d,e,f,g,h,i].map(x=>A[x]);
            return i;
        }
        return {step,letter};
    }
    const keyString = p => p.map(i=>A[i]).join("");
    function encrypt({order="I II III", positions="AAA", rings="AAA", plugboard="", message=""}={}) {
        const ord=parseOrder(order), p=parseKey(positions), ring=parseKey(rings), plug=parsePlug(plugboard);
        const m=machine(ord,ring,plug), input=normalize(message), trace=[];
        let result="";
        for(let i=0;i<input.length;i++){
            const path=m.letter(A.indexOf(input[i]),p,true), output=path[9];
            result+=output;
            const rec={input:input[i],output,signal:path,positions:p.map(x=>A[x])};
            if(i<60) trace.push(rec); else if(i===input.length-1) trace[59]=rec;
        }
        return {result,rotor_positions:p.map(x=>A[x]),trace};
    }
    function analyze({ciphertext="",crib=""}={}) {
        const c=normalize(ciphertext), k=normalize(crib);
        if(!k.length||k.length>c.length) throw Error("Invalid crib length");
        const total=c.length-k.length+1, candidates=[];
        for(let i=0;i<total;i++){
            let valid=true;
            for(let j=0;j<k.length;j++) if(c[i+j]===k[j]){valid=false;break;}
            if(valid)candidates.push(i);
        }
        const rejected=total-candidates.length;
        return {total,candidates,rejected,reduction:Number((100*rejected/total).toFixed(2))};
    }
    function orders(){
        const names=Object.keys(configs), out=[];
        for(const a of names)for(const b of names)for(const c of names)if(a!==b&&b!==c&&a!==c)out.push([a,b,c]);
        return out;
    }
    function prepare(data,parallel){
        const ciphertext=normalize(data.ciphertext??""), crib=normalize(data.crib??"");
        if(ciphertext.length>100)throw Error("Maximum 100 ciphertext letters");
        if(crib.length<4||crib.length>ciphertext.length)throw Error("Crib must contain at least 4 letters and fit the ciphertext");
        const offset=parallel?data.offset:0;
        if(!Number.isInteger(offset)||offset<0||offset+crib.length>ciphertext.length)throw Error("Invalid crib position");
        return {ciphertext,crib,offset,orders:parallel?orders():[parseOrder(data.order??"I II III")]};
    }
    function search(data,parallel,selectedOrders){
        const c=numbers(data.ciphertext), k=numbers(data.crib), off=data.offset, matches=[];
        let total_matches=0, attempts=0;
        for(const order of selectedOrders){
            const m=machine(order,[0,0,0],parsePlug(""));
            const p=[0,0,0];
            for(let a=0;a<26;a++)for(let b=0;b<26;b++)for(let d=0;d<26;d++){
                p[0]=a;p[1]=b;p[2]=d;attempts++;
                let plaintext="",found=true;
                if(parallel){
                    for(let i=0;i<off;i++)m.step(p);
                    for(let i=0;i<k.length;i++)if(m.letter(c[off+i],p,false)!==k[i]){found=false;break;}
                    if(!found)continue;
                    if(matches.length<20){
                        p[0]=a;p[1]=b;p[2]=d;
                        for(const n of c)plaintext+=A[m.letter(n,p,false)];
                    }
                }else{
                    for(const n of c)plaintext+=A[m.letter(n,p,false)];
                    if(!plaintext.includes(data.crib))continue;
                }
                total_matches++;
                if(matches.length<20){
                    const match={key:keyString([a,b,d]),message:plaintext};
                    if(parallel)match.rotors=order.join(" ");
                    matches.push(match);
                }
            }
        }
        return {attempts,total_matches,matches};
    }
    const api={encrypt,analyze,prepare,search,orders};
    root.Enigma=api;
    if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(globalThis);
