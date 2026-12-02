import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
let m;
const[V,A,R,U,D,M,C]='#VALUE!|#N/A|#REF!|#NUM!|#DIV/0!|#NAME?|#CIRC!'.split('|').map(e=>({e}));
const Z=v=>v!=null&&typeof v=='object';
const E=(v,f)=>Z(v)?v:f(v);
const N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const F=x=>isFinite(x)?x:U;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const o=[];let a=0,k;while(s.slice(a).trim()){TR.lastIndex=a;m=TR.exec(s);a=TR.lastIndex;k=1;while(m[k]===undefined)k++;o.push([k,k==1?+m[1]:k==2?m[2].slice(1,-1).replace(/""/g,'"'):k==3?m[3].replace(/\$/g,''):k==4?m[4].toUpperCase():m[5]])}return o}
const P=o=>o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:'<>='.includes(o[0])?1:0;
const parse=s=>{const t=tok(s);let i=0;
const isO=v=>t[i]&&t[i][0]==5&&t[i][1]==v;
const ex=m=>{let a=pc(),q;while(t[i]&&(q=P(t[i][1]))>=m)a=[0,t[i++][1],a,ex(q+1)];return a};
const pc=()=>{let a=isO('-')||isO('+')?[5,t[i++][1],pc()]:pr();while(isO('%')){i++;a=[6,0,a]}return a};
const pr=()=>{const x=t[i++];if(x[0]==5){const e=ex(1);i++;return e}if(x[0]<3)return[1,x[1]];if(x[0]==3){const[a,b]=x[1].split(':'),p=at(a),q=b&&at(b);return b?[3,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:[2,...p]}if(isO('(')){i++;const a=[];for(;!isO(')');i+=isO(',')?1:0)a.push(ex(1));i++;return[7,x[1],a]}return x[1]=='TRUE'||x[1]=='FALSE'?[1,x[1]=='TRUE']:[4,x[1]]};
return ex(1)}
const NTR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const T=v=>N(v)?v:v==null?0:Z(v)?v:B(v)?+v:(m=NTR.exec(v))?+m[1]*(m[2]?.01:1):V;
const X=v=>S(v)?v:v==null?'':Z(v)?v:B(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const Q=v=>B(v)||Z(v)?v:v==null?false:N(v)?v!=0:/^(TRUE|FALSE)$/i.test(v)?v[0]=='T'||v[0]=='t':V;
const K=v=>N(v)?0:S(v)?1:2;
const L=(v,t)=>v==null?(N(t)?0:S(t)?'':false):v;
const J=(a,b)=>{a=L(a,b);b=L(b,a);const r=K(a)-K(b);if(r)return r<0?-1:1;const k=S(a),x=k?a.toLowerCase():+a,y=k?b.toLowerCase():+b;return(x>y)-(x<y)};
const EPMS=-2209161600000,G=new Date(0);
const H=v=>Z(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):v==null?'0':''+v;
const solve=text=>{
const cells=[],fs=[];
for(const ln of text.split('\n')){if(!ln)continue;const[rf,s]=ln.split('\t'),[c,r]=at(rf),x={c,r,rf};
if(s[0]=='='){x.a=parse(s.slice(1));fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r*32+c]=x}
const dp=n=>{const k=n[0];if(k==2)return fs.filter(g=>g.c==n[1]&&g.r==n[2]);if(k==3)return fs.filter(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]);return(k==0?[n[2],n[3]]:k==7?n[2]:k==1||k==4?[]:[n[2]]).flatMap(dp)};
const circ=new Set();
for(const f of fs){const s=new Set(),q=[f.a];while(q.length){const n=q.pop();for(const g of dp(n))g===f?circ.add(f):s.has(g)||(s.add(g),q.push(g.a))}}
const Y=(c,r)=>{const x=cells[r*32+c];if(!x||!x.a)return x?x.v:null;if(circ.has(x))return C;x.v??=ev(x.a);return x.v};
const rect=n=>n[0]==3?[n[1],n[2],n[3],n[4]]:n[0]==2?[n[1],n[2],n[1],n[2]]:null;
const cellsOf=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(Y(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);for(const v of q?cellsOf(q):[T(ev(n))]){if(Z(v))return v;N(v)&&o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||v==null||Z(x)||Z(v)||K(x)!=K(v))continue;const o=J(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>E(T(ev(x)),v=>Math.trunc(v));
const side=(a,l)=>{if(vc(a,1,2))return V;return E(X(ev(a[0])),t=>E(a[1]?wn(a[1]):1,n=>n<0?V:l?t.slice(0,n):t.slice(t.length-n)))};
const part=(a,k)=>{if(vc(a,1,1))return V;return E(T(ev(a[0])),n=>(n=Math.floor(n))<61||n>2958465?U:(G.setTime(EPMS+n*864e5),[G.getUTCFullYear(),G.getUTCMonth()+1,G.getUTCDate()][k]))};
const vc=(a,m,n)=>a.length<m||a.length>n;
const W=(a,f)=>{const x=nums(a);return x.e?x:f(x)};
const FN={SUM:a=>W(a,x=>F(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>W(a,x=>x.length?F(x.reduce((s,y)=>s+y,0)/x.length):D),MIN:a=>W(a,x=>x.length?Math.min(...x):0),MAX:a=>W(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q)n+=cellsOf(q).filter(N).length;else{const v=ev(x);if(v!=null&&!Z(T(v)))n++}}return n},IF:a=>vc(a,2,3)?V:E(Q(ev(a[0])),c=>c?ev(a[1]):a[2]?ev(a[2]):false),VLOOKUP:a=>{if(vc(a,3,4))return V;const v=ev(a[0]);if(Z(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;const c=wn(a[2]);if(Z(c))return c;const p=a[3]?Q(ev(a[3])):1;if(Z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,cellsOf([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:Y(q[0]+c-1,q[1]+k)},INDEX:a=>{if(vc(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let r=wn(a[1]),c=a[2]?wn(a[2]):1;if(Z(r))return r;if(!a[2]&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(Z(c))return c;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return Y(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(vc(a,2,3))return V;const v=ev(a[0]);if(Z(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;let t=a[2]?wn(a[2]):1;if(Z(t))return t;t=(t>0)-(t<0);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=look(v,cellsOf(q),t);return k<0?A:k+1},CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cellsOf(q):[ev(x)]){const t=X(v);if(Z(t))return t;s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>a.length-1?V:E(X(ev(a[0])),t=>t.length),DATE:a=>{if(vc(a,3,3))return V;const p=a.map(wn);if(p.some(Z))return p.find(Z);const[y,m,d]=p;if(y<1900||y>9999)return U;G.setUTCFullYear(y,m-1,1);const s=(G-EPMS)/864e5+d-1;return s<61||s>2958465?U:s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const ev=n=>{const k=n[0],a=n[1],b=n[2],c=n[3];return k==1?a:k==2?Y(a,b):k==3?V:k==4?M:k==5?a=='+'?ev(b):E(T(ev(b)),x=>-x):k==6?E(T(ev(b)),y=>y/100):k==7?FN[a]?.(b)??M:bn(a,ev(b),ev(c))}
const bn=(o,a,b)=>o=='&'?E(X(a),s=>E(X(b),t=>s+t)):'<>='.includes(o[0])?(Z(a)?a:Z(b)?b:((r)=>({'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]))(J(a,b))):E(T(a),x=>E(T(b),y=>o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):o=='/'?y==0?D:F(x/y):x==0?y==0?U:y<0?D:0:x<0&&y%1?U:F(x**y)))
return fs.map(x=>x.rf+'\t'+H(Y(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',solve(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}