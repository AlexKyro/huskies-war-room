// Opening plays. First person, 3D, a different one each time the app opens. Tap to skip.
(()=>{
const box=document.getElementById('intro');if(!box)return;
const L=window.LGLOGO,still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=Math.min(screen.width,innerWidth)<=280;
const names=['helmet','catch','block','run','tackle'];let live=0,raf=0,R=null;
const card=box.querySelector('b'),flash=box.querySelector('i'),cv=box.querySelector('canvas');
card.innerHTML=`<svg viewBox="${L.box}"><path d="${L.o}" fill="#fff"/><path d="${L.ring+L.c}" fill="${L.col}" fill-rule="evenodd"/></svg><span>Commitment to Excellence</span>`;
const close=()=>{cancelAnimationFrame(raf);live=0;box.hidden=true;if(R){R.dispose();R.forceContextLoss();R=null;const c=cv.cloneNode();box.querySelector('canvas').replaceWith(c)}};
const finish=()=>{if(live!==1)return;live=2;cancelAnimationFrame(raf);flash.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-out'});card.style.opacity=1;
 card.firstChild.animate([{transform:'scale(1.9)',opacity:0},{transform:'scale(1)',opacity:1,offset:.45},{transform:'scale(1)',opacity:1}],{duration:small?700:850,easing:'cubic-bezier(.2,.9,.2,1)'});
 const canv=box.querySelector('canvas');canv.style.opacity=0;
 setTimeout(()=>{if(live!==2)return;const a=box.animate([{transform:'none'},{transform:'translateY(-100%)'}],{duration:320,easing:'cubic-bezier(.7,0,.8,.4)'});a.onfinish=close;setTimeout(close,500)},small?650:900)};
function next(){let o=[];try{o=JSON.parse(localStorage.lgplays||'[]')}catch(e){}o=Array.isArray(o)?o.filter(n=>names.includes(n)):[];const last=o.length===1?o[0]:null;let n=o.shift();
 if(!n){o=[...names].sort(()=>Math.random()-.5);n=o.shift()}if(!o.length){o=[...names].sort(()=>Math.random()-.5);if(o[0]===n)o.push(o.shift())}try{localStorage.lgplays=JSON.stringify(o)}catch(e){}return n}
function play(which){if(still||live)return close();live=1;box.hidden=false;box.style.animation='none';card.style.opacity=0;box.querySelector('canvas').style.opacity=1;
 if(small)return finish();
 const go=()=>{if(live!==1)return;try{stage(which||next())}catch(e){console.error(e);finish()}};
 if(window.THREE)return go();const s=document.createElement('script');s.src='three.min.js';s.onload=go;s.onerror=finish;document.head.append(s);setTimeout(()=>{if(!window.THREE)finish()},2500)}
box.addEventListener('click',()=>{if(live===1)finish();else close()});

function stage(name){
const T=THREE,cvs=box.querySelector('canvas'),W=innerWidth,H=innerHeight,tall=H>W;
R=new T.WebGLRenderer({canvas:cvs,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.setSize(W,H);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
const S=new T.Scene(),cam=new T.PerspectiveCamera(tall?74:58,W/H,.04,220);S.add(cam);S.background=new T.Color('#02140c');S.fog=new T.Fog('#062a1d',9,80);
const G='#00693e',D='#00331f',mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),ease=x=>x*x*(3-2*x),out=x=>1-(1-x)**3;
const phong=(c,o)=>new T.MeshPhongMaterial({color:c,shininess:40,specular:'#667770',...o});
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const [,,LW,LH]=L.box.split(' ').map(Number),logo=(g,x,y,w,ang=0)=>{g.save();g.translate(x,y);g.rotate(ang);g.scale(w/LW,w/LW);g.translate(-LW/2,-LH/2);g.fillStyle='#fff';g.fill(new Path2D(L.o));g.fillStyle=L.col;g.fill(new Path2D(L.ring+L.c),'evenodd');g.restore()};
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
// lights
S.add(new T.HemisphereLight('#b9d6c8','#06180f',.42));const key=new T.DirectionalLight('#eaf5ef',name==='helmet'?1.7:.75);key.position.set(-6,12,8);S.add(key);for(const x of[-9,9]){const rim=new T.DirectionalLight('#e6f6ee',3.1);rim.position.set(x,7,-13);S.add(rim)}
// field: 53 wide, goal line to goal line runs along z, midfield at z=-MZ
const MZ=name==='run'?44:9;
{const f=tex(1024,2048,(g,w,h)=>{const yd=h/120;for(let i=0;i<24;i++){g.fillStyle=i%2?'#0a4a2b':'#083d23';g.fillRect(0,i*5*yd,w,5*yd+1)}for(let i=0;i<60000;i++){g.fillStyle=i%2?'rgba(0,0,0,.13)':'rgba(190,230,205,.045)';g.fillRect(Math.random()*w,Math.random()*h,1,2)}
 g.fillStyle='#00331f';g.fillRect(0,0,w,10*yd);g.fillRect(0,110*yd,w,10*yd);g.fillStyle='rgba(235,243,238,.8)';for(let y=10;y<=110;y+=5)g.fillRect(0,y*yd-1.5,w,3);for(let y=10;y<=110;y++)for(const x of[.02,.36,.63,.965])g.fillRect(x*w,y*yd,12,2);
 g.font='800 60px Archivo,Arial';g.textAlign='center';for(let y=20;y<=100;y+=10){const n=String(y>60?110-y:y-10);for(const[x,a]of[[.14,Math.PI/2],[.86,-Math.PI/2]]){g.save();g.translate(x*w,y*yd);g.rotate(a);g.fillText(n,0,20);g.restore()}}
 g.globalAlpha=.72;logo(g,w/2,60*yd,190);g.globalAlpha=1;g.save();g.translate(w/2,5*yd);g.fillStyle='#fff';g.font='900 120px Archivo,Arial';g.fillText('CENTRAL',0,42);g.restore()});
const m=add(S,new T.PlaneGeometry(53,120),new T.MeshPhongMaterial({map:f,shininess:6,specular:'#16251d'}),0,0,-MZ);m.rotation.x=-Math.PI/2;add(S,new T.PlaneGeometry(400,400),new T.MeshLambertMaterial({color:'#031f13'}),0,-.03,-50).rotation.x=-Math.PI/2}
// stands and light towers
{const crowd=tex(1024,128,(g,w,h)=>{g.fillStyle='#0a1d15';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=['#2d4a3d','#8d9a94','#dfe6e3','#00693e','#15301f'][i%5];g.globalAlpha=.25+Math.random()*.6;g.fillRect(Math.random()*w,Math.random()*h,3,4)}});crowd.wrapS=T.RepeatWrapping;crowd.repeat.x=3;
 const cm=new T.MeshBasicMaterial({map:crowd,color:'#9aa8a1'});for(const[x,z,r,w]of[[0,-MZ-76,0,120],[-46,-MZ,Math.PI/2,150],[46,-MZ,-Math.PI/2,150]]){const b=add(S,new T.PlaneGeometry(w,13),cm,x,7,z);b.rotation.y=r}
 const glow=tex(256,256,g=>{const q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.12,'rgba(235,250,243,.75)');q.addColorStop(.4,'rgba(160,215,190,.18)');q.addColorStop(1,'rgba(0,80,50,0)');g.fillStyle=q;g.fillRect(0,0,256,256)});
 for(const[x,z]of[[-30,-MZ-66],[30,-MZ-66],[-42,-MZ-18],[42,-MZ-18]]){const p=add(S,new T.CylinderGeometry(.35,.5,30,6),phong('#20302a'),x,14,z);p;const b=add(S,new T.PlaneGeometry(9,4.5),new T.MeshBasicMaterial({color:'#fff',fog:false,toneMapped:false}),x,29,z);b.lookAt(0,2,0);const s=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));s.position.set(x,29,z+1);s.scale.setScalar(44);S.add(s)}}
