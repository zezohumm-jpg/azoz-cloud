// ينبّه إذا نزل تحديث والصفحة مفتوحة على نسخة قديمة. ما يحدّث لحاله أبدًا
{
let last=0,late=0,shown='';
async function check(){if(!window.AZ_B||document.hidden||Date.now()-last<45000)return;last=Date.now();try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();if(j&&typeof j.b==='string'&&j.b!==window.AZ_B)show(j)}catch{}}
function show(j){if(Date.now()<late&&shown===j.b||$('#upd'))return;shown=j.b;const e=document.createElement('div');e.id='upd';e.setAttribute('role','status');e.innerHTML=`<div><b>نزل تحديث جديد${Owner.is&&j.v&&j.v!==VER?` (النسخة ${esc(String(j.v))})`:''}</b>${Owner.is&&j.n?`<span>${esc(String(j.n).slice(0,160))}</span>`:''}</div><div class="row"><button class="btn pri" id="upy">حدّث الآن</button><button class="btn" id="upn">بعدين</button></div>`;$('#top').after(e);
 $('#upn').onclick=()=>{late=Date.now()+30*60000;e.remove()};$('#upy').onclick=async()=>{const b=$('#upy');b.disabled=true;b.textContent='أحفظ شغلك وأحدّث…';try{await Promise.race([Store.flush(),new Promise(r=>setTimeout(r,5000))])}catch{}try{sessionStorage.setItem('az-upd',String(j.n||' '))}catch{}try{await Promise.race([navigator.serviceWorker?.getRegistration().then(r=>r?.update()),new Promise(r=>setTimeout(r,4000))])}catch{}location.replace(location.pathname+'?u='+encodeURIComponent(j.b)+location.hash)}}
window.Upd={check:()=>{last=0;return check()}};
setTimeout(check,15000);setInterval(check,5*60000);document.addEventListener('visibilitychange',check);addEventListener('focus',check);addEventListener('online',check);
try{const n=sessionStorage.getItem('az-upd');if(n!=null){sessionStorage.removeItem('az-upd');setTimeout(()=>toast(Owner.is?`تحدّث الموقع للنسخة ${VER}${n.trim()?`: ${n}`:''}`:'تحدّث الموقع.',6000),2500)}}catch{}
}
