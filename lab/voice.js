// صوت الشرح: صوت طبيعي من قوقل (بمفتاح الطالب المجاني) محفوظ على الجهاز، وإلا أفضل صوت طبيعي في المتصفح
{
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)};
const VS={Charon:'رجل، هادئ وواضح',Achird:'رجل، ودود',Iapetus:'رجل، عميق',Sulafat:'امرأة، دافئة',Vindemiatrix:'امرأة، لطيفة'};
// الكلام المكتوب غير المنطوق: الصيغ والرموز تنكتب بالحروف قبل القراءة
const spoken=t=>{t=String(t).replace(/[«»"“”*_#]/g,'');if(!/[\u0600-\u06ff]/.test(t))return t;t=t.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/(?<![A-Za-z0-9])(\d{1,2})(?=(?:[A-Z][a-z]?\d{0,3})+(?![A-Za-z0-9]))/g,'$1 ').replace(/(?<=[\u0600-\u06ff])ـ\s+(?=[A-Za-z])/g,' ');return t.replace(/\s*(?:→|⟶|->|⇒)\s*/g,' ينتج ').replace(/ \+ | \+(?=\d)/g,' زائد ').replace(/(?<=[\dA-Za-z)]) ?= ?/g,' يساوي ').replace(/ ?× ?/g,' ضرب ').replace(/ ?÷ ?/g,' على ').replace(/(?<=[\dA-Za-z)]) [−-] (?=[\dA-Za-z(])/g,' ناقص ').replace(/%/g,' بالمية ').replace(/الـ\s+/g,'الـ')};
const cur=()=>VS[core.set.vn]?core.set.vn:'Charon';
const clean=t=>spoken(t).replace(/\s+/g,' ').replace(/([^.!؟?،:])$/,'$1.').trim();
// ملف WAV من البيانات الراجعة
function wav(b,mime){if(/wav/.test(mime))return new Blob([b],{type:'audio/wav'});const sr=+(/rate=(\d+)/.exec(mime)?.[1]||24000),h=new ArrayBuffer(44),v=new DataView(h),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');v.setUint32(4,36+b.length,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,b.length,true);return new Blob([h,b],{type:'audio/wav'})}
let ix=[];try{ix=JSON.parse(localStorage.getItem('az-tc')||'[]')}catch{}
const keep=async(k,o)=>{await Store.blob.put(k,o);ix=[k,...ix.filter(x=>x!==k)];for(const d of ix.splice(12))Store.blob.del(d);try{localStorage.setItem('az-tc',JSON.stringify(ix))}catch{}};
let ac=null;const pend=new Map;
const once=(k,f)=>{if(pend.has(k))return pend.get(k);const p=(async()=>{const h=await Store.blob.get(k);if(h?.blob)return h;const o=await f();keep(k,o).catch(()=>{});return o})();pend.set(k,p);p.finally(()=>pend.delete(k)).catch(()=>{});return p};
async function look(r){const blob=wav(r.bytes,r.mime);ac??=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,24000,24000);const a=await ac.decodeAudioData(await blob.arrayBuffer()),f=a.getChannelData(0),w=a.sampleRate*.02|0,E=[];for(let i=0;i+w<=f.length;i+=w){let s=0;for(let j=i;j<i+w;j++)s+=f[j]*f[j];E.push(Math.sqrt(s/w))}const mx=E.reduce((x,y)=>Math.max(x,y),0),S=[];let st=-1,a0=E.findIndex(e=>e>mx*.05),z=E.length-1;while(z>0&&E[z]<=mx*.05)z--;E.forEach((e,i)=>{if(e<mx*.035){if(st<0)st=i}else{if(st>0&&(i-st)*.02>=.22)S.push([st*.02,i*.02]);st=-1}});return{blob,f,sr:a.sampleRate,dur:a.duration,sil:S,a:Math.max(0,a0*.02-.06),z:Math.min(a.duration,z*.02+.12)}}
const vo=t=>cur()+'|'+t;
const make=text=>once('tts_'+hash(vo(text)),async()=>{if(AI.ttsOk())try{const o=await look(await AI.tts(text,cur()));if(AI.fits(text,o.z-o.a))return{blob:o.blob,dur:o.dur,sil:o.sil};console.warn('tts length',o.dur)}catch(e){if(!AI.liveOk())throw e}const o=await look(await AI.live(text,cur()));return{blob:o.blob,dur:o.dur,sil:o.sil}});
// كل مشهد لحاله، اثنين مع بعض، وبعدها تنربط بتسجيل واحد متصل وبداية كل مشهد معروفة بالضبط
const parts=(X,say)=>once('tts_'+hash('L'+vo(X.join('\n\n'))),async()=>{const O=[];let i=0,n=0;const go_=async()=>{while(i<X.length){const k=i++;O[k]=await look(await AI.live(X[k],cur()));say?.(++n,X.length)}};await Promise.all([go_(),go_(),go_()]);const sr=O[0].sr,gap=.34*sr|0,C=O.map(o=>o.f.subarray(o.a*sr|0,o.z*sr|0)),N=C.reduce((a,c)=>a+c.length+gap,0),B=new Int16Array(N),at=[];let p=0;for(const c of C){at.push(p/sr);let m=0;for(const x of c)m=Math.max(m,Math.abs(x));const g=m?Math.min(2.2,.82/m):1;for(let q=0;q<c.length;q++)B[p+q]=Math.max(-1,Math.min(1,c[q]*g))*32767;p+=c.length+gap}return{blob:wav(new Uint8Array(B.buffer),'audio/l16;rate='+sr),dur:N/sr,at:[...at,N/sr]}});
// وين يبدأ كل مشهد داخل التسجيل: أقرب سكتة لمكانه المتوقع
function marks(L,o){const w=L.map(t=>t.replace(/[^\p{L}\p{N}]/gu,'').length+7),T=w.reduce((a,b)=>a+b,0),R=[0];let c=0;for(let i=0;i<L.length-1;i++){c+=w[i];const x=c/T*o.dur,lo=R.at(-1)+.6,z=o.sil.filter(s=>s[1]>lo&&Math.abs((s[0]+s[1])/2-x)<Math.max(1.6,o.dur*.12)).map(s=>[(s[0]+s[1])/2,Math.abs((s[0]+s[1])/2-x)-(s[1]-s[0])*2.2]).sort((a,b)=>a[1]-b[1])[0];R.push(Math.min(o.dur-.3*(L.length-i-1),Math.max(lo,z?z[0]:x)))}return[...R,o.dur]}
const NAT=/natural|online|neural|premium|enhanced|siri|google/i,vs=ar=>(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.toLowerCase().startsWith(ar?'ar':'en')).sort((a,b)=>NAT.test(b.name)-NAT.test(a.name)||/sa$/i.test(b.lang)-/sa$/i.test(a.lang));
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch{}
window.Voice={VS,cur,marks,spoken,
 // gem: صوت قوقل، nat: صوت طبيعي في المتصفح، dev: صوت الجهاز للإنجليزي، rob: عربي بصوت الروبوت القديم وهذا ما نشغّله أبدًا
 mode(t='ا'){const ar=/[\u0600-\u06ff]/.test(t),v=vs(ar);return AI.kind==='gemini'&&(AI.ttsOk()||AI.liveOk())?'gem':v[0]&&NAT.test(v[0].name)?'nat':v[0]?(ar?'rob':'dev'):window.speechSynthesis?'none':''},
 can(t){return['gem','nat','dev'].includes(this.mode(t))},
 why:()=>AI.kind==='gemini'?'صوت قوقل مشغول الحين. كمّل بالقراءة وجرّب بعد شوي.':'هذا المتصفح ما فيه إلا صوت الروبوت، فما شغّلته عشان ما يعلّمك نطق غلط. فعّل صوت قوقل المجاني من صفحة «الأصوات».',
 async scene(L,say){const X=L.map(clean);if(AI.ttsOk())try{const T=X.join('\n\n'),o=await once('tts_'+hash(vo(T)),async()=>{const o=await look(await AI.tts(T,cur()));if(!AI.fits(T,o.dur))throw{code:'length'};return{blob:o.blob,dur:o.dur,sil:o.sil}});return{url:URL.createObjectURL(o.blob),dur:o.dur,at:marks(X,o)}}catch(e){console.warn('tts',e?.code||e);if(!AI.liveOk())throw e}const o=await parts(X,say);return{url:URL.createObjectURL(o.blob),dur:o.dur,at:o.at}},
 async one(t){const o=await make(clean(t));return URL.createObjectURL(o.blob)},
 dev(t){return new Promise((ok,no)=>{const ar=/[\u0600-\u06ff]/.test(t),v=vs(ar)[0];if(ar&&!(v&&NAT.test(v.name))){no({code:'rob'});return}const u=new SpeechSynthesisUtterance(clean(t));speechSynthesis.cancel();u.lang=v?.lang||(ar?'ar-SA':'en-US');if(v)u.voice=v;u.rate=.95;u.onend=ok;u.onerror=e=>/interrupt|cancel/.test(e.error)?ok(1):no({code:'x'});setTimeout(()=>speechSynthesis.speak(u),60)})},
 stop(){try{speechSynthesis.cancel()}catch{}}};
}