// goal posts
{const y='#e9efec';const P=new T.Group();add(P,new T.CylinderGeometry(.12,.12,3.4,8),phong(y),0,1.7,0);const b=add(P,new T.CylinderGeometry(.1,.1,6.2,8),phong(y),0,3.4,0);b.rotation.z=Math.PI/2;for(const x of[-3.1,3.1])add(P,new T.CylinderGeometry(.08,.08,8,8),phong(y),x,7.4,0);P.position.z=-MZ-60;S.add(P)}
// helmet: the shell is a sphere whose texture cuts the face opening and carries the logo on both sides
const shells={};function shell(c){if(shells[c])return shells[c];const cen=c===G;return shells[c]=tex(2048,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);if(cen){g.fillStyle='#fff';for(const u of[.25,.75])g.fillRect(u*w-26,0,52,h);g.fillStyle=D;for(const u of[.25,.75])g.fillRect(u*w-9,0,18,h);logo(g,w*.5,h*.455,400);logo(g,0,h*.455,400);logo(g,w,h*.455,400)}
 g.fillStyle='#0b1511';for(const u of[.44,.06]){g.beginPath();g.arc(u*w,h*.64,17,0,7);g.fill()}
 g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(.375*w,h);g.lineTo(.392*w,h*.72);g.quadraticCurveTo(.345*w,h*.66,.35*w,h*.52);g.quadraticCurveTo(.345*w,h*.415,.30*w,h*.405);g.lineTo(.2*w,h*.405);g.quadraticCurveTo(.155*w,h*.415,.15*w,h*.52);g.quadraticCurveTo(.155*w,h*.66,.108*w,h*.72);g.lineTo(.125*w,h);g.fill();
 g.beginPath();g.moveTo(0,h);g.lineTo(0,h*.78);g.lineTo(.125*w,h*.77);g.lineTo(.125*w,h);g.fill();g.beginPath();g.moveTo(.375*w,h);g.lineTo(.375*w,h*.77);g.lineTo(.5*w,h*.78);g.quadraticCurveTo(.62*w,h*.68,.75*w,h*.68);g.quadraticCurveTo(.88*w,h*.68,w,h*.78);g.lineTo(w,h);g.fill()})}
