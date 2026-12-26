console.log('sort',[5,100,20].sort());
const s={volume:0};console.log('vol',s.volume||50);
const cart=[1,2];const same=cart;cart.length=0;console.log('len0',cart,same);
for(const v of[0,'',false,null,undefined])console.log('==null',JSON.stringify(v),v==null);
(async()=>{const save=x=>new Promise(r=>setTimeout(()=>{console.log('saved',x);r()},10));[1,2].forEach(async x=>{await save(x)});console.log('All saved')})();
