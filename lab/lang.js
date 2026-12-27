// لغة الموقع ولغة الشرح. الموقع مكتوب بالعربي، وهنا يتحول للإنجليزي من قاموس جاهز بدون إنترنت
(()=>{
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const AR=/[\u0621-\u064a]/,ui=LS('az-lang')==='en'?'en':'ar';let ex=null,back=null,pat=null;const mem=new Map,sq=s=>s.replace(/\s+/g,' ').trim();
const key=s=>sq(s).replace(/[.،:؛…]+$/,'');
function build(){if(ex)return;ex=new Map;back=new Map;pat=[];for(const[a,e]of window.EN_||[]){const k=sq(a);if(a.includes('¤')){const L=a.split('¤'),n=L.join('').replace(/[^\u0600-\u06ffA-Za-z]/g,'').length;if(!n)continue;pat.push({n,L:L.map(sq).filter(Boolean),r:new RegExp('^'+L.map(x=>sq(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s*([\\s\\S]*?)\\s*')+'$'),e:e.split('¤')})}else{if(!ex.has(k))ex.set(k,e);const z=key(k);if(!ex.has(z))ex.set(z,e.replace(/[.:…]+$/,''));const b=key(e).toLowerCase();if(!back.has(b))back.set(b,a)}}pat.sort((a,b)=>b.n-a.n)}
const punc=s=>s.replace(/،/g,',').replace(/؟/g,'?').replace(/؛/g,';');
// يرجع null إذا ما عرف يترجمها، فيبقى كلام الطالب وملفاته مثل ما هو
function one(s,d=0){const t=sq(s);if(!t)return s;if(!AR.test(t))return punc(t);if(ex.has(t))return ex.get(t);const z=key(t);if(ex.has(z))return ex.get(z)+punc(t.slice(z.length));if(d>6)return null;
 // أول محاولة: كل الأجزاء مفهومة. وآخر شي نقبل جزء غير مترجم (اسم ملف أو كلام الطالب) إذا الجملة نفسها معروفة
 const P=strict=>{for(const p of pat){if(!strict&&p.n<7&&!/[«»"]/.test(p.L.join('')))continue;if(!p.L.every(x=>t.includes(x)))continue;const m=p.r.exec(t);if(!m)continue;const g=m.slice(1).map(x=>AR.test(x)?one(x,d+1):punc(x));if(strict&&g.includes(null))continue;return p.e.map((x,i)=>x+(i<g.length?g[i]??m[i+1]:'')).join('')}return null},J=A=>{if(A.length<2)return null;const R=[];for(const x of A){const r=one(x,d+1);if(r==null)return null;R.push(r)}return R.join(' ')};
 let r=P(true)??J(t.split(/(?<=[.؟!؛])\s+|\s+(?=·)|(?<=·)\s+|\n/))??J(t.split(/(?<=[،:])\s+/));if(r!=null)return r;
 const b=/^(.+?)\s*\(([^()]*)\)([.،:]?)$/.exec(t);if(b){const x=one(b[1],d+1),y=AR.test(b[2])?one(b[2],d+1):b[2];if(x!=null&&y!=null)return`${x} (${y})${punc(b[3])}`}
 if(/^و(?=\S{3})/.test(t)){r=one(t.slice(1),d+1);if(r!=null)return'and '+r}return P(false)}
function tr(s){if(typeof s!=='string'||!AR.test(s))return s;build();if(mem.has(s))return mem.get(s);const r=s.split('\n').map(l=>{const v=one(l);return v==null?l:(/^\s/.test(l)?' ':'')+v+(/\s$|(^|\s)و$/.test(l)?' ':'')}).join('\n');if(mem.size>4000)mem.clear();mem.set(s,r);return r}
const TK=['say','title','answer','text','label','info','l','xl','yl','q'];
const walk=(v,f,k)=>typeof v==='string'?(TK.includes(k)?f(v):v):Array.isArray(v)?v.map(x=>typeof x==='string'&&k==='opts'?f(x):walk(x,f,k==='opts'?'':k)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,['src','alt','parts'].includes(a)?b:walk(b,f,a)])):v;
const eq=(st,f)=>{for(const s of st||[])for(const o of s.objs||[])if(Array.isArray(o.eq))o.eq=o.eq.map(t=>Array.isArray(t)?[typeof t[0]==='string'?f(t[0]):t[0],...t.slice(1)]:t)};
const LG=window.LG={ui,get xl(){const v=LS('az-xl');return v==='en'||v==='ar'?v:ui},get en(){return this.xl==='en'},tr,left:s=>AR.test(s),
 scene(sc){if(!sc||!Array.isArray(sc.steps))return sc;const r=walk(sc,tr);eq(r.steps,tr);return r},
 // سؤال إنجليزي يعرفه الموقع بالعربي: يشتغل عليه نفس الشرح الجاهز
 q(t){if(!this.en&&ui!=='en'||AR.test(t))return t;build();return back.get(key(t).toLowerCase())||t},
 ui_(v){LS('az-lang',v);LS('az-xl',v);location.reload()},xl_(v){LS('az-xl',v)},
 rule:'EXPLANATION LANGUAGE: explain in clear, simple, friendly English. Define a technical term the first time it appears. Do not use Arabic anywhere, even when the question or the file is Arabic; translate the idea.',
 sys:'\n\nIMPORTANT LANGUAGE OVERRIDE: this student uses the English version of the site. Write every sentence the student will read in clear simple English, even where the instructions above ask for Arabic. Keep JSON keys, ids, numbers, quoted option text and any section heading the instructions tell you to write exactly as given.',
 // باقي نصوص المشهد اللي ما هي في القاموس: ذكاء أو مترجم مجاني، مرة وحدة
 async rest(sc){const L=new Set,c=s=>{if(AR.test(s))L.add(s);return s};walk(sc,c);eq(structuredClone(sc.steps),c);const A=[...L].slice(0,90);if(!A.length)return sc;const M=new Map;await AI.ready;if(AI.ok)try{const r=await AI.json('Translate each string for a student into clear simple English. Keep formulas, numbers and symbols. Reply ONLY with a JSON array of strings, same length and order.\n'+JSON.stringify(A),{modelTier:'quick'});if(Array.isArray(r)&&r.length===A.length)A.forEach((a,i)=>M.set(a,String(r[i])))}catch{}
  if(!M.size)await Promise.all(A.map(async a=>{try{M.set(a,await Local.translate(a))}catch{}}));const f=s=>M.get(s)||s,r=walk(sc,f);eq(r.steps,f);return r}};
/* المشاهد */
const N0=MorphKit.normalize;MorphKit.normalize=r=>N0(LG.en?{...LG.scene(r),rtl:false}:r);
if(ui!=='en')return;
/* الواجهة */
const H=document.documentElement;H.lang='en';H.dir='ltr';H.classList.add('en');document.title='Azoz × Cloud';
for(const k of['toLocaleDateString','toLocaleTimeString','toLocaleString']){const f=Date.prototype[k];Date.prototype[k]=function(l,o){return f.call(this,typeof l==='string'?l.replace(/^ar(-SA)?/,'en-GB'):l,o)}}
const SKIP='[contenteditable],textarea,script,style,.cap,.noi',AT=['aria-label','title','placeholder','data-ph'];
const txt=n=>{const p=n.parentElement;if(!p||!AR.test(n.data)||p.closest(SKIP))return;const r=tr(n.data);if(r!==n.data)n.data=r};
const att=e=>{for(const a of AT){const v=e.getAttribute?.(a);if(v&&AR.test(v)){const r=tr(v);if(r!==v)e.setAttribute(a,r)}}};
const all=e=>{if(e.nodeType===3)return txt(e);if(e.nodeType!==1)return;att(e);const w=document.createTreeWalker(e,5);let n;while(n=w.nextNode())n.nodeType===3?txt(n):att(n)};
new MutationObserver(L=>{for(const m of L)m.type==='childList'?m.addedNodes.forEach(all):m.type==='attributes'?att(m.target):txt(m.target)}).observe(H,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});all(document.body||H)
})();
