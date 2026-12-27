// Runs the claims behind the TypeScript questions. tsc --strict must accept it, then node runs it
const t=async(n:string,f:()=>unknown)=>{try{console.log(n,JSON.stringify(await f()))}catch(e){console.log(n,'THREW',e instanceof Error?e.message:e)}};
type User={name:string;email:string};
enum Role{Reader,Writer,Admin}
class Session{constructor(public name:string,private token:string){}}
type Cat={name:string;meow():string};type Dog={name:string;bark():string};
function isCat(p:Cat|Dog):p is Cat{return "name" in p}
function canOpen(u:{role?:Role}){return u.role?true:false}
const people=[{name:"Ada",phone:"1"}];
const defaults:{readonly tags:string[]}={tags:["news"]};
function newPost(){const tags=defaults.tags;tags.push("draft");return{tags}}
function update(u:User,c:Partial<User>):User{return{...u,...c}}
type UserId=string;type OrderId=string;function refund(o:OrderId,u:UserId){return`order ${o}, user ${u}`}
const isActive=async(_:string)=>false;
type Shape={kind:"circle";radius:number}|{kind:"square";side:number};
function area(s:Shape){switch(s.kind){case"circle":return 3*s.radius;case"square":return s.side**2;default:const forgotten:never=s;throw new Error("Unknown shape: "+forgotten)}}
const sizes=["S","M","L"]as const;type Size=(typeof sizes)[number];const m:Size="M";
type P={n:string};const find=(n:string):P|undefined=>n==="a"?{n}:undefined;
(async()=>{
await t('as',()=>{const u=JSON.parse('{"error":"not found"}')as User;return u.name.toUpperCase()});
await t('enum reader',()=>canOpen({role:Role.Reader}));
await t('bang',()=>people.find(p=>p.name==="Bob")!.phone);
await t('any',()=>{const s=JSON.parse('{"port":80}');return String(s.prot)});
await t('||',()=>{const s:{volume?:number}={volume:0};return s.volume||50});
await t('index',()=>{const a:string[]=[];return a[0].toUpperCase()});
await t('private',()=>new Session("Ada","secret"));
await t('readonly',()=>{newPost();newPost();newPost();return defaults});
await t('guard',()=>{const d:Cat|Dog={name:"Rex",bark:()=>"w"}as Cat|Dog;return isCat(d)?d.meow():""});
await t('partial',()=>{const form:{name?:string;email?:string}={name:"x"};const r=update({name:"a",email:"a@b"},{name:form.name,email:form.email});return[Object.keys(r),String(r.email)]});
await t('filter',async()=>Promise.all(["a","b"].filter(async x=>await isActive(x))));
await t('swap',()=>{const user={id:"U1"},order={id:"O1"};return refund(user.id,order.id)});
await t('catch',()=>{try{throw"no"}catch(e){return e instanceof Error?e.message:"Something went wrong"}});
await t('never',()=>[area({kind:"square",side:2}),m]);
await t('filter undefined',()=>{const f:(P|undefined)[]=["a","b"].map(find);const p:P[]=f.filter(x=>x!==undefined);return p});
for(const u of[undefined,{},{profile:{}},{profile:{name:""}}]as({profile?:{name?:string}}|undefined)[])await t('?.',()=>u?.profile?.name??"Guest");
await t('shape',()=>{const send=(to:{email:string})=>to.email;const user={id:7,name:"A",email:"a@b"};return send(user)});
})();
