// صوت الشرح: صوت طبيعي من قوقل (بمفتاح الطالب المجاني) محفوظ على الجهاز، وإلا أفضل صوت طبيعي في المتصفح
{
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)};
const VS={Charon:'رجل، هادئ وواضح',Achird:'رجل، ودود',Iapetus:'رجل، عميق',Sulafat:'امرأة، دافئة',Vindemiatrix:'امرأة، لطيفة'};
const cur=()=>VS[core.set.vn]?core.set.vn:'Charon';
const clean=t=>String(t).replace(/[«»"“”]/g,'').replace(/\s+/g,' ').replace(/([^.!؟?،:])$/,'$1.').trim();
// ملف WAV من البيانات الراجعة
function wav(b,mime){if(/wav/.test(mime))return new Blob([b],{type:'audio/wav'});const sr=+(/rate=(\d+)/.exec(mime)?.[1]||24000),h=new ArrayBuffer(44),v=new DataView(h),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');v.setUint32(4,36+b.length,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,b.length,true);return new Blob([h,b],{type:'audio/wav'})}
let ix=[];try{ix=JSON.parse(localStorage.getItem('az-tc')||'[]')}catch{}
const keep=async(k,o)=>{await Store.blob.put(k,o);ix=[k,...ix.filter(x=>x!==k)];for(const d of ix.splice(40))Store.blob.del(d);try{localStorage.setItem('az-tc',JSON.stringify(ix))}catch{}};
let ac=null;const pend=new Map;
async function make(text){const k='tts_'+hash(cur()+'|'+text);if(pend.has(k))return pend.get(k);const p=(async()=>{const h=await Store.blob.get(k);if(h?.blob)return h;const r=await AI.tts(text,cur()),blob=wav(r.bytes,r.mime);ac??=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,24000,24000);const a=await ac.decodeAudioData(await blob.arrayBuffer()),f=a.getChannelData(0),w=a.sampleRate*.02|0,E=[];for(let i=0;i+w<=f.length;i+=w){let s=0;for(let j=i;j<i+w;j++)s+=f[j]*f[j];E.push(Math.sqrt(s/w))}const mx=E.reduce((x,y)=>Math.max(x,y),0),S=[];let st=-1;E.forEach((e,i)=>{if(e<mx*.035){if(st<0)st=i}else{if(st>0&&(i-st)*.02>=.22)S.push([st*.02,i*.02]);st=-1}});const o={blob,dur:a.duration,sil:S};keep(k,o).catch(()=>{});return o})();pend.set(k,p);try{return await p}finally{pend.delete(k)}}
// وين يبدأ كل مشهد داخل التسجيل: أقرب سكتة لمكانه المتوقع
function marks(L,o){const w=L.map(t=>t.replace(/[^\p{L}\p{N}]/gu,'').length+7),T=w.reduce((a,b)=>a+b,0),R=[0];let c=0;for(let i=0;i<L.length-1;i++){c+=w[i];const x=c/T*o.dur,lo=R.at(-1)+.6,z=o.sil.filter(s=>s[1]>lo&&Math.abs((s[0]+s[1])/2-x)<Math.max(1.6,o.dur*.12)).map(s=>[(s[0]+s[1])/2,Math.abs((s[0]+s[1])/2-x)-(s[1]-s[0])*2.2]).sort((a,b)=>a[1]-b[1])[0];R.push(Math.min(o.dur-.3*(L.length-i-1),Math.max(lo,z?z[0]:x)))}return[...R,o.dur]}
const NAT=/natural|online|neural|premium|enhanced|siri|google/i,vs=ar=>(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.toLowerCase().startsWith(ar?'ar':'en')).sort((a,b)=>NAT.test(b.name)-NAT.test(a.name)||/sa$/i.test(b.lang)-/sa$/i.test(a.lang));
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch{}
window.Voice={VS,cur,marks,
 // gem: صوت قوقل، nat: صوت طبيعي في المتصفح، dev: صوت الجهاز القديم
 mode(t='ا'){const ar=/[\u0600-\u06ff]/.test(t),v=vs(ar);return AI.kind==='gemini'&&AI.ttsOk()?'gem':v[0]&&NAT.test(v[0].name)?'nat':v[0]?'dev':window.speechSynthesis?'none':''},
 async scene(L){const X=L.map(clean),o=await make(X.join('\n\n'));return{url:URL.createObjectURL(o.blob),dur:o.dur,at:marks(X,o)}},
 async one(t){const o=await make(clean(t));return URL.createObjectURL(o.blob)},
 dev(t){return new Promise((ok,no)=>{const ar=/[\u0600-\u06ff]/.test(t),v=vs(ar)[0],u=new SpeechSynthesisUtterance(clean(t));speechSynthesis.cancel();u.lang=ar?'ar-SA':'en-US';if(v)u.voice=v;u.rate=.95;u.onend=ok;u.onerror=e=>/interrupt|cancel/.test(e.error)?ok(1):no({code:'x'});setTimeout(()=>speechSynthesis.speak(u),60)})},
 stop(){try{speechSynthesis.cancel()}catch{}},
 // ما فيه صوت طبيعي: نخيّر الطالب بدل ما نزعجه بصوت الروبوت
 ask(ok){dlg(`<div class="stack"><h2>الصوت الطبيعي</h2><p>المتصفح هذا ما فيه إلا صوت الجهاز القديم اللي يشبه الروبوت. عشان تسمع صوت إنسان طبيعي:</p><button class="btn pri" id="v1">فعّل صوت قوقل المجاني</button><p class="sm">نفس مفتاح Gemini المجاني حق المساعد. مرة وحدة وبس.</p><p>أو افتح الموقع من متصفح Microsoft Edge، فيه أصوات عربية طبيعية بدون مفتاح.</p>${this.mode()==='dev'?'<button class="btn" id="v2">شغّل صوت الجهاز وخلاص</button>':''}<button class="btn" data-x>إغلاق</button></div>`,d=>{$('#v1',d).onclick=()=>{d.close();keyDlg('عشان تسمع الشرح بصوت طبيعي:')};if($('#v2',d))$('#v2',d).onclick=()=>{core.set.dv=1;save();d.close();ok()}})}};
}
