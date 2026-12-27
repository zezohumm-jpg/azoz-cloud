// صوت الموقع: ينزل مرة وحدة، ينحفظ في المتصفح، ويشتغل على الجهاز نفسه بدون إنترنت ولا مفتاح ولا حد
// المحرك من طرف ثاني (Supertonic 3، رخصة OpenRAIL-M، نسخ مضغوطة معدلة) فيشتغل داخل صندوق معزول ما يوصل لبيانات الموقع ولا للشبكة
{
const HF='https://huggingface.co/',ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const EM='Emerald7664/supertonic-3-int8/resolve/fc71636aa91fed131bd13388d0eb045fdf2d9601/',DM='danyalmalik/Supertonic-3-ONNX-WebGPU/resolve/aed039b76a7472220e9d89f3ef537f7e2ff077a7/',OF='Supertone/supertonic-3/resolve/3cadd1ee6394adea1bd021217a0e650ede09a323/',VK='vikasghodke/Supertonic-3-ONNX-INT8/resolve/5ecd58674088a4c76fa4cb9c049850202838e9c9/';
const M=(b,...a)=>['duration_predictor','text_encoder','vector_estimator','vocoder'].map((n,i)=>({k:n,u:HF+b+'onnx/'+n+'.onnx',s:a[i][0],h:a[i][1]}));
const DP=[3700147,'c3eb91414d5ff8a7a239b7fe9e34e7e2bf8a8140d8375ffb14718b1c639325db'];
// كل ملف له بصمة ثابتة: إذا تغير حرف واحد فيه ما ينقبل
const SETS={
 gpu:M(DM,[1058573,'a250979cab19427b65a29b488f639d1d1c53b66ab078015debb35e40e852e39e'],[9518425,'d453ff479f38307d98a63da0853e0881983423366181da4438a5c4531d556467'],[70634099,'26d0e5d82073f2cd2d3db6a335f238a4f7b8cf07c46d351e47398acc23208b50'],[28762717,'0f744ea78edd6e0b3fea4ba387f6a5e293ff89efeff63a0881291fe4a7f079a3']),
 cpu:M(EM,DP,[9734378,'67b0975e50689f599a7834255d53a7cfd72a9f028b0f56e0040ba7dc5007d9cf'],[65769855,'f903a5ed046bb92cf1e557393623d7e709b527d338b042cc0bf9bce417185e5a'],[25820373,'ab337d1a10ed54c24cb42e0ea9be3733603149517fa0a8f54d07ef816cb766df']),
 alt:M(VK,[1281963,'e83ca3cadfcd91a3919c4dc62280cbfbe28c57a71319e7539e792a8d756bfe9e'],[9805085,'40cec03cc9944f1718a24b46089e4c56af7ada8972bf0f54b6e145ed6eeb595d'],[65360765,'23a2100f2984e0af8705a99664eded73979b6ef2398e8b28f3f65afe5b856846'],[25642382,'33ff71746dc1be4f9dafd31af6084b3badd7a4d5c871d539bfebe06dcb3dcb82']),
 full:M(OF,DP,[36416150,'c7befd5ea8c3119769e8a6c1486c4edc6a3bc8365c67621c881bbb774b9902ff'],[256534781,'883ac868ea0275ef0e991524dc64f16b3c0376efd7c320af6b53f5b780d7c61c'],[101424195,'085de76dd8e8d5836d6ca66826601f615939218f90e519f70ee8a36ed2a4c4ba'])};
const b64=s=>[...atob(s)].map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
const RUN={gpu:[{k:'ort',u:ORT+'ort.webgpu.bundle.min.mjs',s:122491,h:b64('yQJ1/80OdOiSn1J4QM6TOTmb/UXxGnSIfkuBqJOQe3A=')},{k:'wasm',u:ORT+'ort-wasm-simd-threaded.asyncify.wasm',s:28747738,h:b64('yjGelTnNDx4pHPVgdHYBIerzllD12/hLblLAf0spROw=')}],
 cpu:[{k:'ort',u:ORT+'ort.wasm.bundle.min.mjs',s:77024,h:b64('Ub1xaBdXZzJKsKz8/EypSglqOCbj66yczE8ZXrhl+N0=')},{k:'wasm',u:ORT+'ort-wasm-simd-threaded.wasm',s:14848852,h:b64('S4hMIDsPpI0Fe+MzLGVRP/hao8W93WlGrMD6t+zaAB0=')}]};
const cfg=[{k:'cfg',u:HF+OF+'onnx/tts.json',s:8253},{k:'idx',u:HF+OF+'onnx/unicode_indexer.json',s:277676}],vfile=v=>({k:'v'+v,u:HF+OF+'voice_styles/'+v+'.json',s:292000});
// مخزن مستقل عن المذاكرة: تسجيل الخروج ما يمسحه، فما ينزل مرة ثانية
let db=null;const open=()=>db??=new Promise((r,x)=>{const o=indexedDB.open('azoz-voice',1);o.onupgradeneeded=()=>o.result.createObjectStore('f');o.onsuccess=()=>r(o.result);o.onerror=()=>x(o.error)});
const T=async(m,f)=>{const d=await open();return new Promise((r,x)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>x(t.error||new Error('store'))})};
const key=f=>f.h||f.u,has=async f=>!!(await T('readonly',s=>s.count(key(f))));
async function pull(f,tick,sig){const got=await T('readonly',s=>s.count(key(f)));if(got){tick(f.s);return}
 for(let a=0;;a++){let n=0;const C=new AbortController,ab=()=>C.abort();sig?.addEventListener('abort',ab);let to,arm=()=>{clearTimeout(to);to=setTimeout(ab,25000)};try{arm();const r=await fetch(f.u,{credentials:'omit',referrerPolicy:'no-referrer',signal:C.signal});if(!r.ok)throw{code:r.status===404||r.status===401||r.status===403?'gone':'net',f:f.k};const rd=r.body.getReader(),A=[];for(;;){const{done,value}=await rd.read();if(done)break;arm();A.push(value);n+=value.length;tick(value.length)}const b=new Uint8Array(await new Blob(A).arrayBuffer());A.length=0;if(f.h){const d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(d!==f.h)throw{code:'hash',f:f.k}}try{await T('readwrite',s=>s.put(new Blob([b]),key(f)))}catch{throw{code:'full'}}return}
 catch(e){tick(-n);if(sig?.aborted)throw{code:'cancelled'};if(a>=2||['gone','full'].includes(e?.code))throw e?.code?e:{code:'net',f:f.k};await new Promise(r=>setTimeout(r,1500))}finally{clearTimeout(to);sig?.removeEventListener('abort',ab)}}}