const bar=(pts,r,m)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),28,r,8),m);
function helmet(c,mask,lod=48){const h=new T.Group(),t=shell(c),geo=new T.SphereGeometry(1,lod,lod*.66|0);const s=new T.Mesh(geo,new T.MeshPhongMaterial({map:t,alphaTest:.5,alphaToCoverage:true,shininess:190,specular:'#5d7268'}));s.scale.set(.9,1,1.1);h.add(s);
 const i=new T.Mesh(geo,new T.MeshPhongMaterial({map:t,alphaTest:.5,side:T.BackSide,color:'#1b2a23'}));i.scale.set(.88,.98,1.08);h.add(i);add(h,new T.SphereGeometry(.74,20,14),new T.MeshBasicMaterial({color:'#030605'}),0,-.12,.02);
 const m=phong(mask,{shininess:90,specular:'#fff'}),arc=(y,r,a,z=0)=>{const p=[];for(let k=-6;k<=6;k++){const q=k/6*a;p.push(new T.Vector3(Math.sin(q)*r*.9,y+Math.abs(k/6)**2*.1,Math.cos(q)*r*1.12+z))}return bar(p,.034,m)};
 h.add(arc(-.08,1.13,1.02),arc(-.36,1.18,1.05),arc(-.62,1.13,1.0));for(const x of[-.2,.2])h.add(bar([new T.Vector3(x,.2,1.1),new T.Vector3(x*1.05,-.1,1.27),new T.Vector3(x*1.05,-.38,1.31),new T.Vector3(x,-.64,1.25)],.032,m));return h}
