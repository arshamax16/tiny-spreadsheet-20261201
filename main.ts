import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const ER=c=>({e:c}),VE=ER('#VALUE!'),DE=ER('#DIV/0!'),NE=ER('#N/A'),FE=ER('#REF!'),UE=ER('#NUM!'),ME=ER('#NAME?'),CE=ER('#CIRC!');
const isE=v=>v&&v.e,FIN=x=>Number.isFinite(x)?x:UE,E=-2209161600000;
const NUM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function run(text){const at=new Map(),F=[];let D;
function tok(s){return[...s.matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g)].map(m=>m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}
function parse(s){const T=tok(s);let i=0;const is=v=>T[i]?.[0]==='o'&&T[i][1]===v,OP=['=<><><=>=','&','+-','*/','^'];
function prim(){const t=T[i++];if(t[0]==='l')return()=>t[1];if(t[0]==='r'){const q=t[1].split(':').map(cv),a=q[0],b=q[1]||a,n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];D.push(n);const f=()=>n[1]===n[3]&&n[2]===n[4]?val(n[1],n[2]):VE;f.g=n;return f}if(t[0]==='w'){if(is('(')){i++;const A=[];while(!is(')')){A.push(P(0));if(is(','))i++;else break}i++;const nm=t[1];return()=>{const f=FN[nm];return f?f(A):ME}}if(t[1]==='TRUE'||t[1]==='FALSE')return()=>t[1]==='TRUE';return()=>ME}if(t[1]==='('){const e=P(0);i++;return e}}
const un=()=>{if(is('-')||is('+')){const o=T[i++][1],a=un();return()=>{if(o==='+')return a();const x=TN(a());return isE(x)?x:0-x||0}}return prim()};
const pc=()=>{let a=un();while(is('%')){i++;const b=a;a=()=>{const x=TN(b());return isE(x)?x:x/100}}return a};
const P=d=>{let a=d>4?pc():P(d+1);while(d<5&&T[i]?.[0]==='o'&&OP[d].includes(T[i][1])){const o=T[i++][1],l=a,r=P(d+1);a=()=>bn(o,l(),r())}return a};
return P(0)}
for(const ln of text.split('\n')){if(!ln)continue;const p=ln.split('\t'),ref=p[0],ct=p[1],[c,r]=cv(ref),f=ct[0]==='=';
const x={c,r,ref,f};
if(f){D=[];x.t=parse(ct.slice(1));x.d=D;F.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
at.set(r*32+c,x)}
for(const x of F){const s=new Set();for(const n of x.d)for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);x.d=[...s]}
const circ=new Set();for(const x of F){const s=new Set(x.d);for(const v of s)for(const w of v.d)s.add(w);if(s.has(x))circ.add(x)}
const val=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return CE;return x.v??=x.t()??0};
const TN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v==='boolean')return v?1:0;const m=NUM.exec(v);return m?m[2]?+m[1]/100:+m[1]:VE};
const TT=v=>{if(typeof v==='string')return v;if(v===null)return'';if(isE(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15))};
const TB=v=>{if(typeof v==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VE};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const nums=A=>{const o=[];for(const a of A){const q=a.g;if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=TN(a());if(isE(v))return v;o.push(v)}}return o};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const RN=(A,k)=>{const v=TN(A[k]());return isE(v)?v:Math.trunc(v)},vc=(A,a,b)=>A.length<a||A.length>b;
function side(A,l){if(vc(A,1,2))return VE;const t=TT(A[0]());if(isE(t))return t;const n=A.length===2?RN(A,1):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(A,k){if(A.length!==1)return VE;let n=TN(A[0]());if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return UE;const d=new Date(n*864e5+E);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const ag=(A,m)=>{const x=nums(A);if(isE(x))return x;let s=0,mn=x[0],mx=x[0];for(const n of x){s+=n;if(n<mn)mn=n;if(n>mx)mx=n}return m===0?FIN(s):m===1?x.length?FIN(s/x.length):DE:m===2?x.length?mn:0:x.length?mx:0};
const FN={
SUM:A=>ag(A,0),AVERAGE:A=>ag(A,1),MIN:A=>ag(A,2),MAX:A=>ag(A,3),
COUNT:A=>{let n=0;for(const a of A){const q=a.g;if(q){for(const v of cells(q))if(typeof v==='number')n++;continue}const v=a();if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!isE(TN(v)))n++}return n},
IF:A=>{if(vc(A,2,3))return VE;const c=TB(A[0]());if(isE(c))return c;return c?A[1]():A.length===3?A[2]():false},
VLOOKUP:A=>{if(vc(A,3,4))return VE;const v=A[0]();if(isE(v))return v;if(v===null)return NE;const q=A[1].g;if(!q)return VE;const col=RN(A,2);if(isE(col))return col;const ap=A.length===4?TB(A[3]()):true;if(isE(ap))return ap;if(col<1)return VE;if(col>q[3]-q[1]+1)return FE;const k=lk(v,cells({...q,3:q[1]}),ap?1:0);return k<0?NE:val(q[1]+col-1,q[2]+k)},
INDEX:A=>{if(vc(A,2,3))return VE;const q=A[0].g;if(!q)return VE;let row=RN(A,1);if(isE(row))return row;let col=1;if(A.length===3){col=RN(A,2);if(isE(col))return col}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return VE;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return FE;return val(q[1]+col-1,q[2]+row-1)},
MATCH:A=>{if(vc(A,2,3))return VE;const v=A[0]();if(isE(v))return v;if(v===null)return NE;const q=A[1].g;if(!q)return VE;let t=1;if(A.length===3){t=RN(A,2);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NE;const k=lk(v,cells(q),t);return k<0?NE:k+1},
CONCAT:A=>{let s='';for(const a of A){const q=a.g;for(const v of q?cells(q):[a()]){const t=TT(v);if(isE(t))return t;s+=t}}return s},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{if(A.length!==1)return VE;const t=TT(A[0]());return isE(t)?t:t.length},
DATE:A=>{if(A.length!==3)return VE;const p=A.map((a,k)=>RN(A,k)),e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return UE;const s=(Date.UTC(y,m-1,d)-E)/864e5;return s<61||s>2958465||s!==s?UE:s},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function bn(op,a,b){
if(op==='&'){const s=TT(a),t=TT(b);return isE(s)?s:isE(t)?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=TN(a),y=TN(b);if(isE(x))return x;if(isE(y))return y;
if(op==='/')return y===0?DE:FIN(x/y);
if(op==='^'){if(x===0)return y===0?UE:y<0?DE:0;const p=x**y;return Number.isNaN(p)?UE:FIN(p)}
return FIN(op==='+'?x+y:op==='-'?x-y:x*y)}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):String(v);
return F.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))).join('\n')+'\n'}
for(const id of fs.readdirSync(I).sort()){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',run(t))}