// ---------- داخل الصندوق ----------
const box=function(){
 const W=function(port){
  const MM=WebAssembly.Memory,mk=function(d){if(d&&d.shared&&d.maximum>8192)for(const m of [d.maximum,32768,16384,8192])try{return new MM({...d,maximum:m})}catch(e){}return new MM(d)};mk.prototype=MM.prototype;WebAssembly.Memory=mk;
  let ort,S={},C,I,V={};const txt=t=>new TextDecoder().decode(t);
  const prep=(t,l)=>{t=t.normalize('NFKD').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').replace(/[–‑—]/g,'-').replace(/[“”]/g,'"').replace(/[‘’´`]/g,"'").replace(/[_\[\]|\/#→←]/g,' ').replace(/[♥☆♡©\\]/g,'').replace(/ ([,.!?;:'])/g,'$1').replace(/\s+/g,' ').trim();if(!/[.!?;:,'")\]}…]$/.test(t))t+='.';return`<${l}>${t}</${l}>`};
  const ids=t=>BigInt64Array.from([...Array(t.length)].map((_,i)=>{const c=t.codePointAt(i);return BigInt(c<I.length?I[c]:-1)}));
  // نفس الجملة تطلع بنفس النبرة كل مرة
  const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  async function say(o){const t=prep(o.t,o.l||'ar'),L=t.length,F=(d,s)=>new ort.Tensor('float32',d,s),v=V[o.v],id=new ort.Tensor('int64',ids(t),[1,L]),tm=F(new Float32Array(L).fill(1),[1,1,L]);
   const dur=(await S.duration_predictor.run({text_ids:id,style_dp:v.dp,text_mask:tm})).duration.data[0]/(o.sp||1.05),emb=(await S.text_encoder.run({text_ids:id,style_ttl:v.ttl,text_mask:tm})).text_emb;
   const sr=C.ae.sample_rate,ck=C.ae.base_chunk_size*C.ttl.chunk_compress_factor,D=C.ttl.latent_dim*C.ttl.chunk_compress_factor,n=Math.floor((Math.floor(dur*sr)+ck-1)/ck),R=rnd(o.seed||7);let x=new Float32Array(D*n);for(let i=0;i<x.length;i++)x[i]=Math.sqrt(-2*Math.log(Math.max(1e-4,R())))*Math.cos(2*Math.PI*R());
   const lm=F(new Float32Array(n).fill(1),[1,1,n]),N=o.n||8;for(let k=0;k<N;k++)x=new Float32Array((await S.vector_estimator.run({noisy_latent:F(x,[1,D,n]),text_emb:emb,style_ttl:v.ttl,latent_mask:lm,text_mask:tm,current_step:F(new Float32Array([k]),[1]),total_step:F(new Float32Array([N]),[1])})).denoised_latent.data);
   const w=(await S.vocoder.run({latent:F(x,[1,D,n])})).wav_tts.data,z=Math.min(w.length,Math.floor(dur*sr));return{pcm:new Float32Array(w.subarray(0,z)),sr}}
  const H={async boot(o){C=JSON.parse(txt(o.cfg));I=JSON.parse(txt(o.idx));ort=await import(URL.createObjectURL(new Blob([o.ort],{type:'text/javascript'})));ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=o.wasm;ort.env.logLevel='error';H.gpu=o.gpu},
   async load(o){const t=performance.now();S[o.k]=await ort.InferenceSession.create(new Uint8Array(o.b),{executionProviders:o.ep||(H.gpu?['webgpu']:['wasm']),graphOptimizationLevel:'all',enableCpuMemArena:false,...(o.lean?{}:{extra:{session:{disable_quant_qdq:'1'}}})});return performance.now()-t},
   voice(o){const j=JSON.parse(txt(o.b)),f=s=>new ort.Tensor('float32',Float32Array.from(s.data.flat(Infinity)),s.dims);V[o.v]={ttl:f(j.style_ttl),dp:f(j.style_dp)}},say};
  let ch=Promise.resolve();port.onmessage=e=>{const{i,f,o}=e.data;ch=ch.then(async()=>{try{const r=await H[f](o||{});port.postMessage({i,r},r&&r.pcm?[r.pcm.buffer]:[])}catch(x){port.postMessage({i,e:String(x&&x.message||x).slice(0,400)})}})}
 };
 // كرت الشاشة متاح للصندوق نفسه فقط، والمعالج يشتغل في عامل خلفي عشان ما تعلق الصفحة
 let P;addEventListener('message',e=>{if(e.source!==parent||P||!e.ports[0])return;P=e.ports[0];if(e.data==='gpu'){W(P);return}const w=new Worker(URL.createObjectURL(new Blob(['onmessage=e=>{onmessage=null;('+W+')(e.ports[0])}'],{type:'text/javascript'})));w.onerror=e=>parent.postMessage('st-fail','*');w.postMessage(0,[P])});parent.postMessage('st-ready','*')
};
const CSP="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src blob: data:";
let fr=null,port=null,n=0;const wait=new Map;
const call=(f,o={})=>new Promise((ok,no)=>{if(!port)return no({code:'dead'});const i=++n;wait.set(i,[ok,no]);port.postMessage({i,f,o},Object.values(o).filter(x=>x instanceof ArrayBuffer))});
const kill=()=>{fr?.remove();fr=port=null;for(const[,no]of wait.values())no({code:'dead'});wait.clear()};
const frame=run=>new Promise((ok,no)=>{fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts');fr.style.cssText='position:absolute;width:0;height:0;border:0;visibility:hidden';fr.title='';fr.ariaHidden='true';fr.srcdoc=`<meta http-equiv="Content-Security-Policy" content="${CSP}"><script>(${box})()<\/script>`;const F=fr,bad=e=>{if(e.source===F.contentWindow&&e.data==='st-fail'){removeEventListener('message',bad);if(fr===F)kill()}},to=setTimeout(()=>no({code:'frame'}),15000);const h=e=>{if(e.source!==F.contentWindow||e.data!=='st-ready')return;removeEventListener('message',h);clearTimeout(to);const c=new MessageChannel;port=c.port1;port.onmessage=m=>{const{i,r,e}=m.data;const w=wait.get(i);wait.delete(i);e?w?.[1]({code:'run',m:e}):w?.[0](r)};F.contentWindow.postMessage(run,'*',[c.port2]);ok()};addEventListener('message',h);addEventListener('message',bad);document.body.append(fr)});
const raw=async f=>{const b=await T('readonly',s=>s.get(key(f)));if(!b)throw{code:'missing',f:f.k};return b.arrayBuffer()};
window.ST={SETS,RUN,cfg,vfile,call,kill,has,
 files:(set,run,v)=>[...RUN[run],...cfg,vfile(v),...SETS[set]],
 size:F=>F.reduce((a,f)=>a+f.s,0),
 async ready(F){for(const f of F)if(!await has(f))return false;return true},
 async get(F,say,sig){try{await navigator.storage?.persist?.()}catch{}const A=this.size(F);let g=0;for(const f of F)await pull(f,k=>{g+=k;say?.(Math.max(0,Math.min(1,g/A)))},sig)},
 async start(set,run,v,opt={}){kill();await frame(run);const[o,w]=RUN[run];await call('boot',{ort:await raw(o),wasm:await raw(w),cfg:await raw(cfg[0]),idx:await raw(cfg[1]),gpu:run==='gpu'});await call('voice',{v,b:await raw(vfile(v))});const t={};for(const f of SETS[set])t[f.k]=Math.round(await call('load',{k:f.k,b:await raw(f),...opt}));return t},
 async voice(v){await pull(vfile(v),()=>{});await call('voice',{v,b:await raw(vfile(v))})},
 say:o=>call('say',o),
 async clear(){kill();await T('readwrite',s=>s.clear())}};

// ---------- الكلام: كل رمز ورقم ينكتب مثل ما ينقال ----------
const LT={A:'إيه',B:'بي',C:'سي',D:'دي',E:'إي',F:'إف',G:'جي',H:'إتش',I:'آي',J:'جيه',K:'كيه',L:'إل',M:'إم',N:'إن',O:'أو',P:'بي',Q:'كيو',R:'آر',S:'إس',T:'تي',U:'يو',V:'في',W:'دبليو',X:'إكس',Y:'واي',Z:'زد'};
const ED=['زيرو','وَن','تو','ثري','فور','فايف','سِكس','سِڤن','إيت','ناين'];
const U1=['صفر','واحد','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'],U10=['','','عشرين','ثلاثين','أربعين','خمسين','ستين','سبعين','ثمانين','تسعين'],U100=['','مية','ميتين','ثلاثمية','أربعمية','خمسمية','ستمية','سبعمية','ثمانمية','تسعمية'];
const num=n=>n<20?U1[n]:n<100?(n%10?U1[n%10]+' و':'')+U10[n/10|0]:n<1000?U100[n/100|0]+(n%100?' و'+num(n%100):''):n<1e6?(n<2000?'ألف':n<3000?'ألفين':(n/1000|0)<11?num(n/1000|0)+' آلاف':num(n/1000|0)+' ألف')+(n%1000?' و'+num(n%1000):''):[...String(n)].map(d=>U1[d]).join(' ');
const spell=w=>[...w].map(c=>/\d/.test(c)?ED[c]:LT[c.toUpperCase()]||c).join(' ');
const norm=t=>{t=String(t).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));if(!/[\u0600-\u06ff]/.test(t))return t;
 t=t.replace(/([A-Za-z\d)])(\d?)([⁺+])(?![\dA-Za-z])/g,'$1$2 موجب').replace(/([A-Za-z\d)])⁻/g,'$1 سالب');
 const W=/[A-Za-z]{3,}/,sp=(w,b,a)=>{if(/^([A-Z][a-z]?\d*)+$/.test(w)&&/\d/.test(w))return 1;if(/^[A-Z]{2,5}s?$/.test(w)||/^[a-z]{1,2}(RNA|DNA|AMP|ATP)$/.test(w)||w==='pH')return 1;if(/^([A-Z][a-z]?){2,4}$/.test(w)&&w.length<=5&&/[A-Z].*[A-Z]/.test(w))return 1;if(w.length===1)return!(/^[aI]$/.test(w)&&(W.test(b)||W.test(a)));return/^[A-Z][a-z]$/.test(w)&&!W.test(b)&&!W.test(a)};
 t=t.replace(/[A-Za-z][A-Za-z\d]*/g,(w,i,s)=>{const b=(/[A-Za-z]+[ .-]{1,2}$/.exec(s.slice(0,i))||[''])[0],a=(/^[ .-]{1,2}[A-Za-z]+/.exec(s.slice(i+w.length))||[''])[0];return sp(w,b,a)?' '+spell(w.replace(/(?<=[A-Z]{2})s$/,''))+' ':w});
 return t.replace(/(\d+)[.,](\d+)/g,(_,a,b)=>num(+a)+' فاصلة '+(b[0]==='0'?[...b].map(d=>U1[d]).join(' '):num(+b))).replace(/\d+/g,d=>' '+num(+d)+' ').replace(/(^|[^\u0600-\u06ff])(ال|لل|بال|وال)?جلد(?![\u0600-\u06ff\u064b-\u0652])/g,'$1$2جِلْد').replace(/أكسجين/g,'أُكسِجين').replace(/ـ/g,'').replace(/\s+/g,' ').replace(/ ([.،,؛!?؟:])/g,'$1').trim()};