const cap=(r,l)=>new T.CapsuleGeometry(r,l,4,12);
function player(us){const g=new T.Group(),j=phong(us?'#07502f':'#59635e',{shininess:18,specular:'#2a3530'}),p=phong(us?'#b9c4be':'#262d2a',{shininess:10,specular:'#222'}),sk=phong(us?'#8e9a94':'#171c1a',{shininess:22,specular:'#333'}),b=new T.Group();b.position.y=.98;g.add(b);
 const to=add(b,new T.CylinderGeometry(.27,.19,.5,24),j,0,.3,0);to.scale.z=.62;add(b,new T.SphereGeometry(.19,20,12),p,0,.02,0).scale.set(1,.7,.72);const ch=add(b,new T.SphereGeometry(.27,24,14),j,0,.52,0);ch.scale.set(1.1,.5,.78);for(const x of[-1,1]){const s=add(b,new T.SphereGeometry(.17,20,14),j,x*.31,.55,0);s.scale.set(1.05,.72,1.1);s.rotation.z=-x*.35}add(b,new T.CylinderGeometry(.09,.13,.14,14),phong('#0b1210'),0,.68,.01);
 const nt=tex(128,128,(g,w,h)=>{g.fillStyle=us?'#fff':'#1c2421';g.font='900 104px Archivo,Arial';g.textAlign='center';g.fillText(String(10+Math.random()*89|0),64,100)}),nm=new T.MeshPhongMaterial({map:nt,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});for(const z of[1,-1]){const q=add(b,new T.CylinderGeometry(.272,.232,.27,20,1,true,-.62,1.24),nm,0,.37,0);q.scale.z=.64;if(z<0)q.rotation.y=Math.PI}
 const hd=helmet(us?G:'#78827d',us?'#dfe6e2':'#191f1c',36);hd.scale.setScalar(.172);hd.position.set(0,.86,.07);b.add(hd);
 const L2=[],A=[];for(const x of[-1,1]){const th=new T.Group();th.position.set(x*.13,.96,0);g.add(th);add(th,cap(.115,.3),p,0,-.22,0);const kn=new T.Group();kn.position.y=-.46;th.add(kn);add(kn,cap(.075,.32),sk,0,-.2,0);add(kn,new T.BoxGeometry(.11,.09,.3),phong('#111'),0,-.44,.07);L2.push([th,kn]);
  const ar=new T.Group();ar.position.set(x*.4,.5,0);b.add(ar);add(ar,cap(.075,.2),j,0,-.16,0);const el=new T.Group();el.position.y=-.33;ar.add(el);add(el,cap(.055,.22),sk,0,-.15,0);add(el,new T.SphereGeometry(.085,10,8),phong(us?'#fff':'#15191a'),0,-.34,0);A.push([ar,el])}
 g.b=b;g.legs=L2;g.arms=A;g.head=hd;g.run=(f,k=1)=>{L2.forEach(([a,c],i)=>{const s=Math.sin(f+i*Math.PI);a.rotation.x=-s*.95*k-.25*k;c.rotation.x=(.45+.75*Math.max(0,-Math.cos(f+i*Math.PI)))*k});A.forEach(([a,c],i)=>{a.rotation.x=Math.sin(f+i*Math.PI)*.9*k;c.rotation.x=-1.35*k});g.b.position.y=.98+Math.abs(Math.sin(f))*.05*k;b.rotation.x=.32*k};S.add(g);return g}
function ball(){const g=new T.Group(),n=40,p=[];for(let i=0;i<=n;i++){const s=-1+2*i/n;p.push(new T.Vector2(Math.max(.001,.31*Math.pow(1-Math.abs(s)**2.1,.82)),s*.52))}
 const t=tex(1024,1024,(c,w,h)=>{c.fillStyle='#0b5533';c.fillRect(0,0,w,h);for(let i=0;i<15000;i++){c.fillStyle=i%2?'rgba(0,0,0,.22)':'rgba(255,255,255,.07)';c.beginPath();c.arc(Math.random()*w,Math.random()*h,2,0,7);c.fill()}c.fillStyle='#02140c';for(let k=0;k<4;k++)c.fillRect(k*w/4+w/8-2,0,4,h);c.fillStyle='#fff';c.fillRect(0,h*.17,w,h*.035);c.fillRect(0,h*.795,w,h*.035);
  for(const x of[.25,.75]){c.save();c.translate(x*w,h/2);c.scale(1,.78);logo(c,0,0,330,Math.PI/2);c.restore()}});
 add(g,new T.LatheGeometry(p,40),new T.MeshPhongMaterial({map:t,shininess:26,specular:'#33443c'}));const lm=phong('#cfd8d3',{specular:'#222'});for(let i=-3;i<=3;i++){const l=add(g,cap(.012,.09),lm,0,i*.05,.318-Math.abs(i)*.0035);l.rotation.z=Math.PI/2}add(g,cap(.011,.32),lm,0,0,.315);S.add(g);return g}
