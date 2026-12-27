// صوت الموقع: ينزل مرة وحدة، ينحفظ في المتصفح، ويشتغل على الجهاز نفسه بدون إنترنت ولا مفتاح ولا حد
// المحرك من طرف ثاني (tiny-voca-neural السعودي، وCATT للتشكيل، وdizione للإنجليزي، كلها Apache-2.0) فيشتغل داخل صندوق معزول ما يوصل لبيانات الموقع ولا للشبكة
{
const HF='https://huggingface.co/',ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/',SA=HF+'oddadmix/tiny-voca-neural-saudi-code-switching/resolve/e43cdcacff35b1bbd5a64b87d29523e10277d963/',CT=HF+'oddadmix/catt-ed-onnx/resolve/4c1cf38a42359e082dd039f71e05194715a06959/onnx/',CT2=HF+'Messam174/tiny-voca-arabic-TTS-saudi/resolve/6ec34ec160c4c1d9aed056ea3bcbaaeabb570312/code/catt_tashkeel/onnx_models/ed_model/';
const b64=s=>[...atob(s)].map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
// كل ملف له بصمة ثابتة: إذا تغير حرف واحد فيه ما ينقبل
const FL=[{k:'ort',u:ORT+'ort.wasm.bundle.min.mjs',s:77024,h:b64('Ub1xaBdXZzJKsKz8/EypSglqOCbj66yczE8ZXrhl+N0=')},{k:'wasm',u:ORT+'ort-wasm-simd-threaded.wasm',s:14848852,h:b64('S4hMIDsPpI0Fe+MzLGVRP/hao8W93WlGrMD6t+zaAB0=')},
 {k:'voc',u:SA+'onnx/model.onnx',s:27486351,h:'0993f2510f8c240756be01c91b878cf691fa54021571e05b4677e4f2918841ea'},
 {k:'enc',u:CT+'encoder.onnx',b:CT2+'encoder.onnx',s:40049261,h:'988a91ec817bc50a7857a9851a5edd80d6a4c2f594b7ba6fea615b4ebe336590'},{k:'dec',u:CT+'decoder.onnx',b:CT2+'decoder.onnx',s:52699358,h:'9ab419f6e48b25f81e08e64479fc1caa6921a88dbba9932a901fc64ce8cf1240'},
 {k:'lexicon',u:SA+'phonemizer/lexicon.tsv',s:3454357,h:'3fc930345c6b3cabc533981c4b212fa309eec83913fcdbd42919338270d64b06'},{k:'align',u:SA+'phonemizer/align.json',s:29729,h:'864763dbd558a864950266b2c30627f1cad203e75062ee842ee63c653e823b75'},{k:'g2pj',u:SA+'phonemizer/g2p.json',s:834,h:'c518fd839ea0109c0b2b4f778c17506bf0d7653557b8b8c97a4c8dd9883d4432'},{k:'g2pw',u:SA+'phonemizer/g2p.npz',s:1840104,h:'eb3fd519ff00e72d850928d2fccb968adc36134bca2f3bda09de7e794c2ed01b'}];
// مخزن مستقل عن المذاكرة: تسجيل الخروج ما يمسحه، فما ينزل مرة ثانية
let db=null;const open=()=>db??=new Promise((r,x)=>{const o=indexedDB.open('azoz-voice',1);o.onupgradeneeded=()=>o.result.createObjectStore('f');o.onsuccess=()=>r(o.result);o.onerror=()=>x(o.error)});
const T=async(m,f)=>{const d=await open();return new Promise((r,x)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>x(t.error||new Error('store'))})};
const key=f=>f.h||f.u,has=async f=>!!(await T('readonly',s=>s.count(key(f))));
async function pull(f,tick,sig){const got=await T('readonly',s=>s.count(key(f)));if(got){tick(f.s);return}
 for(let a=0;;a++){let n=0;const C=new AbortController,ab=()=>C.abort();sig?.addEventListener('abort',ab);let to,arm=()=>{clearTimeout(to);to=setTimeout(ab,25000)};try{arm();const r=await fetch(f.b&&a>1?f.b:f.u,{credentials:'omit',referrerPolicy:'no-referrer',signal:C.signal});if(!r.ok)throw{code:r.status===404||r.status===401||r.status===403?'gone':'net',f:f.k};const rd=r.body.getReader(),A=[];for(;;){const{done,value}=await rd.read();if(done)break;arm();A.push(value);n+=value.length;tick(value.length)}const b=new Uint8Array(await new Blob(A).arrayBuffer());A.length=0;if(f.h){const d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(d!==f.h)throw{code:'hash',f:f.k}}try{await T('readwrite',s=>s.put(new Blob([b]),key(f)))}catch{throw{code:'full'}}return}
 catch(e){tick(-n);if(sig?.aborted)throw{code:'cancelled'};if(a>=(f.b?3:2)||e?.code==='full'||e?.code==='gone'&&(!f.b||a>1))throw e?.code?e:{code:'net',f:f.k};if(e?.code==='gone'||e?.code==='hash')a=1;await new Promise(r=>setTimeout(r,1500))}finally{clearTimeout(to);sig?.removeEventListener('abort',ab)}}}
