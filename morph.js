// محرك المورف: يحوّل أي مشهد (JSON) إلى أنيميشن تتشكل فيه الأشكال والحروف نقطة بنقطة
{
const N=96,VW=1000,VH=562,FONT='Alexandria, "Readex Pro", "Segoe UI", Tahoma, sans-serif';
const NSV='http://www.w3.org/2000/svg';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const io=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,back=t=>{const c=1.4;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const num=(v,d)=>{v=parseFloat(v);return Number.isFinite(v)?v:d};
// ألوان
const cc=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
const rgbC=new Map();
function rgb(c){if(rgbC.has(c))return rgbC.get(c);cc.canvas.width=cc.canvas.height=1;cc.fillStyle='#8a93a5';cc.fillStyle=c;cc.fillRect(0,0,1,1);const d=cc.getImageData(0,0,1,1).data,r=[d[0],d[1],d[2]];rgbC.set(c,r);return r}
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const lt=c=>mix(c,[255,255,255],.38),dk=c=>mix(c,[20,10,40],.32);
function partCol(col,o){if(col[0]!=='$')return rgb(col);if(col==='$2')return rgb(o.color2);const b=rgb(o.color);return col==='$l'?lt(b):col==='$d'?dk(b):b}
// أخذ عينات من مسار SVG
const svg=document.createElementNS(NSV,'svg'),pth=document.createElementNS(NSV,'path');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';svg.setAttribute('aria-hidden','true');svg.append(pth);
const pathC=new Map();
function sample(d){let r=pathC.get(d);if(r)return r;if(!svg.isConnected)document.body.append(svg);r=[];
 for(const s of d.split(/(?=M)/)){if(!s.trim())continue;try{pth.setAttribute('d',s);const L=pth.getTotalLength();if(!(L>.5))continue;const a=new Float32Array(N*2);for(let i=0;i<N;i++){const p=pth.getPointAtLength(L*i/N);a[2*i]=p.x-50;a[2*i+1]=p.y-50}r.push(a)}catch{}}
 pathC.set(d,r);return r}
// تتبع حدود الحروف حتى تتحول الكتابة نفسها
const tcv=document.createElement('canvas'),tx=tcv.getContext('2d',{willReadFrequently:true});
const SEG={1:'LB',2:'BR',3:'LR',4:'RT',5:'LBRT',6:'BT',7:'LT',8:'TL',9:'TB',10:'TLBR',11:'TR',12:'RL',13:'RB',14:'BL'};
function resamp(p){const n=p.length/2;let L=0;const l=[0];for(let i=0;i<n;i++){const j=(i+1)%n;L+=Math.hypot(p[2*j]-p[2*i],p[2*j+1]-p[2*i+1]);l.push(L)}const a=new Float32Array(N*2);let k=0;for(let i=0;i<N;i++){const t=L*i/N;while(l[k+1]<t)k++;const u=(t-l[k])/((l[k+1]-l[k])||1),j=(k+1)%n;a[2*i]=lerp(p[2*k],p[2*j],u);a[2*i+1]=lerp(p[2*k+1],p[2*j+1],u)}return a}
const sup={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹','-':'⁻','+':'⁺',n:'ⁿ',x:'ˣ'},sub={0:'₀',1:'₁',2:'₂',3:'₃',4:'₄',5:'₅',6:'₆',7:'₇',8:'₈',9:'₉','+':'₊','-':'₋',n:'ₙ'};
const pretty=s=>String(s).replace(/\^\{?([-+]?[0-9nx]+)\}?/g,(m,a)=>[...a].map(c=>sup[c]||c).join('')).replace(/_\{?([-+]?[0-9n]+)\}?/g,(m,a)=>[...a].map(c=>sub[c]||c).join('')).replace(/\*/g,'×').replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/!=/g,'≠');
function textDraw(g,t,cx,cy){g.font=`700 100px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.direction=/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';
 const m=/^frac:(.+?)\/(.+)$/.exec(t);if(!m){g.fillText(t,cx,cy+4);return}
 g.font=`700 72px ${FONT}`;const w=Math.max(g.measureText(m[1]).width,g.measureText(m[2]).width)+20;g.fillText(m[1],cx,cy-46);g.fillText(m[2],cx,cy+54);g.fillRect(cx-w/2,cy-3,w,7)}
function textW(t){tx.font=`700 100px ${FONT}`;const m=/^frac:(.+?)\/(.+)$/.exec(t);if(m){tx.font=`700 72px ${FONT}`;return Math.max(tx.measureText(m[1]).width,tx.measureText(m[2]).width)+24}return tx.measureText(t).width}
const txtC=new Map();
function trace(t){let r=txtC.get(t);if(r)return r;const w=Math.min(3000,Math.ceil(textW(t))+40),h=/^frac:/.test(t)?220:170,st=2;tcv.width=w;tcv.height=h;tx.fillStyle='#000';textDraw(tx,t,w/2,h/2);
 const D=tx.getImageData(0,0,w,h).data,gw=Math.floor(w/st),gh=Math.floor(h/st),A=(i,j)=>D[4*(j*st*w+i*st)+3],pt=new Map(),nx=new Map();
 for(let j=0;j<gh-1;j++)for(let i=0;i<gw-1;i++){const a=A(i,j),b=A(i+1,j),c=A(i+1,j+1),d=A(i,j+1),k=(a>127)*8+(b>127)*4+(c>127)*2+(d>127)*1,s=SEG[k];if(!s)continue;
  const E=q=>{let key,x,y,f=(p,q)=>clamp((127.5-p)/((q-p)||1),0,1);if(q==='T'){key='h'+i+','+j;x=i+f(a,b);y=j}else if(q==='B'){key='h'+i+','+(j+1);x=i+f(d,c);y=j+1}else if(q==='L'){key='v'+i+','+j;x=i;y=j+f(a,d)}else{key='v'+(i+1)+','+j;x=i+1;y=j+f(b,c)}pt.set(key,[x*st-w/2,y*st-h/2]);return key};
  for(let q=0;q<s.length;q+=2)nx.set(E(s[q]),E(s[q+1]))}
 r=[];while(nx.size){const s0=nx.keys().next().value;let k=s0;const p=[];while(nx.has(k)){p.push(...pt.get(k));const n=nx.get(k);nx.delete(k);k=n}if(p.length>10)r.push(resamp(p))}
 const cx=a=>{let s=0;for(let i=0;i<N;i++)s+=a[2*i];return s};r.sort((a,b)=>cx(a)-cx(b));if(txtC.size>400)txtC.clear();txtC.set(t,r);return r}
const area=a=>{let s=0;for(let i=0;i<N;i++){const j=(i+1)%N;s+=a[2*i]*a[2*j+1]-a[2*j]*a[2*i+1]}return s};
function align(a,b){let q=a;if(area(a)*area(b)<0){q=new Float32Array(N*2);for(let i=0;i<N;i++){q[2*i]=a[2*(N-1-i)];q[2*i+1]=a[2*(N-1-i)+1]}}
 let ax=0,ay=0,bx=0,by=0;for(let i=0;i<N;i++){ax+=q[2*i];ay+=q[2*i+1];bx+=b[2*i];by+=b[2*i+1]}ax/=N;ay/=N;bx/=N;by/=N;let best=1e18,o=0;for(let k=0;k<N;k+=2){let s=0;for(let i=0;i<N;i+=3){const j=(i+k)%N,dx=q[2*j]-ax-b[2*i]+bx,dy=q[2*j+1]-ay-b[2*i+1]+by;s+=dx*dx+dy*dy}if(s<best){best=s;o=k}}
 const r=new Float32Array(N*2);for(let i=0;i<N;i++){const j=(i+o)%N;r[2*i]=q[2*j];r[2*i+1]=q[2*j+1]}return r}
const centroid=a=>{let x=0,y=0;for(let i=0;i<N;i++){x+=a[2*i];y+=a[2*i+1]}const r=new Float32Array(N*2);for(let i=0;i<N;i++){r[2*i]=x/N;r[2*i+1]=y/N}return r};
const p2=new Map();const P2=d=>{let p=p2.get(d);if(!p){p=new Path2D();p.addPath(new Path2D(d),new DOMMatrix([1,0,0,1,-50,-50]));p2.set(d,p)}return p};
// صور حقيقية داخل المشهد: إطار مدوّر، والصورة داخله
const IM=new Map;const imgLoad=u=>{if(!u)return Promise.resolve(false);let r=IM.get(u);if(!r){r={};r.p=new Promise(ok=>{const i=new Image;if(/^https?:/.test(u))i.crossOrigin='anonymous';i.referrerPolicy='no-referrer';const t=setTimeout(()=>ok(false),12000);i.onload=()=>{clearTimeout(t);r.im=i;ok(true)};i.onerror=()=>{clearTimeout(t);IM.delete(u);ok(false)};i.src=u});IM.set(u,r);if(IM.size>90)IM.delete(IM.keys().next().value)}return r.p};
const rrect=(w,h,q)=>`M${50-w+q} ${50-h}L${50+w-q} ${50-h}A${q} ${q} 0 0 1 ${50+w} ${50-h+q}L${50+w} ${50+h-q}A${q} ${q} 0 0 1 ${50+w-q} ${50+h}L${50-w+q} ${50+h}A${q} ${q} 0 0 1 ${50-w} ${50+h-q}L${50-w} ${50-h+q}A${q} ${q} 0 0 1 ${50-w+q} ${50-h}Z`;
// هندسة الكائن
function geo(o){if(o.g)return o.g;if(o.text!=null){const cs=trace(o.text);return o.g={key:'t:'+o.text,text:o.text,hw:textW(o.text)/2,hh:/^frac:/.test(o.text)?95:52,parts:[{cs,col:'$'}]}}
 const pic=o.img&&IM.get(o.img)?.im;if(pic){const r=clamp(pic.width/pic.height,.72,1.75),w=r>=1?50:50*r,h=r>=1?50/r:50,d=rrect(w-2.2,h-2.2,8);o={...o,parts:[[rrect(w,h,10),'#ffffff'],[d,'#e9e6f2']]};const G=geo({...o,img:null,g:null});return arguments[0].g={...G,key:'i:'+arguments[0].img,pic,pw:w-2.2,ph:h-2.2,clip:d}}
 const ps=(o.parts||SHAPES[o.shape]||SHAPES.dot).map(p=>({d:p[0],col:p[1],o:p[2]||{},get cs(){return sample(this.d)}})).filter(p=>p.cs.length);
 let x0=50,x1=-50,y0=50,y1=-50;for(const p of ps)for(const c of p.cs)for(let i=0;i<N;i++){x0=Math.min(x0,c[2*i]);x1=Math.max(x1,c[2*i]);y0=Math.min(y0,c[2*i+1]);y1=Math.max(y1,c[2*i+1])}
 return o.g={key:o.parts?'p:'+JSON.stringify(o.parts):'s:'+o.shape,parts:ps,hw:Math.max(-x0,x1),hh:Math.max(-y0,y1),y1}}
function pairUp(A,B){const m=Math.max(A.length,B.length),r=[];for(let k=0;k<m;k++){const a=A[Math.floor(k*A.length/m)],b=B[Math.floor(k*B.length/m)],n=Math.max(a.cs.length,b.cs.length),cs=[];for(let i=0;i<n;i++){let p=a.cs[i],q=b.cs[i];if(!p)p=centroid(q);else if(!q)q=centroid(p);else p=align(p,q);cs.push([p,q])}r.push({a,b,cs})}return r}
// محلل دوال آمن بدون eval
function compile(src){let s=String(src).toLowerCase().replace(/\s+/g,'').replace(/^y=|^f\(x\)=/,'').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt'),i=0;
 const F={sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp};
 const ex=()=>{let a=te();while(s[i]==='+'||s[i]==='-'){const o=s[i++],l=a,r=te();a=o==='+'?x=>l(x)+r(x):x=>l(x)-r(x)}return a};
 const te=()=>{let a=un();for(;;){if(s[i]==='*'||s[i]==='/'){const o=s[i++],l=a,r=un();a=o==='*'?x=>l(x)*r(x):x=>l(x)/r(x)}else if(i<s.length&&/[a-z(0-9.]/.test(s[i])){const l=a,r=pw();a=x=>l(x)*r(x)}else return a}};
 const un=()=>{if(s[i]==='-'){i++;const a=un();return x=>-a(x)}if(s[i]==='+')i++;return pw()};
 const pw=()=>{const a=at();if(s[i]==='^'){i++;const b=un();return x=>a(x)**b(x)}return a};
 const at=()=>{if(s[i]==='('){i++;const a=ex();if(s[i++]!==')')throw Error('paren');return a}let m=/^\d*\.?\d+/.exec(s.slice(i));if(m){i+=m[0].length;const v=+m[0];return()=>v}
  m=/^(sqrt|sin|cos|tan|abs|exp|log|ln)/.exec(s.slice(i));if(m){i+=m[0].length;const f=F[m[0]],a=at();return x=>f(a(x))}if(s.startsWith('pi',i)){i+=2;return()=>Math.PI}if(s[i]==='e'){i++;return()=>Math.E}if(/[a-z]/.test(s[i]||'')){i++;return x=>x}throw Error('expr')};
 const f=ex();if(i<s.length)throw Error('trail');return f}
const BG={paper:['#fffdf6','#f3ead6',null],sky:['#7ecbf2','#e9f8ff','#8fce6b',430],street:['#8fd0f0','#fbeed2','#7d8290',440],space:['#080a24','#2a1b57',null],night:['#111a44','#33447c','#1f3a35',450],body:['#5a1424','#a3324a',null],cell:['#0f4a5e','#1f8a96',null],lab:['#e4eff5','#c3d8e4','#93abba',450],room:['#f6e3c5','#eccfa4','#a9714a',440],water:['#2aa3cf','#07456f',null],desert:['#fbd9a0','#fff0cf','#e0a45c',420],board:['#1d4a3d','#163a31',null],dark:['#1b1540','#2f2468',null],light:['#f4f6ff','#dfe5fb',null],heat:['#48121b','#b9472c',null],field:['#a6e0f5','#f2fbe2','#6fb34c',400]};
const FX=['float','pulse','spin','shake','walk','beat','orbit','swing','bounce','glow'];
// تنظيف المشهد القادم من الذكاء الاصطناعي أو القوالب
function normalize(raw){if(!raw||!Array.isArray(raw.steps))throw Error('no steps');const out={title:String(raw.title||'مورف').slice(0,120),answer:raw.answer?String(raw.answer).slice(0,400):'',rtl:raw.rtl!==false,check:raw.check||null,steps:[]};
 for(const st of raw.steps.slice(0,16)){const S={say:String(st.say||'').slice(0,420),bg:BG[st.bg]?st.bg:(out.steps.at(-1)?.bg||BG[raw.bg]&&raw.bg||'dark'),objs:[],links:[],hold:num(st.hold,0)};const seen=new Set();
  const push=o=>{let id=String(o.id??('o'+S.objs.length));while(seen.has(id))id+='_';seen.add(id);
   const q={id,x:clamp(num(o.x,500),-200,1200),y:clamp(num(o.y,260),-200,760),s:clamp(num(o.s??o.size,o.text!=null?56:130),8,900),rot:num(o.rot,0),op:clamp(num(o.op??o.opacity,1),0,1),flip:!!o.flip,color:String(o.color||(o.text!=null?'#ffffff':'#f3b93c')),color2:String(o.color2||'#7a5bd0'),fx:FX.includes(o.fx)?o.fx:'',label:o.label?pretty(o.label).slice(0,48):'',info:o.info?String(o.info).slice(0,240):'',from:(Array.isArray(o.from)?o.from:o.from!=null?[o.from]:[]).map(String)};
   if(o.plot!=null){try{const fs=(Array.isArray(o.plot)?o.plot:[o.plot]).slice(0,3).map(f=>typeof f==='string'?f:String(f?.f||'x'));const f=fs.map(compile);q.kind='plot';q.fs=f;q.w=clamp(num(o.w,560),150,940);q.h=clamp(num(o.h,340),100,480);const xr=o.xr||[-5,5];q.xr=[num(xr[0],-5),num(xr[1],5)];if(!(q.xr[1]>q.xr[0]))q.xr=[-5,5];let yr=o.yr;if(!yr){let a=1e9,b=-1e9;for(const g of f)for(let i=0;i<=60;i++){const y=g(lerp(q.xr[0],q.xr[1],i/60));if(Number.isFinite(y)){a=Math.min(a,y);b=Math.max(b,y)}}a=Math.max(a,-60);b=Math.min(b,60);yr=[Math.min(a,0)-(b-a)*.08,Math.max(b,0)+(b-a)*.08]}q.yr=[num(yr[0],-5),num(yr[1],5)];if(!(q.yr[1]>q.yr[0]))q.yr=[-5,5];q.marks=(o.marks||[]).slice(0,8).map(m=>({x:num(m.x,0),y:num(m.y,0),l:pretty(m.label||'')}));q.area=Array.isArray(o.area)?o.area.map(v=>num(v,0)):null;q.tan=o.tangent!=null?num(o.tangent,0):null;q.xl=pretty(o.xl||'x').slice(0,24);q.yl=pretty(o.yl||'y').slice(0,24)}catch{return}}
   else if(Array.isArray(o.bars)){q.kind='bars';q.w=clamp(num(o.w,560),150,940);q.h=clamp(num(o.h,320),100,460);q.bars=o.bars.slice(0,10).map(b=>({l:String(b.l??b.label??'').slice(0,18),v:num(b.v??b.value,0),c:b.color?String(b.color):null}))}
   else if(o.text!=null){q.text=pretty(o.text).slice(0,70);const w=textW(q.text)*q.s/100;if(w>920)q.s*=920/w}
   else if(Array.isArray(o.parts)&&o.parts.length){const ps=o.parts.slice(0,24).map(p=>Array.isArray(p)?p:[p.d,p.c||p.color||p.fill||'$']).filter(p=>typeof p[0]==='string'&&/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,\s+-]+$/.test(p[0])&&p[0].length<2500).map(p=>[p[0].replace(/^\s*m/,'M'),String(p[1])]);if(ps.length)q.parts=ps;else q.shape='dot'}
   else q.shape=shapeOf(o.shape)||'dot';if(o.img)q.img=String(o.img);
   if(!q.kind&&q.shape==null&&!q.parts&&q.text==null)return;S.objs.push(q)};
  for(const o of (st.objs||st.objects||[]).slice(0,60)){if(!o||typeof o!=='object')continue;
   if(Array.isArray(o.eq)){let s=clamp(num(o.s??o.size,74),16,150);const tk=o.eq.map((t,i)=>{const a=Array.isArray(t)?{t:t[0],id:t[1],color:t[2],from:t[3]}:typeof t==='object'?{...t,t:t.t??t.text}:{t};return{t:pretty(a.t??''),id:a.id??`${o.id||'eq'}${i}`,color:a.color||o.color||'#ffffff',from:a.from,fx:a.fx}}).filter(t=>t.t);const gap=26;let W=tk.reduce((a,t)=>a+(t.w=textW(t.t))+gap,-gap);const mw=num(o.w,900);if(W*s/100>mw)s=mw*100/W;let x=num(o.x,500)-W*s/200;for(const t of tk){push({id:t.id,text:t.t,x:x+t.w*s/200,y:num(o.y,250),s,color:t.color,from:t.from,fx:t.fx});x+=(t.w+gap)*s/100}continue}
   push(o)}
  for(const l of (st.links||[]).slice(0,30)){const a=String(l.a??l.from),b=String(l.b??l.to);if(seen.has(a)&&seen.has(b)&&a!==b)S.links.push({a,b,k:['arrow','line','dash','bond','flow'].includes(l.kind)?l.kind:'arrow',c:String(l.color||'#ffffff'),l:l.label?pretty(l.label).slice(0,30):''})}
  if(S.objs.length||S.say)out.steps.push(S)}
 if(!out.steps.length)throw Error('empty');return out}

const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
class Morph{
 constructor(cv,hooks={}){this.cv=cv;this.c=cv.getContext('2d');this.h=hooks;this.t=0;this.speed=1;this.playing=false;this.T0=performance.now();this.last=0;this.raf=0;
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(cv.parentElement);this.loop=this.loop.bind(this);this.raf=requestAnimationFrame(this.loop)}
 destroy(){cancelAnimationFrame(this.raf);this.ro.disconnect();this.dead=true}
 fit(){const b=this.cv.parentElement.getBoundingClientRect();if(b.width<4||b.height<4)return;const d=Math.min(2.5,devicePixelRatio||1),w=Math.round(b.width*d),h=Math.round(b.height*d);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}this.draw()}
 load(scene){this.sc=scene;let t=0;this.tm=scene.steps.map((s,i)=>{const tr=i?1.7:1.2,ho=s.hold||clamp(1.8+s.say.length*.058,2.6,9),r={t0:t,tr,end:t+tr+ho};t=r.end;return r});this.dur=t;this.act=[];this.t=0;this.k=-1;this.fit();return this}
 play(){if(!this.sc)return;if(this.t>=this.dur-.02)this.t=0;this.playing=true;this.last=0;this.h.state?.(true)}
 pause(){this.playing=false;this.h.state?.(false)}
 toggle(){this.playing?this.pause():this.play()}
 seek(t){this.t=clamp(t,0,this.dur||0);this.draw()}
 go(k){if(!this.sc)return;k=clamp(k,0,this.sc.steps.length-1);this.seek(this.tm[k].t0+(this.playing?0:this.tm[k].tr))}
 step(){let k=0;while(k<this.tm.length-1&&this.t>=this.tm[k].end)k++;return k}
 loop(now){if(this.dead)return;this.raf=requestAnimationFrame(this.loop);if(!this.sc||!this.cv.getClientRects().length||document.hidden){this.last=0;return}
  if(this.playing){if(this.last)this.t+=Math.min(.1,(now-this.last)/1000)*this.speed;this.last=now;if(this.t>=this.dur){this.t=this.dur;this.pause();this.h.end?.()}}else if(now-(this.ld||0)<33)return;this.ld=now;this.draw()}
 actors(k){if(this.act[k])return this.act[k];const A=k?this.sc.steps[k-1].objs:[],B=this.sc.steps[k].objs,pm=new Map(A.map(o=>[o.id,o])),used=new Set(),L=[];
  B.forEach((o,i)=>{let src=pm.has(o.id)?[pm.get(o.id)]:[];const fr=o.from.filter(f=>pm.has(f)&&f!==o.id).map(f=>pm.get(f));if(!src.length||fr.length){for(const f of fr)if(!B.some(b=>b.id===f.id)||!src.length)src.push(f)}src=[...new Set(src)];src.forEach(s=>used.add(s.id));if(src.length)src.forEach((s,j)=>L.push({a:s,b:o,i,main:j===0,many:src.length}));else L.push({a:null,b:o,i,main:true})});
  A.forEach(o=>{if(!used.has(o.id)&&!B.some(b=>b.id===o.id))L.unshift({a:o,b:null,i:0,main:true})});
  for(const x of L)if(x.a&&x.b&&!x.a.kind&&!x.b.kind){const g=geo(x.a),q=geo(x.b);x.same=g.key===q.key;if(!x.same)x.pr=pairUp(g.parts,q.parts)}
  return this.act[k]=L}
 draw(){const{c,cv,sc}=this;if(!sc||!cv.width)return;const k=this.step(),m=this.tm[k],lt_=this.t-m.t0,p=clamp(lt_/m.tr,0,1),time=(performance.now()-this.T0)/1000;
  if(k!==this.k){this.k=k;this.h.step?.(k,sc.steps[k])}this.h.time?.(this.t,this.dur);
  const S=sc.steps[k],P=k?sc.steps[k-1]:S,s=Math.min(cv.width/VW,cv.height/VH),ox=(cv.width-VW*s)/2,oy=(cv.height-VH*s)/2;
  c.setTransform(1,0,0,1,0,0);this.bg(BG[P.bg],BG[S.bg],io(p),S.bg,s,ox,oy,time);c.setTransform(s,0,0,s,ox,oy);c.lineJoin='round';c.lineCap='round';
  this.air=!S.links.some(l=>l.k==='bond');const L=this.actors(k),pos=new Map();this.pos=pos;const run=[];
  for(const x of L){const q=x.b?clamp((p*1.25)-Math.min(.25,x.i*.018),0,1):clamp(p*1.6,0,1),e=io(q),a=x.a,b=x.b;let st;
   if(a&&b){const lift=x.many>1||a.id!==b.id?Math.sin(Math.PI*e)*-Math.min(60,Math.hypot(b.x-a.x,b.y-a.y)*.18):0;st={x:lerp(a.x,b.x,e),y:lerp(a.y,b.y,e)+lift,s:lerp(a.s,b.s,e),rot:lerp(a.rot,b.rot,e),op:lerp(a.op,b.op,e),flip:lerp(a.flip?-1:1,b.flip?-1:1,e),mv:q<1&&q>0?Math.abs(b.x-a.x):0}}
   else if(b)st={x:b.x,y:b.y,s:b.s*Math.max(.001,q<1?back(q):1),rot:b.rot,op:b.op*clamp(q*2.5,0,1),flip:b.flip?-1:1,mv:0};
   else st={x:a.x,y:a.y,s:a.s*(1-e*.7),rot:a.rot,op:a.op*(1-e),flip:a.flip?-1:1,mv:0};
   st.e=e;const o=b||a;if(x.main)pos.set(o.id,{...st,o});run.push([x,st,o])}
  this.links(P.links,S.links,k?io(p):io(p),pos,time,k);
  for(const[x,st,o]of run)if(st.op>.004)this.obj(x,st,o,time);
  for(const[x,st,o]of run)if(x.main&&st.op>.02&&!o.kind)this.label(x,st)}
 bg(A,B,e,name,s,ox,oy,time){const c=this.c,w=this.cv.width,h=this.cv.height,g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,css(mix(rgb(A[0]),rgb(B[0]),e)));g.addColorStop(1,css(mix(rgb(A[1]),rgb(B[1]),e)));c.fillStyle=g;c.fillRect(0,0,w,h);
  const ga=A[2]?1:0,gb=B[2]?1:0,gy=lerp(ga?A[3]:620,gb?B[3]:620,e);if(ga||gb){const col=mix(rgb(A[2]||B[2]),rgb(B[2]||A[2]),e),y=oy+gy*s;c.fillStyle=css(col);c.fillRect(0,y,w,h-y);c.fillStyle='rgba(0,0,0,.10)';c.fillRect(0,y,w,5*s)}
  if(name==='space'||name==='night'||name==='dark'){c.fillStyle='#fff';for(let i=0;i<46;i++){const x=(i*137.5%100)/100*w,y=(i*71.3%62)/100*h;c.globalAlpha=e*(.18+.5*Math.abs(Math.sin(time*.8+i)));const r=(i%5?1.1:2)*s;c.fillRect(x,y,r,r)}c.globalAlpha=1}
  const gl=(x,y,r,col,a)=>{const q=c.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w);q.addColorStop(0,col+a+')');q.addColorStop(1,col+'0)');c.fillStyle=q;c.fillRect(0,0,w,h)};
  if(name==='dark'||name==='space'||name==='night'){const t=time*.12;gl(.22+.05*Math.sin(t),.3,.42,'rgba(120,86,255,',.20*e);gl(.8+.04*Math.cos(t*1.3),.7,.4,'rgba(255,96,160,',.12*e);gl(.55,.05,.35,'rgba(70,190,255,',.10*e)}
  if(name==='body'){gl(.2,.25,.4,'rgba(255,140,140,',.22*e);gl(.85,.8,.45,'rgba(60,0,20,',.35*e)}
  if(name==='cell'){gl(.25,.25,.4,'rgba(160,255,240,',.20*e);gl(.8,.75,.4,'rgba(0,40,70,',.35*e)}
  if(name==='sky'||name==='street'||name==='field'){c.fillStyle='#fff';for(let i=0;i<4;i++){const x=((i*.31+time*.004)%1.2-.1)*w,y=(.08+i%3*.07)*h,r=(26+i%3*9)*s;c.globalAlpha=.5*e;c.beginPath();c.ellipse(x,y,r*1.7,r*.6,0,0,7);c.ellipse(x-r*.5,y-r*.35,r*.75,r*.55,0,0,7);c.ellipse(x+r*.5,y-r*.25,r*.65,r*.45,0,0,7);c.fill()}c.globalAlpha=1}
  if(name==='water'){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=(.15+i*.24+.02*Math.sin(time*.3+i))*w,q=c.createLinearGradient(0,0,0,h*.8);q.addColorStop(0,`rgba(255,255,255,${.12*e})`);q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.beginPath();c.moveTo(x,0);c.lineTo(x+w*.06,0);c.lineTo(x+w*.14,h*.8);c.lineTo(x-w*.05,h*.8);c.fill()}c.restore()}
  if(name==='water'||name==='body'||name==='cell'){c.fillStyle='#fff';for(let i=0;i<16;i++){c.globalAlpha=.07*e;c.beginPath();c.arc((i*61.8%100)/100*w+Math.sin(time*.4+i)*12*s,h-((time*14+i*47)%118)/100*h,(5+i%4*5)*s,0,7);c.fill()}c.globalAlpha=1}
  if(name==='board'||name==='paper'){c.strokeStyle=name==='board'?'rgba(255,255,255,.05)':'rgba(80,110,170,.12)';c.lineWidth=s;c.beginPath();for(let x=ox%(50*s);x<w;x+=50*s){c.moveTo(x,0);c.lineTo(x,h)}for(let y=oy%(50*s);y<h;y+=50*s){c.moveTo(0,y);c.lineTo(w,y)}c.stroke()}}
 obj(x,st,o,time){const c=this.c;if(o.kind)return this.chart(x,st,o);const ph=(o.x+o.y)*.013;let X=st.x,Y=st.y,R=st.rot*Math.PI/180,sx=1,sy=1,walk=0;const f=o.fx,person=!o.text&&/^(person|man|saudi|woman|student|doctor)$/.test(o.shape||'');
  if(f==='float')Y+=Math.sin(time*1.7+ph)*6;else if(!f&&o.text==null&&!person&&!CALM&&st.s>70&&st.s<330&&this.air){Y+=Math.sin(time*1.1+ph)*2;R+=Math.sin(time*.8+ph)*.012}else if(f==='bounce')Y-=Math.abs(Math.sin(time*3+ph))*14;else if(f==='pulse'){sx=sy=1+Math.sin(time*3+ph)*.05}else if(f==='beat'){const b=time*1.25%1;sx=sy=1+.09*Math.exp(-((b-.12)**2)/.004)+.06*Math.exp(-((b-.32)**2)/.004)}else if(f==='spin')R+=time*1.1;else if(f==='shake')X+=Math.sin(time*32)*2.6;else if(f==='swing')R+=Math.sin(time*2+ph)*.16;else if(f==='orbit'){X+=Math.cos(time*1.4+ph)*16;Y+=Math.sin(time*1.4+ph)*16}
  if(person&&(f==='walk'||st.mv>40)){walk=Math.sin(time*9);Y-=Math.abs(walk)*3}
  const wheels=st.mv>30||f==='walk';c.save();c.translate(X,Y);c.rotate(R);c.scale(st.s/100*sx*st.flip,st.s/100*sy);c.globalAlpha=st.op;
  if(f==='glow'){const g=c.createRadialGradient(0,0,20,0,0,85);g.addColorStop(0,css(rgb(o.color),.55));g.addColorStop(1,css(rgb(o.color),0));c.fillStyle=g;c.fillRect(-85,-85,170,170)}
  if(x.same||!x.a||!x.b||st.e<=0||st.e>=1){const G=st.e<=0&&x.a?x.a:x.b||x.a,g=geo(G);if(G.text!=null&&st.flip<0)c.scale(-1,1);
   if(g.text!=null){c.fillStyle=x.a&&x.b?css(mix(rgb(x.a.color),rgb(x.b.color),st.e)):css(rgb(G.color));if(!x.main&&st.e>=1){c.restore();return}textDraw(c,g.text,0,0)}
   else if(x.main||st.e<1){const rich=st.s>58&&g.parts.length&&!person,bg_=rich&&this.big(g);if(rich){c.save();c.globalAlpha=st.op*.2;c.fillStyle='#0a0618';c.translate(2.2,4.4);c.fill(P2(bg_.d),'evenodd');c.restore()}for(const p of g.parts){const col=x.a&&x.b?mix(partCol(p.col,x.a),partCol(p.col,x.b),st.e):partCol(p.col,G);c.save();if(walk&&p.o.sw){const[wx,wy,a,q]=p.o.sw;c.translate(wx-50,wy-50);c.rotate(a*Math.PI/180*Math.sin(time*9+q));c.translate(50-wx,50-wy)}c.fillStyle=this.vol(col);c.fill(P2(p.d),'evenodd');c.restore()}if(rich&&!g.pic)this.shine(bg_,time,ph);if(g.pic)this.photo(g,1,time,st)}}
  else{if(st.flip<0&&(x.a.text!=null||x.b.text!=null))c.scale(-1,1);const e=st.e;for(const p of x.pr){c.beginPath();for(const[a,b]of p.cs){c.moveTo(lerp(a[0],b[0],e),lerp(a[1],b[1],e));for(let i=1;i<N;i++)c.lineTo(lerp(a[2*i],b[2*i],e),lerp(a[2*i+1],b[2*i+1],e));c.closePath()}c.fillStyle=this.vol(mix(partCol(p.a.col,x.a),partCol(p.b.col,x.b),e));c.fill('evenodd')}const ga=geo(x.a),gb=geo(x.b);if(ga.pic)this.photo(ga,clamp(1-e*2.2,0,1),time,st);if(gb.pic)this.photo(gb,clamp((e-.6)/.4,0,1),time,st)}
  c.restore()}
 big(g){if(g.bigp)return g.bigp;let b=null,m=0;for(const p of g.parts.slice(0,8)){let s=0;for(const q of p.cs)s+=Math.abs(area(q));if(s>m){m=s;b=p}}return g.bigp=b||g.parts[0]}
 // لمعة وحافة ضوء تعطي الشكل عمق
 shine(p,time,ph){const c=this.c;c.save();c.clip(P2(p.d),'evenodd');const a=c.globalAlpha,k=Math.sin(time*.7+ph)*5,g=c.createRadialGradient(-20+k,-26,2,-16+k,-20,48);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-60,-60,120,120);const d=c.createRadialGradient(26,34,4,20,26,60);d.addColorStop(0,'rgba(20,6,50,.24)');d.addColorStop(1,'rgba(20,6,50,0)');c.fillStyle=d;c.fillRect(-60,-60,120,120);c.globalAlpha=a*.5;c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.5;c.stroke(P2(p.d));c.restore()}
 photo(g,al,time,st){if(al<.02)return;const c=this.c,i=g.pic,W=g.pw*2,H=g.ph*2;c.save();c.globalAlpha*=al;c.clip(P2(g.clip));const z=st.s>230?1.03+.03*Math.sin(time*.35):1,k=Math.max(W/i.width,H/i.height)*z,w=i.width*k,h=i.height*k,m=st.s>230?Math.sin(time*.23)*W*.008:0;c.imageSmoothingQuality='high';c.drawImage(i,-w/2+m,-h/2,w,h);c.restore()}
 vol(c){const g=this.c.createLinearGradient(-30,-50,30,50);g.addColorStop(0,css(mix(c,[255,255,255],.13)));g.addColorStop(1,css(mix(c,[15,8,35],.16)));return g}
 label(x,st){const o=x.b||x.a,A=(x.b&&x.a&&x.a.id!==x.b.id?'':x.a?.label)||'',B=x.b?.label||'';if(!A&&!B)return;const g=geo(o),y=clamp(st.y+(o.text!=null?g.hh:(g.y1??50))*st.s/100+24,20,VH-14);const put=(t,al)=>{if(!t||al<.02)return;const c=this.c;c.save();c.globalAlpha=al*st.op;const k=Math.max(1,Math.min(1.38,560/(c.canvas.width/(devicePixelRatio||1)||560)));c.font=`600 ${21*k}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.direction=/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';const w=c.measureText(t).width+22,X=clamp(st.x,w/2+4,VW-w/2-4);c.fillStyle='rgba(18,12,36,.80)';c.beginPath();c.roundRect(X-w/2,y-16*k,w,32*k,10);c.fill();c.fillStyle='#fff';c.fillText(t,X,y+1);c.restore()};if(A===B)put(A,1);else{put(A,1-clamp(st.e*2,0,1));put(B,x.a?clamp(st.e*2-1,0,1):1)}}
 links(PL,SL,e,pos,time,k){const key=l=>l.a+'>'+l.b,all=new Map();if(k)for(const l of PL)all.set(key(l),[l,1-e]);for(const l of SL){const was=k&&all.has(key(l));all.set(key(l),[l,was?1:e])}
  const c=this.c;for(const[l,al]of all.values()){const A=pos.get(l.a),B=pos.get(l.b);if(!A||!B||al<.02)continue;const dx=B.x-A.x,dy=B.y-A.y,D=Math.hypot(dx,dy)||1,ux=dx/D,uy=dy/D,rad=P=>{if(P.o.kind)return 60;const g=geo(P.o),f=P.s/100;return Math.min(g.hw*f/(Math.abs(ux)||1e-3),g.hh*f/(Math.abs(uy)||1e-3))+9},ra=l.k==='bond'?0:rad(A),rb=l.k==='bond'?0:rad(B);if(D<ra+rb+8)continue;const x0=A.x+ux*ra,y0=A.y+uy*ra,x1=B.x-ux*rb,y1=B.y-uy*rb;const X=lerp(x0,x1,al),Y=lerp(y0,y1,al);
   c.save();c.globalAlpha=al;c.strokeStyle=c.fillStyle=css(rgb(l.c));c.lineWidth=l.k==='bond'?14:5;if(l.k==='dash')c.setLineDash([12,12]);if(l.k==='flow')c.globalAlpha=al*.35;c.beginPath();c.moveTo(x0,y0);c.lineTo(X-(l.k==='arrow'?ux*10:0),Y-(l.k==='arrow'?uy*10:0));c.stroke();c.setLineDash([]);
   if(l.k==='arrow'){c.beginPath();c.moveTo(X,Y);c.lineTo(X-ux*20-uy*11,Y-uy*20+ux*11);c.lineTo(X-ux*20+uy*11,Y-uy*20-ux*11);c.fill()}
   if(l.k==='flow'){c.globalAlpha=al;for(let i=0;i<5;i++){const t=(time*.45+i/5)%1;c.beginPath();c.arc(lerp(x0,x1,t),lerp(y0,y1,t),6.5,0,7);c.fill()}}
   if(l.l){c.globalAlpha=al;c.font=`600 19px ${FONT}`;c.textAlign='center';c.textBaseline='middle';const mx=(x0+x1)/2-uy*20*(ux<0?-1:1),my=(y0+y1)/2-Math.abs(ux)*20,w=c.measureText(l.l).width+16;c.fillStyle='rgba(18,12,36,.72)';c.beginPath();c.roundRect(mx-w/2,my-14,w,28,8);c.fill();c.fillStyle='#fff';c.fillText(l.l,mx,my+1)}c.restore()}}
 chart(x,st,o){const c=this.c,a=x.a?.kind===o.kind?x.a:null,b=o,e=a&&x.b?st.e:1,gr=x.a||!x.b?1:st.e;c.save();c.translate(st.x,st.y);c.globalAlpha=st.op;const w=a?lerp(a.w,b.w,e):b.w,h=a?lerp(a.h,b.h,e):b.h;c.fillStyle='rgba(12,10,34,.72)';c.beginPath();c.roundRect(-w/2-18,-h/2-18,w+36,h+36,20);c.fill();c.font=`600 18px ${FONT}`;c.textAlign='center';c.textBaseline='middle';
  if(o.kind==='bars'){const n=b.bars.length,mxv=B=>Math.max(1e-9,...B.map(q=>Math.abs(q.v))),M=a?lerp(mxv(a.bars),mxv(b.bars),e):mxv(b.bars),bw=w/n;b.bars.forEach((q,i)=>{const v=(a&&a.bars[i]?lerp(a.bars[i].v,q.v,e):q.v)*gr,H=Math.abs(v)/M*(h-70),X=-w/2+bw*i+bw*.14;c.fillStyle=this.vol(rgb(q.c||b.color));c.beginPath();c.roundRect(X,h/2-34-H,bw*.72,Math.max(2,H),8);c.fill();c.fillStyle='#fff';c.fillText(+v.toFixed(Math.abs(q.v)%1?2:0)+'',X+bw*.36,h/2-50-H);c.fillText(q.l,X+bw*.36,h/2-14,bw-6)});c.restore();return}
  const xr=a?[lerp(a.xr[0],b.xr[0],e),lerp(a.xr[1],b.xr[1],e)]:b.xr,yr=a?[lerp(a.yr[0],b.yr[0],e),lerp(a.yr[1],b.yr[1],e)]:b.yr,PX=v=>-w/2+(v-xr[0])/(xr[1]-xr[0])*w,PY=v=>h/2-(v-yr[0])/(yr[1]-yr[0])*h;
  const nice=(lo,hi)=>{const s=(hi-lo)/6,p=10**Math.floor(Math.log10(s)),q=s/p,t=(q<1.5?1:q<3.5?2:q<7.5?5:10)*p,r=[];for(let v=Math.ceil(lo/t)*t;v<=hi+1e-9;v+=t)r.push(+v.toFixed(6));return r};
  c.lineWidth=1;c.font=`500 14px ${FONT}`;const ax=clamp(PX(0),-w/2,w/2),ay=clamp(PY(0),-h/2,h/2);for(const v of nice(...xr)){c.strokeStyle='rgba(255,255,255,.10)';c.beginPath();c.moveTo(PX(v),-h/2);c.lineTo(PX(v),h/2);c.stroke();if(v){c.fillStyle='rgba(255,255,255,.72)';c.fillText(v,PX(v),Math.min(h/2-8,ay+13))}}for(const v of nice(...yr)){c.strokeStyle='rgba(255,255,255,.10)';c.beginPath();c.moveTo(-w/2,PY(v));c.lineTo(w/2,PY(v));c.stroke();if(v){c.fillStyle='rgba(255,255,255,.72)';c.fillText(v,Math.max(-w/2+16,ax-17),PY(v))}}
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.5;c.beginPath();c.moveTo(-w/2,ay);c.lineTo(w/2,ay);c.moveTo(ax,-h/2);c.lineTo(ax,h/2);c.stroke();c.fillStyle='#fff';c.font=`600 17px ${FONT}`;c.fillText(b.xl,w/2-8,ay-14);c.fillText(b.yl,ax+16,-h/2+8);
  c.save();c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();const cols=[b.color,b.color2,'#7ee0a8'];b.fs.forEach((f,i)=>{const g=a?.fs[i],V=x_=>{const u=(x_-xr[0])/(xr[1]-xr[0]);return g?lerp(g(lerp(a.xr[0],a.xr[1],u)),f(lerp(b.xr[0],b.xr[1],u)),e):f(x_)};
   if(i===0&&b.area){const[p,q]=b.area,E=lerp(p,q,x.a?.area?1:st.e);c.fillStyle=css(rgb(cols[0]),.38);c.beginPath();c.moveTo(PX(p),PY(0));for(let j=0;j<=80;j++){const t=lerp(p,E,j/80);c.lineTo(PX(t),PY(V(t)))}c.lineTo(PX(E),PY(0));c.fill()}
   c.strokeStyle=css(rgb(cols[i]));c.lineWidth=5;c.beginPath();let pen=false,py=0;const n=220,lim=Math.ceil(n*gr);for(let j=0;j<=lim;j++){const t=lerp(xr[0],xr[1],j/n),y=V(t);if(!Number.isFinite(y)||(pen&&Math.abs(y-py)>(yr[1]-yr[0])*1.5)){pen=false;py=y;continue}pen?c.lineTo(PX(t),PY(y)):c.moveTo(PX(t),PY(y));pen=true;py=y}c.stroke();
   if(i===0&&b.tan!=null){const t0=a?.tan!=null?lerp(a.tan,b.tan,e):b.tan,m=(V(t0+1e-3)-V(t0-1e-3))/2e-3,y0=V(t0);c.strokeStyle='#ffd45e';c.lineWidth=4;c.beginPath();c.moveTo(PX(xr[0]),PY(y0+m*(xr[0]-t0)));c.lineTo(PX(xr[1]),PY(y0+m*(xr[1]-t0)));c.stroke();c.fillStyle='#ffd45e';c.beginPath();c.arc(PX(t0),PY(y0),8,0,7);c.fill()}});c.restore();
  for(const m of b.marks){c.globalAlpha=st.op*(x.a?.kind?1:gr);c.fillStyle='#ff6b7a';c.beginPath();c.arc(PX(m.x),PY(m.y),9,0,7);c.fill();if(m.l){c.fillStyle='#fff';c.font=`700 18px ${FONT}`;const up=PY(m.y)-22<-h/2?24:-22;c.fillText(m.l,clamp(PX(m.x),-w/2+40,w/2-40),PY(m.y)+up)}}
  c.restore()}
 hit(cx,cy){const b=this.cv.getBoundingClientRect(),d=this.cv.width/b.width,s=Math.min(this.cv.width/VW,this.cv.height/VH),X=((cx-b.left)*d-(this.cv.width-VW*s)/2)/s,Y=((cy-b.top)*d-(this.cv.height-VH*s)/2)/s;let r=null,bd=1e9;for(const p of this.pos?.values()||[]){const g=p.o.kind?{hw:p.o.w/2,hh:p.o.h/2}:geo(p.o),f=p.o.kind?1:p.s/100;if(Math.abs(X-p.x)<g.hw*f+8&&Math.abs(Y-p.y)<g.hh*f+8){const q=g.hw*g.hh*f*f;if(q<bd){bd=q;r=p.o}}}return r}
}
window.Morph=Morph;window.MorphKit={img:imgLoad,has:u=>!!(u&&IM.get(u)?.im),normalize,compile,BG:Object.keys(BG),FX,pretty,ready:()=>document.fonts?.load?Promise.race([document.fonts.load(`700 40px Alexandria`,'أبج Abc 123'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve()};
}