// your own gloves and facemask, fixed to the camera
function hands(){const h=[],m=phong('#0a2a1c',{shininess:55,specular:'#5f7a6e'}),pl=phong('#c9d3ce',{shininess:20,specular:'#444'}),sl=phong('#07502f',{shininess:12,specular:'#1d2a24'});for(const x of[-1,1]){const g=new T.Group();add(g,new T.SphereGeometry(.062,24,16),m,0,-.005,0).scale.set(.98,1.12,.44);const kn=add(g,new T.SphereGeometry(.05,20,12),pl,0,-.005,.0135);kn.scale.set(.82,.95,.36);
 [.058,.07,.066,.05].forEach((l,q)=>{const i=x>0?q:3-q,f=new T.Group();f.position.set((i-1.5)*.0275,.048-Math.abs(i-1.5)*.004,0);f.rotation.set(-.28,0,-(i-1.5)*.045);add(f,cap(.0132,l*.55),m,0,l*.36,0);const tip=new T.Group();tip.position.y=l*.75;tip.rotation.x=-.4;add(tip,cap(.012,l*.42),m,0,l*.28,0);f.add(tip);g.add(f)});
 const th=new T.Group();th.position.set(-x*.052,-.012,0);th.rotation.set(-.35,0,x*.78);add(th,cap(.0155,.034),m,0,.026,0);const t2=add(th,cap(.0138,.026),m,0,.064,-.008);t2.rotation.x=-.3;g.add(th);add(g,new T.CylinderGeometry(.036,.043,.07,18),pl,0,-.085,.002);const a=add(g,new T.CylinderGeometry(.043,.072,.55,18),sl,0,-.39,.05);a.rotation.x=.17;g.position.set(x*.2,-1,-.55);cam.add(g);g.x=x;h.push(g)}return h}
// your own gloves and facemask, fixed to the camera
const mask=new T.Group();{const m=new T.MeshPhongMaterial({color:'#3c4843',shininess:60,specular:'#9fb0a8',transparent:true,opacity:.92}),a=Math.min(1,W/H*.75+.25);const q=(y,b)=>{const p=[];for(let k=-6;k<=6;k++)p.push(new T.Vector3(k/6*.34*a,y+b*(k/6)**2,-.3+.12*(k/6)**2));return bar(p,.0058,m)};mask.add(q(-.115,.035),q(-.185,.04));for(const x of[-.05,.05])mask.add(bar([new T.Vector3(x*a,-.112,-.302),new T.Vector3(x*a,-.15,-.31),new T.Vector3(x*a,-.3,-.3)],.0062,m));const b=[];for(let k=-6;k<=6;k++)b.push(new T.Vector3(k/6*.4*a,.225-.09*(k/6)**2,-.27+.1*(k/6)**2));const br=bar(b,.03,phong(D,{shininess:80}));mask.add(br);const lt=new T.PointLight('#dff0e7',.09,2);lt.position.set(0,.1,.1);mask.add(lt);cam.add(mask)}
// turf pellets for contact
const dust=(()=>{const n=130,p=new Float32Array(n*3),v=[];for(let i=0;i<n;i++)v.push([(Math.random()-.5)*7,Math.random()*5,-Math.random()*5-.4]);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({color:'#cfe0d7',size:.014,map:tex(32,32,g=>{g.fillStyle='#fff';g.arc(16,16,14,0,7);g.fill()}),alphaTest:.3,transparent:true}));o.visible=false;o.frustumCulled=false;S.add(o);return{at(x,y,z,t){o.visible=t>.06;if(t<=.06)return;o.position.set(x,y,z);for(let i=0;i<n;i++){p[i*3]=v[i][0]*t;p[i*3+1]=v[i][1]*t-4.9*t*t;p[i*3+2]=v[i][2]*t}g.attributes.position.needsUpdate=true;o.material.opacity=cl(1.2-t)}}})();
const shake=(t,at,k)=>t<at?0:k*Math.exp(-(t-at)*6)*Math.sin((t-at)*70),side=Math.random()<.5?-1:1;let dur=2.5,upd;

if(name==='helmet'){dur=2.75;mask.visible=false;const h=helmet(G,'#f3f6f4',72);S.add(h);const far=player(false);far.position.set(1.5,0,-15);const f2=player(false);f2.position.set(-2.2,0,-17);
 upd=t=>{cam.position.set(0,1.75,0);cam.lookAt(0,1.75,-10);const a=out(seg(t,0,1.05)),b=ease(seg(t,1.45,2.15)),sc=mix(tall?.82:.95,1.25,b);h.scale.setScalar(sc);h.rotation.set(0,mix(-side*Math.PI/2-side*2.6*(1-a),-side*Math.PI,b),0);h.position.set(0,1.75+.06*Math.sin(t*2)+mix(0,.1,b),mix(mix(-7,-3,a),.35,b));key.position.x=mix(-14,14,seg(t,.7,1.6));const on=t>2.02;h.visible=!on;mask.visible=on;
  for(const p of[far,f2]){p.run(t*13);p.position.z+=0}far.position.z=mix(-15,-6,seg(t,1.9,2.8));f2.position.z=mix(-17,-9,seg(t,1.9,2.8));if(on)cam.position.z=-(t-2.02)*3}}
