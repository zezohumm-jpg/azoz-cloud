// شاشة الدخول: ما يفتح الموقع إلا بحساب
{
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
const g=$('#gate'),app=$('#app'),chat=$('#chatb');let mode='in',mail='',name='';
const show=v=>{g.hidden=!v;app.hidden=chat.hidden=v};
// متصفحات التطبيقات (انستقرام وغيره) قوقل يمنع الدخول منها
const inApp=/Instagram|FBAN|FBAV|Snapchat|Twitter|TikTok|musical_ly|Line\//i.test(navigator.userAgent);
function draw(done){const up=mode==='up',rs=mode==='reset';
 g.innerHTML=`<div class="gbox"><button class="lnk glng" type="button">${LG.ui==='en'?'<span class="noi">العربية</span>':'English'}</button><div><h1>عزوز × كلاود</h1><p class="mut">${rs?'اكتب إيميلك ويوصلك رابط تغيّر فيه كلمة المرور.':'سؤالك يتحول إلى شرح متحرك. ادخل بحسابك وينحفظ تقدمك على كل أجهزتك.'}</p></div>
 ${rs?'':`<button class="btn gg" id="gg" type="button">${G}<span>الدخول بحساب قوقل</span></button>${inApp?'<p class="sm">إذا قوقل ما اشتغل هنا، افتح الموقع في Safari أو Chrome.</p>':''}<p class="or"><span>أو بالإيميل</span></p>
 <div class="seg"><button class="btn" type="button" data-md="in" aria-pressed="${!up}">عندي حساب</button><button class="btn" type="button" data-md="up" aria-pressed="${up}">حساب جديد</button></div>`}
 <form class="stack" id="gf" style="gap:.7rem">${up?`<label class="fld">اسمك<input class="in" id="gn" autocomplete="name" maxlength="60" required value="${esc(name)}"></label>`:''}<label class="fld">الإيميل<input class="in" id="gm" type="email" inputmode="email" autocomplete="${up?'email':'username'}" dir="ltr" required value="${esc(mail)}"></label>${rs?'':`<label class="fld">كلمة المرور<input class="in" id="gp" type="password" autocomplete="${up?'new-password':'current-password'}" dir="ltr" ${up?'minlength="8"':''} required></label>${up?'<p class="sm mut">8 خانات أو أكثر.</p>':''}`}
 <button class="btn pri big" id="gb">${rs?'أرسل الرابط':up?'سجل وادخل':'دخول'}</button><p id="ge" role="alert" hidden></p></form>
 ${rs?'<button class="lnk" type="button" data-md="in">رجوع للدخول</button>':up?'':'<button class="lnk" type="button" data-md="reset">نسيت كلمة المرور؟</button>'}
 <p class="sm mut">صاحب الموقع يشوف اسمك وإيميلك وعدد مرات دخولك.</p></div>`;
 $('.glng',g).onclick=()=>LG.ui_(LG.ui==='en'?'ar':'en');
 const er=(t,ok)=>{const e=$('#ge');e.hidden=!t;e.textContent=t||'';e.className=ok?'ok':''},keep=()=>{mail=$('#gm')?.value.trim()||mail;name=$('#gn')?.value.trim()||name};
 const run=async f=>{er('');$$('button',g).forEach(b=>b.disabled=true);try{await f()}catch(e){er(e.ar||'ما تم الدخول. جرب مرة ثانية.')}finally{$$('button',g).forEach(b=>b.disabled=false)}};
 $$('[data-md]',g).forEach(b=>b.onclick=()=>{keep();mode=b.dataset.md;draw(done)});
 if($('#gg'))$('#gg').onclick=()=>run(async()=>{await Acct.login();done()});
 $('#gf').onsubmit=e=>{e.preventDefault();keep();const p=$('#gp')?.value;run(async()=>{if(rs){await Acct.reset(mail);er('إذا الإيميل مسجل عندنا، بيوصلك الرابط خلال دقايق. شوف مجلد الرسايل غير المرغوبة بعد.',1);return}if(up){if(!name)throw{ar:'اكتب اسمك أول.'};await Acct.signUp(name,mail,p)}else await Acct.signIn(mail,p);done()})}}
window.Gate={async open(){if(!Acct.on)return;show(true);g.innerHTML='<p class="boot">أفتح موقعك…</p>';await Acct.ready;
 // بدون إنترنت: اللي سبق ودخل من هذا الجهاز يكمل على نسخته
 let known='';try{known=localStorage.getItem('az-uid')||''}catch{}
 if(!Acct.user&&!(known&&!Acct.net))await new Promise(r=>draw(r));
 if(Acct.user)await Acct.own();show(false)}};
}