// ---------- داخل الصندوق ----------
const box=function(){
 const W=function(port){
  const MM=WebAssembly.Memory,mk=function(d){if(d&&d.shared&&d.maximum>8192)for(const m of [d.maximum,32768,16384,8192])try{return new MM({...d,maximum:m})}catch(e){}return new MM(d)};mk.prototype=MM.prototype;WebAssembly.Memory=mk;
  let ort,S={},X=VX();const SR=24000,HOP=256;
  // طول السكتة بعد كل جملة محدود، والنهاية تخف بهدوء
  const trim=(w,end,keep)=>{const x=end*HOP-(keep*SR|0);if(x<=0||x>=w.length)return w;const o=w.slice(0,w.length-x),f=480;for(let i=0;i<f;i++)o[o.length-f+i]*=1-i/f;return o};
  async function one(P,o){const n=P.ids.length,I=a=>new ort.Tensor('int64',BigInt64Array.from(a,BigInt),[1,n]),F=v=>new ort.Tensor('float32',[v],[1]);const r=await S.voc.run({tokens:I(P.ids),stress:I(P.st),voice:new ort.Tensor('int64',[BigInt(o.v||0)],[1]),speed:F(o.sp||1),pitch_range:F(1)});return[r.audio.data,Number(r.durations.data[n-1])]}
  async function say(o){const A=[];const rd=async t=>{const P=await X.phonemize(t);if(!P)return;if(P.ids.length<=500){const[w,e]=await one(P,o);if(w.length<=3000*HOP){A.push([w,e]);return}}let q=t.split(/(?<=[,;:—،؛])\s+/);if(q.length<2){const w=t.split(' ');if(w.length<2)return;const h=(w.length+1)>>1;q=[w.slice(0,h).join(' '),w.slice(h).join(' ')]}for(const x of q)await rd(x)};
   let t=o.t.trim();if(!/[.!?؟…,،;؛:]["')\]»]*$/.test(t))t+='.';for(const x of X.sents(t))await rd(x);const W=A.map(([w,e],i)=>trim(w,e,i===A.length-1?.3:.5)),N=W.reduce((a,w)=>a+w.length,0),f=new Float32Array(N);let p=0,mx=0;for(const w of W){f.set(w,p);p+=w.length}for(let i=0;i<N;i++){const a=Math.abs(f[i]);if(a>mx)mx=a}if(mx>.99)for(let i=0;i<N;i++)f[i]*=.99/mx;return{pcm:f,sr:SR}}
  const H={async boot(o){ort=await import(URL.createObjectURL(new Blob([o.ort],{type:'text/javascript'})));ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=o.wasm;ort.env.logLevel='error'},
   async load(o){const t=performance.now();S[o.k]=await ort.InferenceSession.create(new Uint8Array(o.b),{executionProviders:['wasm'],graphOptimizationLevel:'all',enableCpuMemArena:false});return performance.now()-t},
   async front(o){await X.init({ort,enc:S.enc,dec:S.dec,...o})},dia(o){return X._.tash(o.a)},en(o){return o.a.map(w=>X._.word(w).map(([p,s])=>(s?s>1?'ˌ':'ˈ':'')+p).join(''))},inlex(o){return o.a.filter(w=>!X._.has(w))},async ph(o){const r=[];for(const x of X.sents(o.t)){const p=await X.phonemize(x);if(p)r.push(p.S.map((s,i)=>(p.st[i]===1?'ˈ':p.st[i]===2?'ˌ':'')+s).join(' '))}return r},say};
  let ch=Promise.resolve();port.onmessage=e=>{const{i,f,o}=e.data;ch=ch.then(async()=>{try{const r=await H[f](o||{});port.postMessage({i,r},r&&r.pcm?[r.pcm.buffer]:[])}catch(x){port.postMessage({i,e:String(x&&x.message||x).slice(0,400)})}})}
 };
 // الشغل كله في عامل خلفي عشان ما تعلق الصفحة
 let P;addEventListener('message',e=>{if(e.source!==parent||P||!e.ports[0])return;P=e.ports[0];const w=new Worker(URL.createObjectURL(new Blob(['const VX='+VX+';onmessage=e=>{onmessage=null;('+W+')(e.ports[0])}'],{type:'text/javascript'})));w.onerror=e=>parent.postMessage('st-fail','*');w.postMessage(0,[P])});parent.postMessage('st-ready','*')
};
const CSP="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src blob: data:";
let fr=null,port=null,n=0;const wait=new Map;
const call=(f,o={})=>new Promise((ok,no)=>{if(!port)return no({code:'dead'});const i=++n;wait.set(i,[ok,no]);port.postMessage({i,f,o},Object.values(o).filter(x=>x instanceof ArrayBuffer))});
const kill=()=>{fr?.remove();fr=port=null;for(const[,no]of wait.values())no({code:'dead'});wait.clear()};
const frame=run=>new Promise((ok,no)=>{fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts');fr.style.cssText='position:absolute;width:0;height:0;border:0;visibility:hidden';fr.title='';fr.ariaHidden='true';fr.srcdoc=`<meta http-equiv="Content-Security-Policy" content="${CSP}"><script>window.VX=${VX};(${box})()<\/script>`;const F=fr,bad=e=>{if(e.source===F.contentWindow&&e.data==='st-fail'){removeEventListener('message',bad);if(fr===F)kill()}},to=setTimeout(()=>no({code:'frame'}),15000);const h=e=>{if(e.source!==F.contentWindow||e.data!=='st-ready')return;removeEventListener('message',h);clearTimeout(to);const c=new MessageChannel;port=c.port1;port.onmessage=m=>{const{i,r,e}=m.data;const w=wait.get(i);wait.delete(i);e?w?.[1]({code:'run',m:e}):w?.[0](r)};F.contentWindow.postMessage(run,'*',[c.port2]);ok()};addEventListener('message',h);addEventListener('message',bad);document.body.append(fr)});
const raw=async f=>{const b=await T('readonly',s=>s.get(key(f)));if(!b)throw{code:'missing',f:f.k};return b.arrayBuffer()};
window.ST={FL,call,kill,has,size:()=>FL.reduce((a,f)=>a+f.s,0),
 async get(say,sig){try{await navigator.storage?.persist?.()}catch{}const A=this.size();let g=0;for(const f of FL)await pull(f,k=>{g+=k;say?.(Math.max(0,Math.min(1,g/A)))},sig)},
 async start(){kill();await frame('w');const F=Object.fromEntries(FL.map(f=>[f.k,f])),g=k=>raw(F[k]);await call('boot',{ort:await g('ort'),wasm:await g('wasm')});for(const k of['voc','enc','dec'])await call('load',{k,b:await g(k)});await call('front',{lexicon:await g('lexicon'),align:await g('align'),g2pj:await g('g2pj'),g2pw:await g('g2pw')})},
 async clear(){kill();await T('readwrite',s=>s.clear())}};

// ---------- الكلام: كل رمز ورقم ينكتب مثل ما ينقال ----------
const ED=['zero','one','two','three','four','five','six','seven','eight','nine'];
const U1=['صفر','واحد','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'],U10=['','','عشرين','ثلاثين','أربعين','خمسين','ستين','سبعين','ثمانين','تسعين'],U100=['','مية','ميتين','ثلاثمية','أربعمية','خمسمية','ستمية','سبعمية','ثمانمية','تسعمية'];
const num=n=>n<20?U1[n]:n<100?(n%10?U1[n%10]+' و':'')+U10[n/10|0]:n<1000?U100[n/100|0]+(n%100?' و'+num(n%100):''):n<1e6?(n<2000?'ألف':n<3000?'ألفين':(n/1000|0)<11?num(n/1000|0)+' آلاف':num(n/1000|0)+' ألف')+(n%1000?' و'+num(n%1000):''):[...String(n)].map(d=>U1[d]).join(' ');
const spell=w=>w.replace(/[A-Za-z]+/g,x=>' Q0'+x.toLowerCase()+' ').replace(/(?<!Q)\d/g,d=>' '+ED[d]+' ').replace(/\s+/g,' ').trim();
const norm=t=>{t=String(t).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));if(!/[\u0600-\u06ff]/.test(t))return t;
 t=t.replace(/([A-Za-z\d)])(\d?)([⁺+])(?![\dA-Za-z])/g,'$1$2 موجب').replace(/([A-Za-z\d)])⁻/g,'$1 سالب');
 const W=/[A-Za-z]{3,}/,sp=(w,b,a)=>{if(/^([A-Z][a-z]?\d*)+$/.test(w)&&/\d/.test(w))return 1;if(/^[A-Z]{2,5}s?$/.test(w)||/^[a-z]{1,2}(RNA|DNA|AMP|ATP)$/.test(w)||w==='pH')return 1;if(/^([A-Z][a-z]?){2,4}$/.test(w)&&w.length<=5&&/[A-Z].*[A-Z]/.test(w))return 1;if(w.length===1)return!(/^[aI]$/.test(w)&&(W.test(b)||W.test(a)));return/^[A-Z][a-z]$/.test(w)&&!W.test(b)&&!W.test(a)};
 t=t.replace(/[A-Za-z][A-Za-z\d]*/g,(w,i,s)=>{const b=(/[A-Za-z]+[ .-]{1,2}$/.exec(s.slice(0,i))||[''])[0],a=(/^[ .-]{1,2}[A-Za-z]+/.exec(s.slice(i+w.length))||[''])[0];return sp(w,b,a)?' '+spell(w.replace(/(?<=[A-Z]{2})s$/,''))+' ':w});
 return t.replace(/(\d+)[.,](\d+)/g,(_,a,b)=>num(+a)+' فاصلة '+(b[0]==='0'?[...b].map(d=>U1[d]).join(' '):num(+b))).replace(/(?<!Q)\d+/g,d=>' '+num(+d)+' ').replace(/(^|[^\u0600-\u06ff])(ال|لل|بال|وال)?جلد(?![\u0600-\u06ff\u064b-\u0652])/g,'$1$2جِلْد').replace(/أكسجين/g,'أُكسِجين').replace(/(^|\s)([وف]?ب?ال|[وف]?لل)ـ?\s*(?=[A-Za-z])/g,'$1$2ـ ').replace(/\s+/g,' ').replace(/ ([.،,؛!?؟:])/g,'$1').trim()};
// جمل قصيرة: النموذج يقرأها أوضح
const cut=t=>{const O=[];let c='';for(const p of t.split(/(?<=[.!?؟؛])\s+/).flatMap(x=>x.length>230?x.split(/(?<=[،,:])\s+/):[x])){if(c&&(c+' '+p).length>230){O.push(c);c=p}else c=c?c+' '+p:p}if(c)O.push(c);return O};
// ---------- صوت الموقع: التثبيت والتشغيل ----------
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
const VO={0:'رجل سعودي',1:'امرأة سعودية'};
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1,PH=IOS||/Android|Mobile|HarmonyOS/i.test(navigator.userAgent);
let live='',boot=null,idle,rate=0;
const info=()=>LS('az-st')==='sa1';
const vox=()=>{const v=typeof core!=='undefined'&&core?.set?.vo;return v==='1'||v===1?1:0};
// لو طاحت الصفحة وقت التشغيل مرتين ورا بعض، ما نعيدها على هذا الجهاز
const up=()=>boot??=(async()=>{if(!info())throw{code:'missing'};const b=+LS('az-sb')||0;if(b>=2){LS('az-sx','off');LS('az-sb',null);throw{code:'off'}}try{LS('az-sb',b+1);await ST.start();await call('say',{t:'هلا.',v:vox()});live='cpu';LS('az-sb',null)}catch(e){LS('az-sb',null);kill();if(e?.code==='missing')LS('az-st',null);throw e}})().catch(e=>{boot=null;live='';throw e});
const rest=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(!wait.size){kill();boot=null;live=''}},PH?90e3:6e5)};
async function speak(t){for(let a=0;;a++)try{clearTimeout(idle);await up();const a0=performance.now(),o=await call('say',{t:norm(t),v:vox(),sp:1});if(!o.pcm.length)throw{code:'empty'};rate=(performance.now()-a0)/1000/(o.pcm.length/o.sr);rest();return{f:o.pcm,sr:o.sr}}catch(e){if(e?.code==='empty')throw e;boot=null;live='';kill();if(a||['missing','off'].includes(e?.code))throw e}}
let asked=false;
window.Own={VO,norm,cut,speak,cur:vox,
 ok:()=>!!info()&&LS('az-sx')!=='off',able:()=>!window.claude&&location.protocol==='https:'&&!!window.WebAssembly&&!!window.indexedDB&&LS('az-sx')!=='off',
 get live(){return live},get rate(){return rate},fast:()=>!!live&&rate>0&&rate<.25,wake:()=>up().then(rest),warm:()=>{if(info())up().then(rest,()=>{})},info,
 async size(){return ST.size()},phones:t=>up().then(()=>call('ph',{t:norm(t)})),
 async install(say,sig){await ST.get(say,sig);LS('az-st','sa1');LS('az-sx',null);const F=FL.map(key);T('readwrite',s=>{const q=s.getAllKeys();q.onsuccess=()=>q.result.forEach(k=>{if(!F.includes(k))s.delete(k)});return q}).catch(()=>{})},
 async remove(){boot=null;live='';LS('az-st',null);LS('az-sx',null);await ST.clear()},
 // يسأل مرة وحدة قبل التحميل، وبعدها يشتغل على طول
 async ask(force){if(this.ok())return true;if(!this.able()||asked&&!force)return false;asked=true;const mb=Math.round(await this.size()/1e6);return new Promise(ok=>{let C=null,done=false;const d=dlg(`<div class="stack"><h2>صوت الموقع</h2><p>صوت طبيعي ينزل على جهازك مرة وحدة، حوالي ${mb} ميجا. بعدها يشتغل على طول، بدون حد يومي ولا اشتراك ولا مفتاح.</p>${PH?'<p class="sm mut">الأفضل تنزله وأنت على الواي فاي.</p>':''}<div class="barr" id="stb" hidden style="height:.9rem"><i style="width:0"></i></div><p class="sm mut" id="stt" role="status" hidden></p><div class="row"><button class="btn pri" id="stg">نزّل الصوت</button><button class="btn" id="stn">مو الحين</button></div></div>`),q=s=>d.querySelector(s);const fin=v=>{if(done)return;done=true;d.removeEventListener('close',cl);C?.abort();if(d.open)d.close();ok(v)},cl=()=>fin(false);d.addEventListener('close',cl);q('#stn').onclick=()=>fin(false);q('#stg').onclick=async()=>{C=new AbortController;q('#stg').disabled=true;q('#stb').hidden=q('#stt').hidden=false;q('#stt').textContent='يبدأ التحميل…';try{await this.install(p=>{q('#stb i').style.width=p*100+'%';q('#stt').textContent=`${Math.round(p*mb)} من ${mb} ميجا`},C.signal);C=null;q('#stt').textContent='أشغّل الصوت أول مرة…';await up();rest();fin(true)}catch(e){if(done)return;C=null;console.warn('st',e?.code||e,e?.m||'');q('#stt').textContent=e?.code==='full'?'مساحة الجهاز ما تكفي. فضّ شوي مساحة وجرّب.':e?.code==='net'?'النت انقطع. اضغط مرة ثانية ويكمل من وين ما وقف.':'ما قدرت أشغّل الصوت على هذا الجهاز.';q('#stg').disabled=false;q('#stg').textContent='جرّب مرة ثانية'}}})}};
}