if(name==='catch'){dur=2.45;const qb=player(true);qb.position.set(-side*1.2,0,-30);qb.arms[side>0?1:0][0].rotation.x=-2.6;const b=ball(),hs=hands(),r1=player(false);
 upd=t=>{const f=seg(t,.3,1.6),c=t>=1.6,s=t-1.6;cam.position.set(Math.sin(t*9)*.03*(c?0:1),1.75+Math.abs(Math.sin(t*9))*.035,mix(1.5,0,seg(t,0,1.6)));cam.position.y+=shake(t,1.6,.05);cam.lookAt(0,mix(2.3,1.72,f),-12);cam.rotation.z+=shake(t,1.6,.03);qb.arms[side>0?1:0][0].rotation.x=mix(-3.4,-.6,out(seg(t,.12,.5)));qb.b.rotation.x=.2*seg(t,.1,.4);
  r1.run(t*14);r1.position.set(side*mix(4.6,1.5,seg(t,0,2.3)),0,mix(-9,-2.6,seg(t,0,2.3)));r1.rotation.y=-side*.45;
  b.visible=t>.3;if(!c){b.position.set(mix(-side*1.1,.0,f),mix(2.05,1.62,f)+Math.sin(f*Math.PI)*2.1,mix(-29.6,-.62,f));b.rotation.set(0,0,0);b.rotation.order='YXZ';b.rotation.x=Math.PI/2+mix(.28,-.25,f);b.rotateY(t*24);b.rotateX(Math.sin(t*24)*.04)}else{const k=out(seg(s,0,.35));b.position.set(cam.position.x,cam.position.y-mix(.13,.07,k),cam.position.z-mix(.62,.72,k));b.rotation.set(0,0,mix(1.2,Math.PI/2,k));b.rotateY(mix(2.6,-Math.PI/2,k))}
  hs.forEach(h=>{const k=out(seg(t,1.15,1.58));h.position.set(h.x*mix(.32,c?.24:.27,k),mix(-.75,-.13,k),mix(-.45,-.6,k));h.rotation.set(-.25,h.x*-.55,h.x*mix(-.2,.32,k))});dust.at(0,1.6,-.8,s*.8)}}
if(name==='block'){dur=2.6;const d=player(false),hs=hands(),m1=player(true),d2=player(false);
 upd=t=>{const c=t-.95,on=c>0,dr=on?out(seg(c,0,1.25)):0,z=on?-.6-dr*5.4:-seg(t,0,.95)*.6;cam.position.set(shake(t,.95,.05),mix(1.25,1.7,seg(t,0,.7))+Math.abs(Math.sin(t*10))*.03+shake(t,.95,.06),z);const fall=on?ease(seg(c,.7,1.25)):0;cam.lookAt(0,mix(1.55,.35,fall),z-3);cam.rotation.z+=shake(t,.95,.05);
  d.run(t*(on?7:15),on?.6:1);d.position.set(0,0,on?mix(z-.98,z-2.1,fall):mix(-9,-1.58,seg(t,0,.95)));if(on)d.b.rotation.x=mix(.3,-.35,seg(c,0,.25));d.rotation.x=-fall*1.42;d.position.y=fall*.18;d.arms.forEach(([a,e])=>{a.rotation.x=on?mix(-1.3,-2.6,fall):-1.3;e.rotation.x=-.5});
  hs.forEach(h=>{const k=out(seg(t,.72,.96)),b=seg(c,.9,1.3);h.position.set(h.x*mix(.26,.17,k),mix(-.5,-.12,k)-b*.5,mix(-.38,-.68,k));h.rotation.set(mix(-.9,-.12,k),0,h.x*-.12)});
  m1.run(t*11);m1.position.set(side*1.75,0,z-.7);m1.rotation.y=Math.PI-side*.35;d2.run(t*8,.7);d2.position.set(side*1.6,0,z-1.7);d2.rotation.y=side*.1;d2.b.rotation.x=-.15;dust.at(0,1.4,-1.4,on?c*.8:0)}}
