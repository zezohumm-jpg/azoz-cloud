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
async function pull(f,tick){const got=await T('readonly',s=>s.get(key(f)));if(got){tick(f.s);return}const r=await fetch(f.u,{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw{code:'net',f:f.k,s:r.status};const rd=r.body.getReader(),A=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;A.push(value);n+=value.length;tick(value.length)}const b=new Uint8Array(n);let p=0;for(const a of A){b.set(a,p);p+=a.length}if(f.h){const d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(d!==f.h)throw{code:'hash',f:f.k}}await T('readwrite',s=>s.put(new Blob([b]),key(f)))}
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
 async get(F,say){try{await navigator.storage?.persist?.()}catch{}const A=this.size(F);let g=0;for(const f of F)await pull(f,k=>{g+=k;say?.(Math.min(1,g/A))})},
 async start(set,run,v,opt={}){kill();await frame(run);const[o,w]=RUN[run];await call('boot',{ort:await raw(o),wasm:await raw(w),cfg:await raw(cfg[0]),idx:await raw(cfg[1]),gpu:run==='gpu'});await call('voice',{v,b:await raw(vfile(v))});const t={};for(const f of SETS[set])t[f.k]=Math.round(await call('load',{k:f.k,b:await raw(f),...opt}));return t},
 async voice(v){await pull(vfile(v),()=>{});await call('voice',{v,b:await raw(vfile(v))})},
 say:o=>call('say',o),
 async clear(){kill();await T('readwrite',s=>s.clear())}};
}
