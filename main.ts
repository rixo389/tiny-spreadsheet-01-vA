import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',V={e:'#VALUE!'},D={e:'#DIV/0!'},K={e:'#REF!'},N={e:'#NAME?'},Y={e:'#N/A'},U={e:'#NUM!'},G={e:'#CIRC!'},E=v=>typeof v?.e==='string',Q=v=>typeof v==='number',S=v=>typeof v==='string',B=v=>typeof v==='boolean';
const X=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cv=s=>{s=s.replace(/\$/g,'');return[s.charCodeAt(0)-64,+s.slice(1)]};
function parse(src){const A=[...src.matchAll(X)];const NM=[];let i=0;
const is=v=>A[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();for(;o.includes(A[i]?.[5]);)a=['b',A[i++][5],a,n()];return a};
const prim=()=>{const t=A[i++];if(!t)throw 0;
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const q=t[3].split(':').map(cv),r=q.flat(),u=q[1]?r:r.concat(r);NM.push(u);return[q[1]?'g':'r',...u]}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(is('(')){i++;const a=[];if(!is(')'))do{a.push(cm())}while(is(',')&&i++);if(!is(')'))throw 0;i++;return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['w',w]}
if(t[5]==='('){const e=cm();if(!is(')'))throw 0;i++;return e}throw 0};
const un=()=>{let a=is('-')||is('+')?['n',A[i++][5],un()]:prim();for(;is('%');i++)a=['p',a];return a};
let cm=un;cm=bin(bin(bin(bin(bin(cm,'^'),'*/'),'+-'),'&'),'<>=<><=');
const t=cm();if(i<A.length)throw 0;return[t,NM]}
function wb(text){
const C={},Fm=[];
for(const ln of text.split('\n')){if(!ln)continue;const[ref,s]=ln.split('\t'),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),k:ref};
if(s[0]==='='){[x.a,x.d]=parse(s.slice(1));Fm.push(x)}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s));
C[x.r*32+x.c]=x}
for(const x of Fm){const s=new Set();for(const n of x.d)for(const g of Fm)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])s.add(g);x.dp=s}
for(const x of Fm){const s=new Set(),q=[...x.dp];while(q.length){const v=q.pop();if(v===x){x.ci=1;break}if(!s.has(v))s.add(v),q.push(...v.dp)}}
const fin=x=>isFinite(x)?x:U;
const get=(c,r)=>{const x=C[r*32+c]||{};if(!x.a)return x.v??null;if(x.ci)return G;x.v??=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>Q(v)||v===null?v||0:E(v)?v:B(v)?+v:(m=>m?+m[1]/(m[2]?100:1):V)(NT.exec(v));
const toT=v=>S(v)||v===null?v||'':E(v)?v:B(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const toB=v=>B(v)||E(v)?v:v===null?false:Q(v)?+v:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>Q(v)?0:S(v)?1:2;
const ord=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x-y;a=S(a)?a.toLowerCase():+a;b=S(b)?b.toLowerCase():+b;return(a>b)-(a<b)};
const rc=n=>n[0]==='g'||n[0]==='r'?n.slice(1):null;
const cells=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(get(x,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cells(q):[toN(ev(n))]){if(E(v))return v;Q(v)&&o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||E(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0&&o===0)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f};
const wn=a=>{const v=toN(ev(a));return E(v)?v:Math.trunc(v)},ar=(a,l,h,f)=>a.length>=l&&a.length<=h?f():V;
const sm=x=>x.reduce((s,v)=>s+v,0),ag=(a,f)=>{const x=nums(a);return E(x)?x:f(x)};
const side=(a,l)=>ar(a,1,2,()=>{const t=toT(ev(a[0]));if(E(t))return t;const n=a[1]?wn(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)});
const part=(a,k)=>ar(a,1,1,()=>{const n=wn(a[0]);if(E(n))return n;if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]});
const FN={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)n+=cells(q).filter(Q).length;else n+=((v)=>Q(v)||B(v)||S(v)&&!E(toN(v))?1:0)(ev(x))}return n},
IF:a=>ar(a,2,3,()=>{const c=toB(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false}),
VLOOKUP:a=>ar(a,3,4,()=>{const v=ev(a[0]),q=rc(a[1]);if(E(v))return v;if(v===null)return Y;if(!q)return V;const c=wn(a[2]),ap=a.length<4||toB(ev(a[3]));return E(c)?c:E(ap)?ap:c<1?V:c>q[2]-q[0]+1?K:(k=>k<0?Y:get(q[0]+c-1,q[1]+k))(look(v,cells([q[0],q[1],q[0],q[3]]),ap?1:0))}),
INDEX:a=>ar(a,2,3,()=>{const q=rc(a[0]);if(!q)return V;let r=wn(a[1]),c=1;if(a.length===3)c=wn(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}return E(r)?r:E(c)?c:r<1||c<1?V:r>q[3]-q[1]+1||c>q[2]-q[0]+1?K:get(q[0]+c-1,q[1]+r-1)}),
MATCH:a=>ar(a,2,3,()=>{const v=ev(a[0]),q=rc(a[1]);if(E(v))return v;if(v===null)return Y;if(!q)return V;let t=a.length===3?wn(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return Y;return(k=>k<0?Y:k+1)(look(v,cells(q),t))}),
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cells(q):[ev(n)]){const t=toT(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>ar(a,1,1,()=>(t=>E(t)?t:t.length)(toT(ev(a[0])))),
DATE:a=>ar(a,3,3,()=>{const p=a.map(wn),e=p.find(E),mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),t=new Date(0);t.setUTCFullYear(yy,mo-yy*12,p[2]);const s=t.getTime()/864e5+25569;return e?e:p[0]<1900||p[0]>9999||s!==s||s<61||s>2958465?U:s}),
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(op,a,b){
if(op==='&'){const s=toT(a),t=toT(b);return E(s)?s:E(t)?t:s+t}
if(/^[<>=]/.test(op)){const o=ord(a,b);return E(a)?a:E(b)?b:{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=toN(a),y=toN(b);return E(x)?x:E(y)?y:op==='/'?y===0?D:fin(x/y):op==='^'?x===0&&y===0?U:x===0&&y<0?D:x**y!==x**y?U:fin(x**y):fin({'+':x+y,'-':x-y,'*':x*y}[op])}
const EV={l:n=>n[1],r:n=>get(n[1],n[2]),g:()=>V,w:()=>N,n:n=>{const v=ev(n[2]);return n[1]==='+'?v:(x=>E(x)?x:-x||0)(toN(v))},p:n=>{const x=toN(ev(n[1]));return E(x)?x:x/100},f:n=>{const g=FN[n[1]];return g instanceof Function?g(n[2]):N},b:n=>bn(n[1],ev(n[2]),ev(n[3]))};
const ev=n=>EV[n[0]](n);
const fmt=v=>E(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+(v||0);
return Fm.map(x=>x.k+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:!0}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
