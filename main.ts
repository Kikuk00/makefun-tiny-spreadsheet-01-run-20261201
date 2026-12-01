import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=x=>({e:x}),V=E('#VALUE!'),D=E('#DIV/0!'),U=E('#NUM!'),A=E('#N/A'),R=E('#REF!'),N=E('#NAME?'),K=E('#CIRC!'),isE=v=>v?.e!==undefined,fin=x=>isFinite(x)?x:U;
const T0=-2209075200000,TM=-2203891200000;
function toNum(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===undefined)return 0;if(v?.e!==undefined)return v;if(typeof v=='string'){const s=v.trim();if(/^[+-]?\d*\.?\d+([eE][+-]?\d+)?%?$/.test(s))return s.endsWith('%')?+s.slice(0,-1)*.01:+s}return V}
function toText(v){if(typeof v=='string')return v;if(v===undefined)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return String(+v.toPrecision(15));return v}
function toBool(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===undefined)return false;if(v?.e!==undefined)return v;if(typeof v=='string')return{true:true,false:false}[v.toLowerCase()]??V;return V}
function cmp(x,y){if(x===undefined)x={number:0,string:'',boolean:false}[typeof y];if(y===undefined)y={number:0,string:'',boolean:false}[typeof x];const R={number:0,string:1,boolean:2},a=R[typeof x],b=R[typeof y];if(a!==b)return a<b?-1:1;if(a===0)return x<y?-1:x>y?1:0;if(a===1){x=x.toLowerCase();y=y.toLowerCase();return x<y?-1:x>y?1:0}return x===y?0:x?1:-1}
let C,M,Y,RS;
function cv(k){if(k in M)return M[k];const c=C[k];return c?M[k]=c.a?Y[k]?K:evT(c.a):c.v:undefined}
function cO(d){const o=[];for(let r=d.r1;r<=d.r2;r++)for(let c=d.c1;c<=d.c2;c++)o.push(cv(c+':'+r));return o}
function lk(v,s,ty){let l=0;for(let i=0;i<s.length;i++){const c=s[i];if(c===undefined||isE(c)||typeof c!==typeof v)continue;const d=cmp(c,v);if(ty===0&&d===0)return i+1;if(ty){if(ty===1?d>0:d<0)break;l=i+1}}return l}
function gi(x){const n=toNum(evT(x));return isE(n)?n:Math.trunc(n)}
function ra(t){const a=t[0],b=t[2];if(t.length===1&&a.t==='r')return{c1:a.c,c2:a.c,r1:a.r,r2:a.r};if(t.length===3&&a.t==='r'&&t[1].v===':')return{c1:Math.min(a.c,b.c),c2:Math.max(a.c,b.c),r1:Math.min(a.r,b.r),r2:Math.max(a.r,b.r)};return null}
function cl(n,a){if(!a.length)return V;let s=0,c=0,mn=1/0,mx=-1/0,k=0,t='';for(const x of a){const d=ra(x);for(const v of d?cO(d):[evT(x)]){const rf=!!d;if(isE(v)){if(n==='COUNT')continue;return v}if(n==='COUNT'){if(rf?v===+v:v!==undefined&&!isE(toNum(v)))k++;continue}if(n==='CONCAT'){t+=toText(v);continue}if(rf&&v!==+v)continue;const z=rf?v:toNum(v);if(isE(z))return z;s+=z;c++;if(z<mn)mn=z;if(z>mx)mx=z}}return{COUNT:k,CONCAT:t,SUM:fin(s),AVERAGE:c?isFinite(s)?s/c:U:D,MIN:c?mn:0,MAX:c?mx:0}[n]}
const Q='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';
function fn(n,a){
 const i=Q.indexOf(n);if(i>=0){const q=Q.slice(i+n.length);if(a.length<+q[0]||a.length>+q[1])return V}
 if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n))return cl(n,a);
 if(n==='IF'){const b=toBool(evT(a[0]));if(isE(b))return b;return b?evT(a[1]):a.length===3?evT(a[2]):false}
 if(n==='VLOOKUP'){const v=evT(a[0]);if(isE(v))return v;if(v===undefined)return A;const d=ra(a[1]);if(!d)return V;const ci=gi(a[2]);if(isE(ci))return ci;const ap=a[3]?toBool(evT(a[3])):true;if(isE(ap))return ap;if(ci<1)return V;if(ci>d.c2-d.c1+1)return R;const p=lk(v,cO({...d,c2:d.c1}),ap?1:0);if(!p)return A;return cv(d.c1+ci-1+':'+(d.r1+p-1))}
 if(n==='INDEX'){const d=ra(a[0]);if(!d)return V;const h=d.r2-d.r1+1,w=d.c2-d.c1+1;let r,q;if(a.length===2){const k=gi(a[1]);if(isE(k))return k;if(h===1&&w>1)q=k,r=1;else r=k,q=1}else{r=gi(a[1]);if(isE(r))return r;q=gi(a[2]);if(isE(q))return q}if(r<1||q<1)return V;if(r>h||q>w)return R;return cv(d.c1+q-1+':'+(d.r1+r-1))}
 if(n==='MATCH'){const v=evT(a[0]);if(isE(v))return v;if(v===undefined)return A;const d=ra(a[1]);if(!d)return V;let ty=1;if(a[2]){const k=gi(a[2]);if(isE(k))return k;ty=k>0?1:k<0?-1:0}if(d.r2-d.r1>0&&d.c2-d.c1>0)return A;const p=lk(v,cO(d),ty);return p?p:A}
 if(n==='LEFT'||n==='RIGHT'){const v=evT(a[0]);if(isE(v))return v;const s=toText(v);const k=a[1]?gi(a[1]):1;if(isE(k))return k;if(k<0)return V;return n==='LEFT'?s.slice(0,k):k?s.slice(-k):''}
 if(n==='LEN'){const v=evT(a[0]);if(isE(v))return v;return toText(v).length}
 if(n==='DATE'){const y=[];for(const x of a){const t=gi(x);if(isE(t))return t;y.push(t)}if(y[0]<1900||y[0]>9999)return U;const t=new Date(0);t.setUTCFullYear(y[0],y[1]-1,y[2]);const s=Math.round((t-T0)/864e5)+(t>=TM?1:0);return s<61||s>2958465?U:s}
 if(/^(YEAR|MONTH|DAY)$/.test(n)){const t=toNum(evT(a[0]));if(isE(t))return t;const s=Math.floor(t);if(s<61||s>2958465)return U;const d=new Date(T0+(s-1)*864e5);return n==='YEAR'?d.getUTCFullYear():n==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
 return N;
}
function bi(o,l,r){
 if(isE(l))return l;if(isE(r))return r;
 if(o==='&')return toText(l)+toText(r);
 if(o[0]==='='||o[0]==='<'||o[0]==='>'){const d=cmp(l,r);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
 const a2=toNum(l);if(isE(a2))return a2;const b2=toNum(r);if(isE(b2))return b2;
 if(o==='+'||o==='-'||o==='*')return fin(o==='+'?a2+b2:o==='-'?a2-b2:a2*b2);
 if(o==='/')return b2===0?D:fin(a2/b2);
 if(a2===0)return b2===0?U:b2<0?D:0;
 const p=Math.pow(a2,b2);return p!==p?U:fin(p);
}
function tk(s){RS=new Set();const T=[],R=/(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|[=<>&+\-*/^%(),:])/g;let m;while(m=R.exec(s)){let k=1;while(m[k]===undefined)k++;const v=m[k];if(k===3){const x=v.replace(/\$/g,''),c=x.charCodeAt(0)-65,r=+x.slice(1);T.push({t:'r',c,r});RS.add(c+':'+r);const q=T[T.length-3];if(q&&q.t==='r'&&T[T.length-2].v===':')for(let rr=Math.min(q.r,r);rr<=Math.max(q.r,r);rr++)for(let cc=Math.min(q.c,c);cc<=Math.max(q.c,c);cc++)RS.add(cc+':'+rr)}else T.push({t:k===1?'n':k===2?'s':k===4?'w':'o',v:k===1?+v:k===2?v.replace(/""/g,'"'):v})}return T}
function evT(T){
 let p=0;const pk=()=>T[p],nx=()=>T[p++];
 const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
 function ex(mn){let l=un();for(;;){const t=pk();const b=t&&BP[t.v];if(b===undefined||b<mn)break;nx();const r=ex(b+1);l=bi(t.v,l,r);if(isE(l))return l}return l}
 function un(){if(pk()&&pk().t==='o'&&(pk().v==='-'||pk().v==='+')){const o=nx().v,v=un();if(isE(v))return v;if(o==='+')return v;const t=toNum(v);if(isE(t))return t;return fin(-t)}return po()}
 function po(){let x=pr();if(isE(x))return x;while(pk()&&pk().v==='%'){nx();const t=toNum(x);if(isE(t))return t;x=fin(t/100)}return x}
 function pr(){const t=nx();if(!t)return N;if(t.t==='n'||t.t==='s')return t.v;if(t.t==='r'){if(pk()&&pk().v===':'){nx();nx();return V}return cv(t.c+':'+t.r)}if(t.t==='w'){const u=t.v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u==='TRUE';if(pk()&&pk().v==='('){nx();const a=[];let s=p,d=0;for(let q;(q=T[p]);p++){if(q.t!=='o')continue;if(q.v==='(')d++;else if(q.v===')'){if(!d)break;d--}else if(q.v===','&&!d){a.push(T.slice(s,p));s=p+1}}if(s<p)a.push(T.slice(s,p));p++;return fn(u,a)}return N}if(t.t==='o'&&t.v==='('){const e=ex(0);nx();return e}return N}
 return ex(0);
}
function cq(k){const s=new Set([k]),t=[...C[k].s];while(t.length){const w=t.pop();if(w===k)return 1;if(!s.has(w)&&C[w]&&C[w].a){s.add(w);t.push(...C[w].s)}}return 0}
function typ(ct){return ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
function solve(text){
 C={};M={};Y={};
 const order=[];
 for(const ln of text.split('\n')){
  if(!ln)continue;const ti=ln.indexOf('\t'),ref=ln.slice(0,ti),ct=ln.slice(ti+1),key=ref.charCodeAt(0)-65+':'+ref.slice(1);
  if(ct[0]==='='){const T=tk(ct.slice(1));C[key]={a:T,s:[...RS]};order.push([ref,key])}else C[key]={v:typ(ct)};
 }
 for(const k in C)if(C[k].a&&cq(k))Y[k]=1;
 const out=[];
 for(const[ref,key]of order){const v=cv(key);out.push(ref+'\t'+(v===undefined?'0':isE(v)?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'))}
 return out.length?out.join('\n')+'\n':'';
}
for(const id of b(I).sort()){const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',solve(c(I+'/'+id+'/workbook.txt','utf8')))}
