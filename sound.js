// محرك أصوات الطبيعة ونقرات الواجهة، كله مولّد بالكود (بدون ملفات)
{
let ac,master,rev,N={};const R=(a,b)=>a+Math.random()*(b-a),on={},vols={};let mv=.7,cv=.5;
function buf(kind,ctx){const L=ctx.sampleRate*7,b=ctx.createBuffer(2,L,ctx.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let a=0,p0=0,p1=0,p2=0;for(let i=0;i<L;i++){const w=Math.random()*2-1;if(kind==='white')d[i]=w*.5;else if(kind==='pink'){p0=.99765*p0+w*.099046;p1=.963*p1+w*.2965164;p2=.57*p2+w*1.0526913;d[i]=(p0+p1+p2+w*.1848)*.11}else{a=(a+.02*w)/1.02;d[i]=a*3.2}}const F=4000;for(let i=0;i<F;i++){const k=i/F;d[i]=d[i]*k+d[L-F+i]*(1-k)}}return b}
function init(ctx){N={};for(const k of['white','pink','brown'])N[k]=buf(k,ctx);const L=ctx.sampleRate*2.2,ir=ctx.createBuffer(2,L,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3.2*.5}rev=ctx.createConvolver();rev.buffer=ir;rev.connect(master)}
function ctx(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=mv;const cp=ac.createDynamicsCompressor();master.connect(cp);cp.connect(ac.destination);init(ac)}if(ac.state==='suspended')ac.resume();return ac}
const flt=(c,t,f,q=.7)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b},gn=(c,v)=>{const g=c.createGain();g.gain.value=v;return g};
const chain=(...a)=>{for(let i=0;i<a.length-1;i++)a[i].connect(a[i+1]);return a.at(-1)};
function loop(c,out,kind,g,...f){const s=c.createBufferSource();s.buffer=N[kind];s.loop=true;s.loopEnd=7-4000/c.sampleRate;const G=gn(c,g);chain(s,...f,G,out);s.start(0,Math.random()*5);return{s,G,f}}
function lfo(c,param,rate,depth,st){const o=c.createOscillator(),g=gn(c,depth);o.frequency.value=rate;o.connect(g);g.connect(param);o.start();st.push(o)}
// أحداث عشوائية تُجدول مسبقًا
function events(c,rate,fn){return{next:c.currentTime+.05,run(to){while(this.next<to){fn(this.next);this.next+=typeof rate==='function'?rate():-Math.log(1-Math.random())/rate}}}}
function tick(c,out,t,f,q,len,g){const s=c.createBufferSource();s.buffer=N.white;const b=flt(c,'bandpass',f,q),e=gn(c,0),p=c.createStereoPanner();p.pan.value=R(-.9,.9);e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.0001,t+len);chain(s,b,e,p,out);s.start(t,R(0,6),len+.02)}
function tone(c,out,t,pts,g,len,{type='sine',pan=R(-.8,.8),fm,wet=0,at=.012}={}){const o=c.createOscillator(),e=gn(c,0),p=c.createStereoPanner();o.type=type;p.pan.value=pan;o.frequency.setValueAtTime(pts[0],t);pts.slice(1).forEach((f,i)=>o.frequency.linearRampToValueAtTime(f,t+len*(i+1)/(pts.length-1)));e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+Math.min(at,len*.3));e.gain.setValueAtTime(g,t+len*.55);e.gain.linearRampToValueAtTime(0,t+len);if(fm){const m=c.createOscillator(),mg=gn(c,fm[1]);m.frequency.value=fm[0];m.connect(mg);mg.connect(o.frequency);m.start(t);m.stop(t+len+.02)}chain(o,e,p,out);if(wet&&rev&&!c.length){const w=gn(c,wet);p.connect(w);w.connect(rev)}o.start(t);o.stop(t+len+.03)}
const bubble=(c,out,t,lo,hi,g)=>{const f=R(lo,hi),l=R(.03,.09);tone(c,out,t,[f,f*R(1.15,1.6)],g*R(.3,1),l,{at:.004})};
const thunder=(c,out,t)=>{const s=c.createBufferSource();s.buffer=N.brown;const f=flt(c,'lowpass',R(500,1100)),e=gn(c,0),L=R(4,7);f.frequency.setValueAtTime(f.frequency.value,t);f.frequency.exponentialRampToValueAtTime(70,t+L);e.gain.setValueAtTime(0,t);let q=t+.03;e.gain.linearRampToValueAtTime(R(1.2,2.2),q);while(q<t+L-.6){q+=R(.12,.5);e.gain.linearRampToValueAtTime(R(.2,1.5)*(1-(q-t)/L)**1.3,q)}e.gain.linearRampToValueAtTime(0,t+L);chain(s,f,e,out);s.start(t,R(0,2));s.stop(t+L)};
const BIRDS=[(c,o,t,p)=>{let n=5+Math.random()*7|0,f=R(3000,4200);for(let i=0;i<n;i++)tone(c,o,t+i*.085,[f*1.25,f*.85,f*1.1],.07,.065,{pan:p,wet:.5})},
 (c,o,t,p)=>{const f=R(2300,2900);tone(c,o,t,[f,f*1.18,f*1.12],.07,.32,{pan:p,wet:.6});tone(c,o,t+.42,[f*.84,f*.78],.07,.45,{pan:p,wet:.6})},
 (c,o,t,p)=>{const f=R(3600,5200);tone(c,o,t,[f,f*.8,f*1.12,f*.9],.05,R(.5,1),{pan:p,fm:[R(24,40),R(300,650)],wet:.5})},
 (c,o,t,p)=>{let f=R(4200,5400);for(let i=0;i<6;i++){tone(c,o,t+i*.13+i*i*.004,[f,f*.72],.055,.09,{pan:p,wet:.5});f*=.94}},
 (c,o,t,p)=>{const f=R(520,600);[0,.38,.62].forEach((d,i)=>tone(c,o,t+d,[f*.92,f,f*.93],.055,i===1?.18:.34,{pan:p,wet:.4,at:.05}))},
 (c,o,t,p)=>{const f=R(1800,2300);for(let i=0;i<3;i++){tone(c,o,t+i*.5,[f,f*1.5,f*1.3],.06,.16,{pan:p,wet:.6});tone(c,o,t+i*.5+.18,[f*1.7,f*1.2],.05,.14,{pan:p,wet:.6})}}];
