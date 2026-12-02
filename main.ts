import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),Er=i=>({e:i}),isE=v=>v&&typeof v=='object',TH=v=>{throw v;};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?TH(v):v===!!v?+v:(m=>m?m[2]?+m[1]/100:+m[1]:TH(Er(1)))(NT.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?TH(v):v===!!v?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>v===!!v?v:isE(v)?TH(v):v===null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?1:v=='FALSE'?0:TH(Er(1));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?[0,'',false][rk(w)]:v;
function ord(a,b){a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return x-y?x<y?-1:1:(a>b)-(a<b);}
const EP0=Date.UTC(1899,11,30);
const ser=(y,m,d)=>(Date.UTC(y,m-1,d)-EP0)/864e5;
const ymd=s=>{const t=new Date(EP0+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
const TR=/\s*(\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?[0-9]+(?::\$?[A-Z]\$?[0-9]+)?(?!\w|[.(])|[A-Za-z_][A-Za-z0-9_.]*|[<>=]+|[-+*/^&%(),])/g;
const RF=/^\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?$/;
let NL;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const fin=x=>isFinite(x)?x:Er(5);
const W=n=>Math.trunc(toN(n()));
const C=c=>c.charCodeAt(0)-64;
const AC='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11';
function wb(text){
function par(s){
const T=[...s.matchAll(TR)].map(m=>m[1]);let i=0;
const tk=c=>{const t=T[i]??null;if(c)i++;return t;};
const e=q=>{let a;const t=tk();
if(t=='-'||t=='+'){tk(1);const u=e(6);a=()=>t=='+'?u():-toN(u())||0;}
else if(t=='('){tk(1);a=e(1);tk(1);}
else if(t&&t[0]=='"'){tk(1);a=()=>t.slice(1,-1).replaceAll('""','"');}
else if(t&&+t==+t){tk(1);a=()=>+t;}
else if(t){tk(1);a=atom(t);}
else throw 0;
while(tk()=='%'){tk(1);const b=a;a=()=>toN(b())/100;}
for(;;){const o=tk();if(!o||!(P[o]>=q))break;tk(1);const u=a,v=e(P[o]+1);a=()=>bn(o,u(),v());}
return a;};
const atom=x=>{
if(tk()=='('){tk(1);const a=[];while(tk()!==')'){a.push(e(1));if(tk()==',')tk(1);}tk(1);return()=>{const g=FN[x];if(!g)return Er(3);const i=AC.indexOf(x);if(i>=0){const l=+AC[i+x.length];if(a.length<l||a.length>+AC[i+x.length+1])return Er(1);}return g(a);};}
if(x=='TRUE'||x=='FALSE')return()=>x=='TRUE';
const m=RF.exec(x);if(!m)return()=>Er(3);
const a=[C(m[1]),+m[2]],b=m[3]?[C(m[3]),+m[4]]:a,n=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
const f=!m[3]?()=>cv(a[0],a[1]):()=>Er(1);f.q=n;NL.push(n);return f;};
return e(1);}
const at=[];
for(const ln of text.split('\n')){if(!ln)continue;const[cr,x]=ln.split('\t'),cl={f:cr,c:C(cr),r:+cr.slice(1)};NL=[];cl.ast=x[0]=='='?par(x.slice(1)):null;cl.nl=NL;cl.v=cl.ast?undefined:x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;at[cl.r*32+cl.c]=cl;}
const F=at.filter(c=>c.ast);
// Cycle -> #CIRC!
const cyc=f=>{const s=new Set([f]);let r=false;const go=v=>{for(const q of v.nl)for(let y=q[1];y<=q[3];y++)for(let c=q[0];c<=q[2];c++){const g=at[y*32+c];if(g===f)r=true;else if(g&&!s.has(g))s.add(g),go(g);}};go(f);return r;};
for(const f of F)if(cyc(f))f.v=Er(6);
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(x.v!==undefined)return x.v;try{x.v=x.ast();x.v=x.v===null?0:x.v===undefined?Er(1):x.v;}catch(e){x.v=e;}return x.v;};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!==typeof v)continue;const cmp=ord(x,v);if(!t){if(!cmp)return k;}else if(t==1?cmp<=0:cmp>=0)f=k;else break;}return f;};
const ag=(a,k)=>{const x=[];for(const n of a){const q=n.q;if(q){for(const v of cs(q)){if(isE(v))throw v;if(v===+v)x.push(v);}}else x.push(toN(n()));}let s=0;for(const v of x)s+=v;return k==1?x.length?Math.min(...x):0:k==2?x.length?Math.max(...x):0:k==3?x.length?fin(s/x.length):Er(0):fin(s);};
function bn(op,a,b){if(op=='&')return toT(a)+toT(b);if(P[op]==1){if(isE(a))throw a;if(isE(b))throw b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=toN(a),y=toN(b);return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y==0?Er(0):fin(x/y):x==0?y==0?Er(5):y<0?Er(0):0:fin(x**y);}
function side(a,l){const t=toT(a[0]());const n=a[1]?W(a[1]):1;if(n<0)throw Er(1);return l?t.slice(0,n):t.slice(t.length-n);}
function part(a,k){const n=W(a[0]);if(n<61||n>2958465)throw Er(5);return ymd(n)[k];}
const VQ=a=>{const v=a[0]();if(isE(v))throw v;if(v===null)throw Er(4);const q=a[1].q;if(!q)throw Er(1);return[v,q];};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,3),MIN:a=>ag(a,1),MAX:a=>ag(a,2),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q)for(const v of cs(q))n+=v===+v;else try{const v=x();n+=v===+v||v===!!v||typeof v=='string'&&(toN(v),1);}catch(e){}}return n;},
IF:a=>toB(a[0]())?a[1]():a[2]?a[2]():false,
VLOOKUP:a=>{const[v,q]=VQ(a);const col=W(a[2]),ap=a[3]?toB(a[3]()):true;if(col<1||col>q[2]-q[0]+1)throw Er(col<1?1:2);const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw Er(4);return cv(q[0]+col-1,q[1]+k);},
INDEX:a=>{const q=a[0].q;if(!q)throw Er(1);let row=W(a[1]),col=1;if(a[2])col=W(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw Er(row<1||col<1?1:2);return cv(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const[v,q]=VQ(a);let t=1;if(a[2])t=Math.sign(W(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])throw Er(4);const k=lk(v,cs(q),t);return k<0?Er(4):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?cs(q):[x()])s+=toT(v);}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>toT(a[0]()).length,
DATE:a=>{const p=a.map(W),s=ser(p[0],p[1],p[2]);return p[0]<1900||p[0]>9999||s!==s||s<61||s>2958465?Er(5):s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const fv=v=>isE(v)?E[v.e]:v===!!v?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
let s='';
for(const cl of F)s+=cl.f+'\t'+fv(cv(cl.c,cl.r))+'\n';
return s;
}
for(const id of f.readdirSync(I)){const p='/'+id;f.mkdirSync(O+p,{recursive:true});f.writeFileSync(O+p+'/values.txt',wb(f.readFileSync(I+p+'/workbook.txt')+''));}