if(name==='run'){dur=2.75;const a=player(false),b=player(false),m=player(true),hs=hands();hs[0].visible=side<0||true;
 upd=t=>{const z=-t*13.2,bob=t*12.5,jk=side*(Math.sin(seg(t,.35,1.0)*Math.PI)*1.15-Math.sin(seg(t,1.05,1.75)*Math.PI)*1.2);cam.position.set(jk+Math.sin(bob/1)*.04,1.68+Math.abs(Math.sin(bob))*.07,z);cam.lookAt(jk*.6,mix(1.35,1.9,seg(t,1.6,2.6)),z-9);cam.rotation.z+=-jk*.09+Math.sin(bob)*.012;
  const dive=(p,x,pz,at)=>{const k=seg(t,at-.55,at),f=ease(seg(t,at-.3,at+.1));p.run(t*14,1-f*.4);p.position.set(mix(x,x*.12,k),f*.25,pz+k*1.5);p.rotation.set(0,-Math.sign(x)*mix(.3,1.1,k),0);p.b.rotation.x=mix(.3,1.45,f);p.arms.forEach(([q,e])=>{q.rotation.x=mix(-.6,-2.7,f);e.rotation.x=-.2})};dive(a,-side*3.1,-11.5,.78);dive(b,side*3.4,-20.5,1.45);
  m.run(t*13+1);m.position.set(-side*1.15+jk*.2,0,z-mix(2.6,3.9,seg(t,0,1.2))+seg(t,1.5,2.4)*3.4);m.rotation.y=Math.PI+side*mix(.1,.75,ease(seg(t,1.3,1.9)));
  hs.forEach((h,i)=>{const s=Math.sin(bob+i*Math.PI);h.position.set(h.x*.27,-.36+s*.1,-.42-s*.1);h.rotation.set(-.9+s*.3,0,h.x*.35)})}}
if(name==='tackle'){dur=1.95;const r=player(false),hs=hands(),b=ball();b.scale.setScalar(.34);
 upd=t=>{const at=1.2,k=seg(t,0,at),c=t-at,on=c>0,s=on?out(seg(c,0,1.1)):0;const hx=side*.2,hz=-8.2;cam.position.set(mix(-side*1.2,hx-side*.1,k)+shake(t,at,.07),mix(mix(1.7,1.15,ease(k)),.34,s)+Math.abs(Math.sin(t*12))*.05*(on?0:1),mix(0,hz+.95,k)-s*1.7);cam.lookAt(mix(side*4.5*(1-k),0,s)+hx,mix(1.15,mix(1.0,3.4,seg(s,.35,1)),s),hz-3*s-.4);cam.rotation.z+=side*s*.85+shake(t,at,.08);
  r.run(t*(on?5:14),on?.5:1);r.position.set(mix(side*6.5,hx,k),s*.12,hz-s*2.2);r.rotation.set(0,-side*mix(1.25,.9,k),0);if(on){r.rotation.set(-s*1.35,-side*.5,side*s*.4);r.b.rotation.x=-.3}r.arms.forEach(([a,e],i)=>{if(on){a.rotation.x=-2.2*s-.5;e.rotation.x=-.4}else if(i){a.rotation.x=.3;e.rotation.x=-1.9}});
  if(!on){b.position.set(r.position.x-side*.12,1.22,r.position.z+.28);b.rotation.set(1.1,0,.5)}else{b.position.set(hx+side*c*1.1,1.25+c*3.1-c*c*2.4,hz-.5-c*1.4);b.rotation.set(c*9,c*4,c*7)}b.scale.setScalar(on?.5:.34);
  hs.forEach(h=>{const q=out(seg(t,.85,at));h.position.set(h.x*mix(.3,.2,q)*(on?1+s*.4:1),mix(-.5,-.1,q)-s*.12,mix(-.4,-.66,q));h.rotation.set(-.3,h.x*-.5*q,h.x*mix(-.2,.5,q))});dust.at(hx,.6,hz,on?c:0)}}
const run=(t)=>{upd(t);R.render(S,cam)};window.LGFrame=run;
let a=0;const tick=now=>{if(live!==1)return;a||=now;const t=(now-a)/1000;run(Math.min(t,dur));if(t>=dur)finish();else raf=requestAnimationFrame(tick)};run(0);if(!window.LGHold)raf=requestAnimationFrame(tick);
}
window.LGIntro=play;let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>18e5)play()});
if(!window.LGHold)play();
})();
