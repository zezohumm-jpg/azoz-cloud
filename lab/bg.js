// الخلفيات: صورة 4K تتحرك بهدوء (WebGL) + جزيئات متحركة لكل ثيم
{
const g2=document.getElementById('fx'),x=g2.getContext('2d'),gl_=document.getElementById('gl'),img=document.getElementById('bgimg');
let gl,prog,tex,U={},mode='basic',src='',move=true,custom=false,P=[],last=0,ready=false,tok=0;
const MODE={ocean:1,sunset:2,lavender:3,forest:4,basic:5};
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}`,FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 r,i;uniform float t;uniform int m;
void main(){vec2 u=vec2(v.x,1.-v.y);float a=r.x/r.y,b=i.x/i.y;if(a>b)u.y=(u.y-.5)*b/a+.5;else u.x=(u.x-.5)*a/b+.5;vec2 d=vec2(0);
if(m==1){float k=smoothstep(.56,.86,u.y);d.x=(sin(t*.55+u.y*8.+u.x*3.)+.4*sin(t*1.1+u.y*17.))*.0085*k;d.y=(sin(t*.8+u.x*6.5)+.45*sin(t*1.25-u.x*13.))*.0085*k;d.x+=sin(t*.25+u.y*7.)*.004*(1.-k);}
else if(m==2){float k=smoothstep(.28,.45,u.y)*smoothstep(.86,.78,u.y);d.x=(sin(t*.16+u.y*5.)*.0075+sin(t*.31+u.y*13.+u.x*4.)*.0018)*k;d.y=sin(t*.22+u.x*6.)*.0022*k;}
else if(m==3){float e=smoothstep(.27,.12,u.x)+smoothstep(.76,.9,u.x);float k=smoothstep(.87,.55,u.y)*smoothstep(.44,.56,u.y)*e;d.x=(sin(t*.9+u.y*3.)+.35*sin(t*1.9+u.y*8.))*.0062*k;d.y=sin(t*.35+u.x*5.)*.0042*(1.-e)*smoothstep(.02,.2,u.y);}
else if(m==4){float b=smoothstep(.72,.9,u.x)*smoothstep(.36,.12,u.y);float g=smoothstep(.95,.62,u.y)*smoothstep(.58,.66,u.y)*(smoothstep(.3,.12,u.x)+smoothstep(.84,.95,u.x));float f=smoothstep(.5,.6,u.y)*smoothstep(.95,.8,u.y)*smoothstep(.2,.35,u.x)*smoothstep(.85,.7,u.x);d.x=(sin(t*.8+u.y*5.)+.4*sin(t*1.7+u.x*9.))*(.0052*b+.0045*g)+sin(t*.2+u.y*12.)*.0028*f;d.y=sin(t*.9+u.x*8.)*.0030*b;}
else{d.x=sin(t*.30+u.y*4.)*.0085;d.y=(sin(t*.24+u.x*3.5)+.4*sin(t*.45+u.x*8.))*.0085;}
vec3 c=texture(s,u+d,-.6).rgb;
if(m==5)c*=1.+.16*sin(t*.55+u.x*3.+u.y*2.);else if(m==4)c*=1.+.22*sin(t*.7)*smoothstep(.16,.0,distance(u*vec2(1.78,1.),vec2(1.505,.137)));else if(m==2)c*=1.+.10*sin(t*.6)*smoothstep(.45,.0,distance(u*vec2(1.78,1.),vec2(.968,.905)));
o=vec4(c,1);}`;
function setup(){try{gl=gl_.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;const S=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));return h};prog=gl.createProgram();gl.attachShader(prog,S(gl.VERTEX_SHADER,VS));gl.attachShader(prog,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of['s','r','i','t','m'])U[n]=gl.getUniformLocation(prog,n);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);return true}catch(e){console.warn('gl',e);gl=null;return false}}
gl_.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;ready=false;gl_.hidden=true});
const rnd=(a,b)=>a+Math.random()*(b-a);
const NP={forest:30,lavender:26,sunset:34,ocean:34,basic:26};
function seed(){P=Array.from({length:NP[mode]||0},(_,i)=>born(true,i))}
function born(first,i=0){const W=innerWidth,H=innerHeight,p={i,x:rnd(0,W),y:first?rnd(0,H):-30,r:rnd(0,6.3),v:rnd(.5,1.2),s:rnd(.7,1.35),k:Math.random()};if(mode==='sunset'){if(i<26)p.y=Math.random()**1.4*H*.55;else{p.x=first?rnd(0,W):W+40;p.y=rnd(H*.2,H*.5);p.g=i}}if(mode==='forest'&&i>=14){p.y=rnd(H*.45,H);p.f=1}if(mode==='ocean'){const l=Math.random()<.5;p.x=l?rnd(0,W*.42):rnd(W*.62,W);p.y=first?rnd(H*.55,H):rnd(H*.72,H*.95);p.vy=-rnd(40,120);p.vx=rnd(-16,34);p.life=first?rnd(0,2):0}return p}
const LG=['#9ec24a','#c7dd6a','#6f9f38','#d9e08a'],LV=['#8a63d2','#a884e6','#6d48b8'];
function leaf(s){x.beginPath();x.moveTo(-11*s,0);x.quadraticCurveTo(0,-7*s,12*s,0);x.quadraticCurveTo(0,7*s,-11*s,0);x.fill();x.strokeStyle='rgba(30,50,10,.4)';x.lineWidth=1;x.beginPath();x.moveTo(-14*s,0);x.lineTo(12*s,0);x.stroke()}
const orb=(X,Y,R,c,a)=>{const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)};
function parts(dt,t){const W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);for(const p of P){
 if(p.f){p.x+=Math.sin(t*.7+p.r)*18*dt;p.y+=Math.cos(t*.5+p.r*2)*12*dt;orb(p.x,p.y,9*p.s,'214,240,120',.85*Math.max(0,Math.sin(t*(.6+p.k)+p.r)))}
 else if(mode==='forest'||mode==='lavender'){p.y+=p.v*(mode==='forest'?30:22)*dt;p.x+=(Math.sin(t*.8+p.r)*24-16)*dt;p.r+=dt*p.v*.6;if(p.y>H+30||p.x<-40)Object.assign(p,born(false,p.i));x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,.35+.65*Math.abs(Math.sin(t*p.v+p.k*9)));x.fillStyle=(mode==='forest'?LG:LV)[p.i%(mode==='forest'?4:3)];if(mode==='forest')leaf(p.s*1.1);else{x.globalAlpha=.8;x.beginPath();x.moveTo(-8*p.s,0);x.quadraticCurveTo(-1,-6*p.s,8*p.s,0);x.quadraticCurveTo(-1,6*p.s,-8*p.s,0);x.fill()}x.restore()}
 else if(mode==='sunset'){if(p.g==null){const a=(.25+.75*Math.abs(Math.sin(t*(.5+p.k)+p.r)))*(1-p.y/(H*.6));x.fillStyle=`rgba(255,240,225,${a})`;x.beginPath();x.arc(p.x,p.y,.8+p.k*1.2,0,7);x.fill()}else{p.x-=(24+p.k*16)*dt;const f=Math.sin(t*5+p.r),q=5+p.k*5,y=p.y+Math.sin(t*.6+p.r)*8;x.strokeStyle='rgba(30,10,35,.85)';x.lineWidth=2;x.beginPath();x.moveTo(p.x-q*1.6,y-q*f*.7);x.quadraticCurveTo(p.x-q*.6,y-q*.6,p.x,y);x.quadraticCurveTo(p.x+q*.6,y-q*.6,p.x+q*1.6,y-q*f*.7);x.stroke();if(p.x<-40)Object.assign(p,born(false,p.i))}}
 else if(mode==='ocean'){p.life+=dt;p.vy+=52*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.min(1,p.life*3)*Math.max(0,1-p.life/3);if(p.life>3)Object.assign(p,born(false,p.i));x.fillStyle=`rgba(238,232,222,${a*.9})`;x.beginPath();x.ellipse(p.x,p.y,1.5+p.k*3,1.2+p.k*2.4,p.r,0,7);x.fill()}
 else if(mode==='basic'){p.y-=p.v*9*dt;p.x+=Math.sin(t*.4+p.r)*8*dt;if(p.y<-20)p.y=H+20;orb(p.x,p.y,5+p.k*9,p.x<W/2?'90,230,220':'170,130,255',.55*(.4+.6*Math.abs(Math.sin(t*.8+p.r))))}}
}
function size(){const d=Math.min(2,devicePixelRatio||1);for(const c of[g2,gl_]){c.width=Math.round(innerWidth*d);c.height=Math.round(innerHeight*d)}x.setTransform(d,0,0,d,0,0);if(gl)gl.viewport(0,0,gl_.width,gl_.height)}
addEventListener('resize',size);
function frame(n){requestAnimationFrame(frame);if(document.hidden||!move||document.body.classList.contains('playfull'))return;if(n-last<31)return;const dt=Math.min(.1,(n-last)/1000),t=n/1000;last=n;parts(dt,t);if(gl&&ready&&!custom){gl.uniform2f(U.r,gl_.width,gl_.height);gl.uniform1f(U.t,t%3600);gl.uniform1i(U.m,MODE[mode]||0);gl.drawArrays(gl.TRIANGLES,0,3)}}
window.Bg={set(m,url,isCustom,motion){move=motion;const chg=m!==mode||!P.length;mode=m;custom=!!isCustom;if(chg)seed();if(!motion)x.clearRect(0,0,innerWidth,innerHeight);const s=url||(window.BGDATA?.[m]||m+'.jpg');img.style.backgroundImage=isCustom?`url("${url}")`:`url("${s}")`;gl_.hidden=true;if(custom||!motion){src='';return}if(src===s&&ready){gl_.hidden=false;return}src=s;ready=false;const k=++tok,im=new Image;im.onload=()=>{if(k!==tok)return;if(!gl&&!setup())return;try{gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.uniform2f(U.i,im.naturalWidth,im.naturalHeight);if(gl.getError())return;ready=true;gl_.hidden=false}catch(e){console.warn(e)}};if(location.protocol==='file:'&&!s.startsWith('data:'))return;im.src=s},get ready(){return ready}};
size();requestAnimationFrame(frame);
}