// جمل قصيرة: النموذج يقرأها أوضح
const cut=t=>{const O=[];let c='';for(const p of t.split(/(?<=[.!?؟؛])\s+/).flatMap(x=>x.length>230?x.split(/(?<=[،,:])\s+/):[x])){if(c&&(c+' '+p).length>230){O.push(c);c=p}else c=c?c+' '+p:p}if(c)O.push(c);return O};
// ---------- صوت الموقع: التثبيت والتشغيل ----------
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
const VO={M1:'رجل',M2:'رجل ثاني',M3:'رجل ثالث',M4:'رجل رابع',M5:'رجل خامس',F1:'امرأة',F2:'امرأة ثانية',F3:'امرأة ثالثة',F4:'امرأة رابعة',F5:'امرأة خامسة'};
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1,PH=IOS||/Android|Mobile|HarmonyOS/i.test(navigator.userAgent);
// نفس الملفات تشتغل على كرت الشاشة وعلى المعالج. الباقي احتياط لو اختفى الأول من مصدره
const ORD=PH?['cpu','alt']:['cpu','alt','full'];
let live='',boot=null,loaded=new Set,idle,rate=0;
const info=()=>{try{return JSON.parse(LS('az-st')||'null')}catch{return null}};
const vox=()=>{const v=typeof core!=='undefined'&&core?.set?.vo;return VO[v]?v:'M1'};
const pick=async()=>{if(LS('az-sx')==='gpu'||IOS||!navigator.gpu)return'cpu';try{const a=await navigator.gpu.requestAdapter();return a&&!a.info?.isFallbackAdapter?'gpu':'cpu'}catch{return'cpu'}};
// لو طاحت الصفحة وقت تشغيل الرسوميات، المرة الجاية نشتغل على المعالج
{const b=LS('az-sb');if(b){LS('az-sb',null);if(b==='gpu')LS('az-sx','gpu');else LS('az-sx','off')}}
const up=()=>boot??=(async()=>{const I=info();if(!I)throw{code:'missing'};let run=I.run;if(run==='gpu'&&LS('az-sx')==='gpu')run='gpuc';const v=vox();for(;;)try{LS('az-sb',run==='gpu'?'gpu':'cpu');kill();await frame(run==='gpu'?'gpu':'w');const[o,w]=RUN[I.run];await call('boot',{ort:await raw(o),wasm:await raw(w),cfg:await raw(cfg[0]),idx:await raw(cfg[1]),gpu:run==='gpu'});loaded=new Set;for(const f of SETS[I.set])await call('load',{k:f.k,b:await raw(f),lean:PH&&run!=='gpu'?1:0});await voice(v);await call('say',{t:'هلا.',v,n:1});live=run;LS('az-sb',null);return}catch(e){LS('az-sb',null);kill();if(e?.code==='missing'){LS('az-st',null);throw e}if(run==='gpu'){console.warn('st gpu',e?.m||e?.code||e);LS('az-sx','gpu');run='gpuc';continue}throw e}})().catch(e=>{boot=null;live='';throw e});
const voice=async v=>{if(loaded.has(v))return;await pull(vfile(v),()=>{});await call('voice',{v,b:await raw(vfile(v))});loaded.add(v)};
const rest=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(!wait.size){kill();boot=null;live=''}},PH?90e3:6e5)};
async function speak(t){for(let a=0;;a++)try{clearTimeout(idle);await up();const v=vox();await voice(v);const ar=/[\u0600-\u06ff]/.test(t),P=[];let sr=44100;const a0=performance.now();for(const x of cut(norm(t))){const o=await call('say',{t:x,v,l:ar?'ar':'en',n:live==='gpu'?10:PH?5:6});sr=o.sr;P.push(o.pcm)}const g=.22*sr|0,N=P.reduce((q,p)=>q+p.length,0)+g*(P.length-1),f=new Float32Array(N);let p=0;for(const x of P){f.set(x,p);p+=x.length+g}rate=(performance.now()-a0)/1000/(N/sr);rest();return{f,sr}}catch(e){boot=null;live='';kill();if(a||e?.code==='missing')throw e}}
let asked=false;
window.Own={VO,norm,cut,speak,cur:vox,
 ok:()=>!!info()&&LS('az-sx')!=='off',able:()=>!window.claude&&location.protocol==='https:'&&!!window.WebAssembly&&!!window.indexedDB&&LS('az-sx')!=='off',
 get live(){return live},get rate(){return rate},fast:()=>live==='gpu',wake:()=>up().then(rest),warm:()=>{if(info())up().then(rest,()=>{})},info,
 async size(){const r=await pick();return ST.size(ST.files('cpu',r,vox()))},
 async install(say,sig){const run=await pick();let er;for(const set of ORD)try{await ST.get(ST.files(set,run,vox()),say,sig);LS('az-st',JSON.stringify({set,run}));{const F=ST.files(set,run,vox()).map(key);T('readwrite',s=>{const q=s.getAllKeys();q.onsuccess=()=>q.result.forEach(k=>{if(!F.includes(k))s.delete(k)});return q}).catch(()=>{})}if(LS('az-sx')==='off')LS('az-sx',null);return}catch(e){er=e;if(e?.code!=='gone'&&e?.code!=='hash')throw e}throw er},
 async remove(){boot=null;live='';LS('az-st',null);LS('az-sx',null);await ST.clear()},
 // يسأل مرة وحدة قبل التحميل، وبعدها يشتغل على طول
 async ask(force){if(this.ok())return true;if(!this.able()||asked&&!force)return false;asked=true;const mb=Math.round(await this.size()/1e6);return new Promise(ok=>{let C=null,done=false;const d=dlg(`<div class="stack"><h2>صوت الموقع</h2><p>صوت طبيعي ينزل على جهازك مرة وحدة، حوالي ${mb} ميجا. بعدها يشتغل على طول، بدون حد يومي ولا اشتراك ولا مفتاح.</p>${PH?'<p class="sm mut">الأفضل تنزله وأنت على الواي فاي.</p>':''}<div class="barr" id="stb" hidden style="height:.9rem"><i style="width:0"></i></div><p class="sm mut" id="stt" role="status" hidden></p><div class="row"><button class="btn pri" id="stg">نزّل الصوت</button><button class="btn" id="stn">مو الحين</button></div></div>`),q=s=>d.querySelector(s);const fin=v=>{if(done)return;done=true;d.removeEventListener('close',cl);C?.abort();if(d.open)d.close();ok(v)},cl=()=>fin(false);d.addEventListener('close',cl);q('#stn').onclick=()=>fin(false);q('#stg').onclick=async()=>{C=new AbortController;q('#stg').disabled=true;q('#stb').hidden=q('#stt').hidden=false;q('#stt').textContent='يبدأ التحميل…';try{await this.install(p=>{q('#stb i').style.width=p*100+'%';q('#stt').textContent=`${Math.round(p*mb)} من ${mb} ميجا`},C.signal);C=null;q('#stt').textContent='أشغّل الصوت أول مرة…';await up();rest();fin(true)}catch(e){if(done)return;C=null;console.warn('st',e?.code||e,e?.m||'');q('#stt').textContent=e?.code==='full'?'مساحة الجهاز ما تكفي. فضّ شوي مساحة وجرّب.':e?.code==='net'?'النت انقطع. اضغط مرة ثانية ويكمل من وين ما وقف.':'ما قدرت أشغّل الصوت على هذا الجهاز.';q('#stg').disabled=false;q('#stg').textContent='جرّب مرة ثانية'}}})}};
}
