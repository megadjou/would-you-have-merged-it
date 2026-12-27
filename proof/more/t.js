console.log('round',Math.round(1.005*100)/100, (1.005).toFixed(2));
try{const user=null;if(typeof user==='object')user.name}catch(e){console.log('typeof',e.constructor.name)}
console.log('month',new Date(2026,1,31).toDateString());
const o={address:{city:'Baku'}};const c={...o};c.address.city='Doha';console.log('shallow',o.address.city);
let t=0;for(const p in [10,20])t+=p;console.log('forin',t);
const l=['ann','bob'];for(const n of['ann','zoe'])console.log('indexOf',n,l.indexOf(n)?'found':'missing');
console.log('parseInt',['1','2','3'].map(parseInt));
const ev=JSON.parse(JSON.stringify({date:new Date()}));try{ev.date.getFullYear()}catch(e){console.log('json',typeof ev.date,e.constructor.name)}
const mk=n=>{name:n};console.log('arrow',mk('x'));
let a=1,b=2;[a,b]=[b,a];console.log('swap',a,b);const{password,...safe}={name:'x',password:'y'};console.log('rest',safe);console.log('at',[1,2,3].at(-1),[].at(-1));
console.log('!!',[0,'',null,'a',[]].map(v=>!!v));
(async()=>{const r=[];const w=(n,ms)=>new Promise(k=>setTimeout(()=>{r.push(n);k(n)},ms));for(const[n,ms]of[['a',20],['b',5]])await w(n,ms);console.log('for await order',r);console.log('all',await Promise.all([w('x',20),w('y',5)]))})();