const flock=(c,o,r)=>events(c,r,t=>BIRDS[Math.random()*BIRDS.length|0](c,o,t,R(-.95,.95)));
const gull=(c,o,t)=>{const p=R(-.8,.8);for(let i=0;i<(2+Math.random()*3|0);i++)tone(c,o,t+i*.42,[900,1450,1150,820],.045,.34,{type:'sawtooth',pan:p,wet:.4,at:.05})};
function surf(c,o,st,g,per,k){const a=loop(c,o,'pink',0,flt(c,'lowpass',1400)),b=loop(c,o,'white',0,flt(c,'highpass',1800)),d=loop(c,o,'brown',g*.35,flt(c,'lowpass',240));st.push(a.s,b.s,d.s);return events(c,()=>per*R(.8,1.25),t=>{const A=R(.75,1)*g,L=per*.42;for(const[x,m,h]of[[a.G.gain,.9,0],[b.G.gain,.22*k,.5]]){x.cancelScheduledValues(t);x.setTargetAtTime(A*m,t+h,L*.32);x.setTargetAtTime(A*m*.10,t+h+L,per*.17)}})}
const KIND={
rain:{ar:'مطر',v:{light:['مطر خفيف',(c,o,s)=>{s.push(loop(c,o,'white',.12,flt(c,'highpass',2600)).s);return[events(c,26,t=>tick(c,o,t,R(2200,7000),5,R(.008,.03),R(.15,.8)))]}],
 heavy:['مطر غزير',(c,o,s)=>{s.push(loop(c,o,'pink',.62,flt(c,'highpass',420)).s,loop(c,o,'white',.17,flt(c,'highpass',3200)).s);return[events(c,70,t=>tick(c,o,t,R(900,5000),3,R(.01,.04),R(.06,.3)))]}],
 storm:['مطر ورعد',(c,o,s)=>{s.push(loop(c,o,'pink',.5,flt(c,'highpass',350)).s,loop(c,o,'white',.12,flt(c,'highpass',3000)).s);const e=events(c,()=>R(8,17),t=>thunder(c,o,t));e.next=c.currentTime+1;return[events(c,55,t=>tick(c,o,t,R(900,5000),3,R(.01,.04),R(.06,.3))),e]}],
 glass:['مطر على الشباك',(c,o,s)=>{s.push(loop(c,o,'pink',.28,flt(c,'lowpass',620)).s);return[events(c,16,t=>{tick(c,o,t,R(700,1900),14,R(.03,.08),R(.5,1.6))})]}]}},
fall:{ar:'شلال',v:{near:['شلال قريب',(c,o,s)=>{const a=loop(c,o,'brown',.8,flt(c,'lowpass',900)),b=loop(c,o,'white',.30,flt(c,'bandpass',1900,.4));lfo(c,b.G.gain,.17,.05,s);s.push(a.s,b.s);return[]}],
 far:['شلال بعيد',(c,o,s)=>{const a=loop(c,o,'brown',1.1,flt(c,'lowpass',420));lfo(c,a.G.gain,.1,.15,s);s.push(a.s,loop(c,o,'pink',.12,flt(c,'lowpass',1100)).s);return[]}],
 cave:['شلال في كهف',(c,o,s)=>{s.push(loop(c,o,'brown',.8,flt(c,'bandpass',300,1.4)).s);return[events(c,2.2,t=>tone(c,o,t,[R(700,1500),R(600,900)],.14,.12,{wet:1.2,at:.003}))]}]}},
river:{ar:'نهر',v:{brook:['جدول هادئ',(c,o,s)=>{s.push(loop(c,o,'pink',.07,flt(c,'bandpass',900,.8)).s);return[events(c,30,t=>bubble(c,o,t,380,1300,.10)),events(c,5,t=>bubble(c,o,t,220,480,.16))]}],
 fast:['نهر سريع',(c,o,s)=>{const a=loop(c,o,'pink',.34,flt(c,'bandpass',750,.5));lfo(c,a.f[0].frequency,.23,180,s);s.push(a.s);return[events(c,52,t=>bubble(c,o,t,300,1500,.10))]}],
 birds:['نهر وعصافير',(c,o,s)=>{s.push(loop(c,o,'pink',.07,flt(c,'bandpass',900,.8)).s);return[events(c,28,t=>bubble(c,o,t,380,1300,.09)),flock(c,o,.45)]}]}},
forest:{ar:'غابة',v:{birds:['عصافير الصباح',(c,o,s)=>{const a=loop(c,o,'pink',.05,flt(c,'highpass',1700));lfo(c,a.G.gain,.09,.03,s);s.push(a.s);return[flock(c,o,1.15)]}],
 leaves:['أوراق شجر وريح',(c,o,s)=>{const a=loop(c,o,'pink',.17,flt(c,'highpass',1500)),b=loop(c,o,'pink',.22,flt(c,'lowpass',420));lfo(c,a.G.gain,.11,.12,s);lfo(c,a.G.gain,.29,.05,s);lfo(c,b.G.gain,.08,.13,s);s.push(a.s,b.s);return[events(c,9,t=>tick(c,o,t,R(2500,6500),2,R(.03,.12),R(.02,.09))),flock(c,o,.12)]}],
 night:['ليل الغابة',(c,o,s)=>{s.push(loop(c,o,'pink',.04,flt(c,'lowpass',700)).s);const cr=(f,p,g,r)=>events(c,()=>r*R(.9,1.3),t=>{for(let i=0;i<4;i++)tone(c,o,t+i*.045,[f,f*1.01],g,.03,{pan:p,at:.004})});return[cr(4300,-.7,.07,.55),cr(4750,.6,.06,.72),cr(3900,.1,.045,.95),events(c,()=>R(7,15),t=>{[0,.55,.8].forEach((d,i)=>tone(c,o,t+d,[380,400,360],.09,i?.22:.42,{wet:.9,at:.06}))})]}]}},
ocean:{ar:'محيط',v:{calm:['موج هادئ',(c,o,s)=>[surf(c,o,s,.5,9,.7)]],big:['موج قوي',(c,o,s)=>[surf(c,o,s,.95,6.5,1.4),surf(c,o,s,.5,9.7,1)]],gulls:['شاطئ ونوارس',(c,o,s)=>[surf(c,o,s,.55,8,1),events(c,()=>R(4,11),t=>gull(c,o,t))]]}},
wind:{ar:'ريح',v:{soft:['نسيم',(c,o,s)=>{const a=loop(c,o,'pink',.35,flt(c,'bandpass',420,.9));lfo(c,a.f[0].frequency,.07,170,s);lfo(c,a.G.gain,.13,.16,s);s.push(a.s);return[]}],howl:['ريح قوية',(c,o,s)=>{for(const[f,q,r]of[[520,9,.09],[780,12,.13],[300,3,.06]]){const a=loop(c,o,'pink',.55,flt(c,'bandpass',f,q));lfo(c,a.f[0].frequency,r,f*.35,s);lfo(c,a.G.gain,r*1.7,.3,s);s.push(a.s)}return[]}]}},
fire:{ar:'نار',v:{hearth:['موقد',(c,o,s)=>{const a=loop(c,o,'brown',.35,flt(c,'lowpass',260));lfo(c,a.G.gain,.5,.09,s);s.push(a.s);return[events(c,9,t=>tick(c,o,t,R(900,4500),2.5,R(.004,.02),R(.2,1.1))),events(c,.7,t=>tick(c,o,t,R(400,900),2,.05,1.4))]}],camp:['نار مخيم وليل',(c,o,s)=>[...KIND.fire.v.hearth[1](c,o,s),...KIND.forest.v.night[1](c,o,s)]]}}};
const MIX={after:['غابة بعد المطر',{rain:['light',.45],forest:['birds',.7],river:['brook',.35]}],storm:['عاصفة وموقد',{rain:['storm',.7],fire:['hearth',.7],wind:['soft',.4]}],beach:['مخيم على الشاطئ',{ocean:['calm',.7],fire:['hearth',.5],wind:['soft',.3]}],valley:['وادي وشلال',{fall:['far',.6],forest:['birds',.6],wind:['soft',.3]}]};
let timer;
function pump(){const t=ac.currentTime+1.8;for(const k in on)for(const e of on[k].ev)e.run(t)}
function play(k,vr,v=vols[k]??.6){const c=ctx();stop(k);const g=gn(c,0);g.connect(master);const st=[];const ev=KIND[k].v[vr][1](c,g,st);g.gain.setTargetAtTime(v,c.currentTime,.5);vols[k]=v;on[k]={vr,g,st,ev};pump();clearInterval(timer);timer=setInterval(pump,500)}
function stop(k){const o=on[k];if(!o)return;delete on[k];o.g.gain.cancelScheduledValues(ac.currentTime);o.g.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>{o.st.forEach(s=>{try{s.stop()}catch{}});o.g.disconnect()},1500);if(!Object.keys(on).length)clearInterval(timer)}
const T={basic:'drop',ocean:'bubble',forest:'wood',moon:'wood',desert:'wood',lavender:'chime',sunset:'marimba'};
function click(kind){if(!cv||kind==='off')return;let c;try{c=ctx()}catch{return}const t=c.currentTime+.005,o=gn(c,cv);o.connect(master);const a={type:'sine',pan:0,at:.003};
 if(kind==='drop'){tone(c,o,t,[R(620,700),1500],.35,.075,{...a,wet:.35});tone(c,o,t+.06,[1300,1900],.10,.05,{...a,wet:.35})}
 else if(kind==='bubble'){[0,.045,.085].forEach((d,i)=>tone(c,o,t+d,[380+i*190,640+i*240],.28-.06*i,.055,{...a,wet:.2}))}
 else if(kind==='wood'){tone(c,o,t,[520,330],.5,.05,{...a,type:'triangle'});tick(c,o,t,1200,3,.03,.7)}
 else if(kind==='chime'){[1318,1976,2637].forEach((f,i)=>tone(c,o,t+i*.028,[f,f],.11/(i+1),.42,{...a,wet:.5}))}
 else if(kind==='marimba'){const f=[523,587,659,784][Math.random()*4|0];tone(c,o,t,[f,f],.35,.2,{...a,wet:.25});tone(c,o,t,[f*4,f*4],.07,.05,a)}
 else if(kind==='ok'){[659,880,1174].forEach((f,i)=>tone(c,o,t+i*.075,[f,f],.2,.24,{...a,wet:.4}))}
 else if(kind==='no'){tone(c,o,t,[330,262],.25,.2,{...a,type:'triangle'})}
 else if(kind==='win'){[523,659,784,1046,1318].forEach((f,i)=>tone(c,o,t+i*.09,[f,f],.2,.36,{...a,wet:.5}))}
 setTimeout(()=>o.disconnect(),2600)}
window.Snd={KIND,MIX,on,play,stop,vol(k,v){vols[k]=v;if(on[k])on[k].g.gain.setTargetAtTime(v,ac.currentTime,.08)},vols,stopAll(){Object.keys(on).forEach(stop)},mix(id){Snd.stopAll();for(const[k,[v,g]]of Object.entries(MIX[id][1]))play(k,v,g)},master(v){mv=v;if(ac)master.gain.setTargetAtTime(v,ac.currentTime,.05)},clickVol(v){cv=v},click,CLICK:T,CLICKS:{auto:'حسب الثيم',drop:'قطرة ماء',bubble:'فقاعات',wood:'خشب',chime:'أجراس',marimba:'ماريمبا',off:'بدون'},get mv(){return mv},
 async test(k,v,sec=6){const c=new OfflineAudioContext(2,44100*sec,44100),pm=master,pn=N,pr=rev;master=gn(c,1);master.connect(c.destination);init(c);const st=[],ev=KIND[k].v[v][1](c,master,st);ev.forEach(e=>e.run(sec));const b=await c.startRendering();master=pm;N=pn;rev=pr;return b}};
}
