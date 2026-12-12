/* NOSTRA TACTICS I — DW2-style battle (2001 look). Uses window.OBC from index.html. */
(()=>{
const C=window.OBC;if(!C)return;
const {THREE}=C;
const $=s=>document.querySelector(s);
const clamp=C.clamp,lerp=C.lerp;
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};

/* ---------------- HUD (640x480 space) ---------------- */
const css=`
#s-battle .cteal{font:italic 700 26px/1 'Archivo Narrow';letter-spacing:2px;text-transform:uppercase;text-shadow:none;background:linear-gradient(#f2ffff 0%,#a8f2ff 40%,#1b6678 53%,#5fd6ee 72%,#eaffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #000)}
#s-battle .cgold{font:italic 700 26px/1 'PT Serif',serif;background:linear-gradient(#fffce8,#f6e7a0 42%,#8a6a1c 54%,#e8c860 72%,#fff6d0);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(3px 3px 0 #000)}
.btime{position:absolute;left:16px;top:12px;font-size:24px}
.mor{position:absolute;right:12px;top:14px;width:214px;height:28px;border-radius:14px;background:linear-gradient(#5a5a66,#15151c 55%,#2c2c36);border:2px solid #9a9aa8;box-shadow:inset 0 1px 0 #e0e0ea,0 0 0 1px #000}
.mor b{position:absolute;left:50%;top:-10px;translate:-50% 0;padding:0 10px;border-radius:8px;background:linear-gradient(#f4f4f4,#9a9aa4);border:1px solid #333;font:italic 700 11px/15px 'Archivo Narrow';letter-spacing:3px;color:#222}
.mor .tr{position:absolute;left:9px;right:9px;top:8px;height:9px;border-radius:5px;background:linear-gradient(90deg,#ff3fb0,#ff1e2e);overflow:hidden;box-shadow:inset 0 1px 2px #000}
.mor .tr i{display:block;height:100%;width:50%;background:linear-gradient(90deg,#0e2cff,#3a90ff);transition:width .4s}
.cst{position:absolute;left:16px;top:46px;width:170px;display:none;font:italic 700 11px/1 'Archivo Narrow';letter-spacing:2px;color:#e8e2d0;text-shadow:1px 1px 0 #000}.cst.on{display:block}
.cst .tr{margin-top:3px;height:8px;border:1px solid #000;background:#1a0a12;box-shadow:0 0 0 1px #8a8494}.cst .tr i{display:block;height:100%;width:100%;background:linear-gradient(#e8dcc0,#9a8a6a);transition:width .3s}.cst.low .tr i{background:linear-gradient(#ffb0a0,#d02818)}
.tlead{position:absolute;right:18px;top:47px;text-align:right;font:italic 700 17px/1 'Archivo Narrow';letter-spacing:1px;text-transform:uppercase;white-space:nowrap;text-shadow:2px 2px 0 #000;transition:opacity .25s}
.tlead i,.plead i{font-style:normal;margin-left:6px;color:#ffe23a;font-size:12px;letter-spacing:0;-webkit-text-stroke:0;text-shadow:1px 1px 0 #000}
.tlead.dk,.plead.dk{-webkit-text-stroke:.6px rgba(255,236,255,.8);text-shadow:2px 2px 0 #000,0 0 4px rgba(255,255,255,.45)}
.tname{position:absolute;right:16px;top:64px;text-align:right;font-size:28px!important;white-space:nowrap;transition:opacity .25s}
.thp{position:absolute;right:18px;top:95px;width:176px;height:7px;background:#1a0a12;border:1px solid #000;transition:opacity .25s}.thp i{display:block;height:100%;background:linear-gradient(#ff9a9a,#d01818)}
#radar{position:absolute;right:12px;top:108px;width:128px;height:128px}
#wmap{position:absolute;right:12px;top:108px;width:208px;height:156px;display:none;border:2px solid #9a9aa8;box-shadow:0 0 0 1px #000}
.mapk{position:absolute;right:14px;top:268px;font:700 11px/1 'Archivo Narrow';letter-spacing:1px;color:#e8e8f0;text-shadow:1px 1px 0 #000,0 0 3px #000}
.comp{position:absolute;right:6px;top:236px;width:30px;height:30px;border-radius:50%;border:3px solid #d8b030;background:radial-gradient(#3a3a46,#111);display:grid;place-items:center;font:700 13px 'Archivo Narrow';color:#f2e080;box-shadow:0 0 0 1px #000}
.msgs{position:absolute;left:0;right:0;top:318px;text-align:center;font:700 24px/1.3 'Archivo Narrow';color:#d8d8d8;text-shadow:2px 2px 0 #000}
.msgs div{transition:opacity .4s}
.msgs .a{color:#78f0ff}.msgs .e{color:#ff6262}.msgs .t{color:#ffe040}.msgs .f{color:#3cf6ff}
.plate{position:absolute;left:12px;bottom:14px;width:380px;height:86px}
.port{position:absolute;left:0;bottom:0;width:76px;height:76px;border-radius:50%;border:4px solid #c8a040;box-shadow:0 0 0 2px #000,inset 0 0 0 2px #5a4010;background:#223 center/cover}
.pname{position:absolute;left:90px;top:10px;white-space:nowrap}
.plead{position:absolute;left:92px;top:-8px;font:italic 700 15px/1 'Archivo Narrow';letter-spacing:1px;text-transform:uppercase;white-space:nowrap;text-shadow:2px 2px 0 #000}
.life{position:absolute;left:84px;bottom:22px;width:290px;height:15px;border-radius:0 8px 8px 0;background:#0a1620;border:2px solid #9ab0c8;box-shadow:0 0 0 1px #000,inset 0 1px 2px #000}
.life i{display:block;height:100%;width:100%;border-radius:0 6px 6px 0;background:linear-gradient(#c8ffff,#38c8f0 50%,#1070a0);transition:width .15s}
.life.low i{background:linear-gradient(#ffd0a0,#f07028 50%,#a03010)}
.vec{position:absolute;left:84px;bottom:6px;width:220px;height:10px;background:#140e04;border:2px solid #b89a50;box-shadow:0 0 0 1px #000}
.vec i{display:block;height:100%;width:0;background:linear-gradient(#fff2a0,#f0a020 55%,#a05a00)}
.vec.full i{animation:vfl .3s steps(2,jump-none) infinite}
@keyframes vfl{50%{filter:brightness(1.8)}}
.ko{position:absolute;right:14px;bottom:10px;display:flex;align-items:flex-end;gap:2px}
.ko .n{font:italic 700 64px/1 'PT Serif',serif;background:linear-gradient(#fff,#d8dce8 42%,#55586a 54%,#c0c4d4 72%,#fff);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(3px 3px 0 #000)}
.ko span{font:italic 700 16px/1 'Archivo Narrow';color:#ffd040;text-shadow:2px 2px 0 #000;padding-bottom:8px}.ko span em{display:block;font-style:normal;color:#5cff5c}
.big{position:absolute;left:0;right:0;top:170px;text-align:center;font-size:78px!important;opacity:0;transition:opacity .5s,transform .5s;transform:scale(1.4)}
.big.on{opacity:1;transform:none}
.res{position:absolute;left:150px;right:150px;top:270px;padding:14px 20px;display:none}
.res.on{display:block}
.res div{display:flex;justify-content:space-between;font:700 21px/1.6 'Archivo Narrow';text-shadow:2px 2px 0 #000}
.res p{margin:10px 0 0;text-align:center;font:italic 700 18px 'Archivo Narrow';animation:blink 1.4s steps(2,jump-none) infinite}
.bhelp{position:absolute;left:0;right:0;top:288px;text-align:center;font:700 14px 'Archivo Narrow';color:#fff;text-shadow:1px 1px 0 #000,0 0 4px #000;transition:opacity 1s}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.gover{position:absolute;inset:0;display:none;opacity:0;transition:opacity 1.2s;overflow:hidden;background:#000}
.gover.on{display:block}.gover.show{opacity:1}
.gover canvas{position:absolute;inset:0;width:100%;height:100%}
.gover .gw{position:absolute;left:0;right:0;top:34px;text-align:center;font-size:84px!important;letter-spacing:6px;filter:drop-shadow(4px 4px 0 #000) drop-shadow(0 0 18px rgba(255,60,20,.45))}
.gover .gl{position:absolute;left:150px;right:150px;top:138px;height:2px;background:linear-gradient(90deg,transparent,#c8a040,transparent)}
.gover .gs{position:absolute;left:0;right:0;top:150px;text-align:center;font:italic 700 17px 'Archivo Narrow';letter-spacing:3px;color:#c9b27a;text-shadow:2px 2px 0 #000;text-transform:uppercase}
.gover .gn{position:absolute;left:0;right:0;bottom:62px;text-align:center;font:italic 900 26px 'Archivo Narrow';letter-spacing:4px;text-transform:uppercase;color:var(--gc,#fff);text-shadow:2px 2px 0 #000,0 0 14px var(--gc,#fff)}
.gover p{position:absolute;left:0;right:0;bottom:30px;margin:0;text-align:center;font:italic 700 18px 'Archivo Narrow';color:#ffd040;text-shadow:2px 2px 0 #000;animation:blink 1.4s steps(2,jump-none) infinite}
.cut{position:absolute;inset:0;display:none;pointer-events:none}
.cut.on{display:block}
#s-battle.cutting>:not(.cut){visibility:hidden}
.cut .lb{position:absolute;left:0;right:0;height:58px;background:#000}.cut .lb.t{top:0}.cut .lb.b{bottom:0}
.cut .cl{position:absolute;left:34px;top:262px;font:italic 700 20px/1 'Archivo Narrow';letter-spacing:1px;text-transform:uppercase;white-space:nowrap;text-shadow:2px 2px 0 #000;opacity:0;transform:translateX(-30px);transition:opacity .4s,transform .4s}
.cut .cn{position:absolute;left:30px;top:284px;font-size:44px!important;white-space:nowrap;opacity:0;transform:translateX(-40px);transition:opacity .4s .1s,transform .4s .1s}
.cut .cl.on,.cut .cn.on{opacity:1;transform:none}
.cut .cl.dk{-webkit-text-stroke:.6px rgba(255,236,255,.8);text-shadow:2px 2px 0 #000,0 0 4px rgba(255,255,255,.45)}
.cut .cq.self{font-style:italic;color:#e8e2cc;letter-spacing:.3px}
.cut .cq{position:absolute;left:30px;right:30px;bottom:70px;text-align:center;font:500 18px/1.3 'Archivo Narrow';color:#fff;text-shadow:2px 2px 0 #000,0 0 6px #000;opacity:0;transition:opacity .4s}
.cut .cq.on{opacity:1}
.cut .ck{position:absolute;right:16px;bottom:20px;font:700 13px 'Archivo Narrow';color:#bbb;text-shadow:1px 1px 0 #000}
.cut .cb{position:absolute;inset:0;background:#000;opacity:0}
.inbattle .mute{display:none!important}
.pause{position:absolute;inset:0;background:rgba(0,0,20,.86);display:none}
.pause.on{display:block}
.pcol{position:absolute;left:416px;top:96px;width:212px;display:flex;flex-direction:column;gap:6px}
.pause .pl{position:static;padding:6px 8px;display:grid;grid-template-columns:1fr 1fr;gap:2px}.pause .pl .li{height:30px;line-height:30px;padding:0 10px}
#bPF{display:flex;flex-direction:column;gap:5px}
.pf .ld b.gone{color:#9a96a8;text-decoration:line-through}
.pf{padding:3px 8px 5px;background:var(--fb);border:2px solid var(--fe);box-shadow:inset 0 0 0 1px #000;font:700 14px/1.25 'Archivo Narrow';text-shadow:1px 1px 0 #000}
.pf h5{display:flex;justify-content:space-between;align-items:center;gap:4px;margin:0;font:700 15px/1.3 'Archivo Narrow';white-space:nowrap}
.pf h5 i{font-style:normal;color:#ffe23a;font-size:10px;letter-spacing:0}
.pf .ld{color:#f4a88e}.pf .ld b{color:#fff;margin-left:6px}
.pf .k4{color:#8fff8f}
.pf .os{display:grid;grid-template-columns:1fr 1fr;column-gap:6px;padding-left:4px}
.pf .os span{color:#e8e4f4;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pause h3{position:absolute;left:0;right:0;top:34px;text-align:center;margin:0;font-size:44px}
#pmap{position:absolute;left:24px;top:100px;width:384px;height:288px;border:2px solid #6c76d0;box-shadow:0 0 0 1px #000}
.pause .pk{position:absolute;left:24px;top:396px;font:700 13px 'Archivo Narrow';color:#cfd3ff;text-shadow:1px 1px 0 #000}
`;
const stEl=document.createElement('style');stEl.textContent=css;document.head.append(stEl);
const R=document.createElement('div');R.className='scr';R.id='s-battle';
R.innerHTML=`<div class="btime chrome" id="bT">60:00</div>
<div class="mor"><b>MORALE</b><div class="tr"><i id="bMor"></i></div></div>
<div class="cst" id="bCst">CASTLE<div class="tr"><i></i></div></div>
<div class="tlead" id="bTL"></div><div class="tname cteal" id="bTN"></div><div class="thp" id="bTH"><i></i></div>
<canvas id="radar" width="128" height="128"></canvas><canvas id="wmap" width="416" height="312"></canvas><div class="comp" id="bComp">N</div><div class="mapk" id="bMapK"></div>
<div class="msgs" id="bMsgs"></div>
<div class="bhelp" id="bHelp">WASD / arrows move · J attack (combo) · K charge · L or Space Vector attack · Shift guard · M map · Esc pause</div>
<div class="plate"><div class="port" id="bPort"></div><div class="plead" id="bPLd"></div><div class="pname cteal" id="bPN"></div><div class="life" id="bLife"><i></i></div><div class="vec" id="bVec"><i></i></div></div>
<div class="ko"><b class="n" id="bKO">0</b><span>K.O.<em>COUNT</em></span></div>
<div class="flash" id="bFlash"></div>
<div class="gover" id="bGO"><canvas id="bGOc" width="640" height="480"></canvas><div class="gw chrome">GAME OVER</div><i class="gl"></i><div class="gs" id="bGOs"></div><div class="gn" id="bGOn"></div><p>PRESS START</p></div>
<div class="cut" id="bCut"><i class="lb t"></i><i class="lb b"></i><div class="cl" id="bCL"></div><div class="cn cteal" id="bCN"></div><div class="cq" id="bCQ"></div><div class="ck">Enter · Skip</div><div class="cb" id="bCB"></div></div>
<div class="big cgold" id="bBig"></div>
<div class="panel res" id="bRes"></div>
<div class="pause" id="bPause"><h3 class="chrome">PAUSE</h3><canvas id="pmap" width="768" height="576"></canvas><div class="pk" id="bPK"></div><div class="pcol"><div id="bPF"></div><div class="panel list pl" id="bPL"></div></div></div>`;
$('#ui').append(R);

/* ---------------- world ---------------- */
const scene=new THREE.Scene();
/* the sky: the usual one, or an alien world's (a chapter with land:'steca', 'desert' for Hamadalia Prime, or 'mintropolis') */
const TH0={map:'#2c5cff'};const SKY={};for(const [k,a,b,c2,fog] of [['',"#4a6cc0","#9cb4e0","#d8e0ec",0xc8d2e4],['steca',"#2a1850","#8a4a8c","#e0a0a8",0xb890b4],['desert',"#c06a30","#e8b070","#f6e0b4",0xecd2a0],['mintropolis',"#160404","#5a160a","#c8461a",0x7a3018],['carax',"#04020a","#1c0c2a","#8a4024",0x2c1a2c],['archiostal',"#010208","#0e1630","#6a7a8e",0x7a8a9a]]){const [c,g]=C.cvs(16,256),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,a);gr.addColorStop(.5,b);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,16,256);SKY[k]={tex:C.tex(c),fog}}
scene.background=SKY[''].tex;
scene.fog=new THREE.Fog(0xc8d2e4,40,240);
const hemi=new THREE.HemisphereLight(0xe4ecff,0x6a5434,1.5);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d8,2.1);sun.position.set(-60,120,40);scene.add(sun);
/* night (a chapter with night, such as the Battle of Timpur), as in Obsidnia's ending: a deep blue sky with a violet glow
   along the horizon, stars and a young galaxy, moonlight with a violet rim, and violet fog */
const rimL=new THREE.DirectionalLight(0xa060ff,0);rimL.position.set(80,40,-120);scene.add(rimL);
SKY.night={fog:0x160c28,tex:(()=>{const [c,g]=C.cvs(16,256),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#02030c');gr.addColorStop(.3,'#0a1030');gr.addColorStop(.47,'#2a1448');gr.addColorStop(.56,'#120a22');gr.addColorStop(1,'#06050c');g.fillStyle=gr;g.fillRect(0,0,16,256);return C.tex(c)})()};
function lighting(night){
  if(night){hemi.color.setHex(0x7080b8);hemi.groundColor.setHex(0x1c0a2c);hemi.intensity=1.05;sun.color.setHex(0xb0c0ff);sun.intensity=1.35;rimL.intensity=1.1;scene.fog.near=30;scene.fog.far=220}
  else{hemi.color.setHex(0xe4ecff);hemi.groundColor.setHex(0x6a5434);hemi.intensity=1.5;sun.color.setHex(0xfff0d8);sun.intensity=2.1;rimL.intensity=0;scene.fog.near=40;scene.fog.far=240}}
/* a world's own light by day: Hamadalia Prime's hot white sun, Mintropolis's red glow from below */
function landLight(land){
  if(land==='desert'){hemi.color.setHex(0xfff0d8);hemi.groundColor.setHex(0x8a6030);sun.color.setHex(0xfff4d0);sun.intensity=2.4}
  else if(land==='mintropolis'){hemi.color.setHex(0xffd0c0);hemi.groundColor.setHex(0x5a1a10);hemi.intensity=1.3;sun.color.setHex(0xffc8a8);sun.intensity=1.8;rimL.color.setHex(0xff5010);rimL.intensity=.8;scene.fog.near=34;scene.fog.far=210}
  /* Carax, close to Sagittarius A*: lit by the black hole's disc of fire, a hot orange light with a violet sky above */
  else if(land==='carax'){hemi.color.setHex(0xc8b0ff);hemi.groundColor.setHex(0x2a1424);hemi.intensity=1.2;sun.color.setHex(0xffc890);sun.intensity=1.9;rimL.color.setHex(0xff7a30);rimL.intensity=.9;scene.fog.near=36;scene.fog.far=220}
  /* Archiostal: soft, even station light under the glass, a pale blue-grey haze */
  else if(land==='archiostal'){hemi.color.setHex(0xd8e4ff);hemi.groundColor.setHex(0x3a4a2a);hemi.intensity=1.3;sun.color.setHex(0xfff0d8);sun.intensity=1.6;rimL.intensity=0;scene.fog.near=50;scene.fog.far=260}
  else rimL.color.setHex(0xa060ff)}
const cam=new THREE.PerspectiveCamera(52,4/3,.1,600);
const world=new THREE.Group();scene.add(world);
const sandTex=(()=>{const [c,g]=C.cvs(128,128),im=g.createImageData(128,128);for(let i=0;i<128*128;i++){const n=Math.random()*26-13,j=i*4;im.data[j]=176+n;im.data[j+1]=146+n;im.data[j+2]=96+n*.8;im.data[j+3]=255}g.putImageData(im,0,0);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(90,70,40,${Math.random()*.08})`;g.beginPath();g.arc(Math.random()*128,Math.random()*128,4+Math.random()*14,0,7);g.fill()}
  const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
/* the field: the 40x30 briefing map scaled 20x, so 800x600 units (about a minute's run corner to corner) */
const SC=20,W=400,D=300;
const segD=(px,pz,pts)=>{let d=1e9;for(let i=0;i<pts.length-1;i++){const [ax,az]=pts[i],[bx,bz]=pts[i+1],dx=bx-ax,dz=bz-az,t=clamp(((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1));d=Math.min(d,Math.hypot(px-ax-dx*t,pz-az-dz*t))}return d};

/* shared grunt parts */
const GEO={body:new THREE.BoxGeometry(.62,.72,.38),head:new THREE.BoxGeometry(.3,.32,.3),hat:new THREE.ConeGeometry(.27,.24,4),leg:new THREE.BoxGeometry(.2,.8,.22),arm:new THREE.BoxGeometry(.16,.66,.18),shaft:new THREE.CylinderGeometry(.03,.03,2.5,4),tip:new THREE.ConeGeometry(.07,.3,4),cape:new THREE.PlaneGeometry(.7,1.1)};
GEO.leg.translate(0,-.4,0);GEO.arm.translate(0,-.33,0);GEO.cape.translate(0,-.55,0);
const L=c=>new THREE.MeshLambertMaterial({color:c});
const MAT={skin:L(0xc89070),pants:L(0xb89a58),dark:L(0x3a3026),metal:L(0xd0d0d8),gold:L(0xd8b040)};
/* uniforms in the army's colour (the leader's colour from index.html) */
const FM={};
const forceMat=hex=>FM[hex]||(FM[hex]=(()=>{const c=new THREE.Color(hex);return {T:L(c),H:L(c.clone().multiplyScalar(.4)),cape:new THREE.MeshLambertMaterial({color:c.clone().multiplyScalar(.7),side:THREE.DoubleSide})}})());
const mesh=(g,m)=>new THREE.Mesh(g,m);
function makeGrunt(col,officer){
  const g=new THREE.Group(),fm=forceMat(col),T=fm.T,H=fm.H;
  const body=mesh(GEO.body,T);body.position.y=1.16;
  const head=mesh(GEO.head,MAT.skin);head.position.y=1.7;
  const hat=mesh(GEO.hat,officer?MAT.gold:H);hat.position.y=1.96;hat.rotation.y=Math.PI/4;
  const lp=new THREE.Group();lp.position.set(-.16,.8,0);lp.add(mesh(GEO.leg,MAT.pants));
  const rp=new THREE.Group();rp.position.set(.16,.8,0);rp.add(mesh(GEO.leg,MAT.pants));
  const la=new THREE.Group();la.position.set(-.41,1.48,0);la.add(mesh(GEO.arm,T));
  const ra=new THREE.Group();ra.position.set(.41,1.48,0);ra.add(mesh(GEO.arm,T));
  const sp=new THREE.Group();sp.position.set(0,-.62,.05);const sh=mesh(GEO.shaft,MAT.dark);sh.rotation.x=Math.PI/2;const tp=mesh(GEO.tip,MAT.metal);tp.rotation.x=Math.PI/2;tp.position.z=1.35;sp.add(sh,tp);ra.add(sp);
  g.add(body,head,hat,lp,rp,la,ra);
  if(officer){const cp=mesh(GEO.cape,fm.cape);cp.position.set(0,1.5,-.22);cp.rotation.x=.12;g.add(cp);g.scale.setScalar(1.25)}
  const z=()=>new THREE.Euler();
  return {root:g,rig:{leftLeg:{o:lp,r:z()},rightLeg:{o:rp,r:z()},leftArm:{o:la,r:z()},rightArm:{o:ra,r:z()}}};
}
const FIND={leftLeg:['leftLeg','UpperLeg_L','LeftLeg'],rightLeg:['rightLeg','UpperLeg_R','RightLeg'],leftArm:['leftArm','UpperArm_L','LeftArm'],rightArm:['rightArm','UpperArm_R','RightArm'],head:['head','Head'],leftKnee:['LowerLeg_L'],rightKnee:['LowerLeg_R'],tail:['tail'],leftWing:['leftWing'],rightWing:['rightWing']};
function modelUnit(id,tint){
  const m=C.MODELS[id];if(!m)return null;
  const c=C.skelClone(m.root),w=new THREE.Group();w.add(c);
  /* a sub-officer: the same model in their army's colour, blade and all */
  if(tint){const tc=new THREE.Color(tint);c.traverse(o=>{if(!o.isMesh)return;const mt=o.material.clone();
    if(o.userData.blade){if(mt.transparent)mt.color.copy(tc);else if(mt.color.r+mt.color.g+mt.color.b>2)mt.color.copy(tc).lerp(new THREE.Color('#fff'),.6)}
    else mt.color.lerp(tc,.45);o.material=mt})}
  w.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);w.scale.setScalar(2.35/Math.max(.1,b.max.y-b.min.y,(b.max.x-b.min.x)*.62));
  const rig={};for(const k in FIND)for(const n of FIND[k]){const o=c.getObjectByName(n);if(o){rig[k]={o,r:o.rotation.clone()};break}}
  return {root:w,rig};
}

/* sparks */
const sparkMat=(()=>{const [c,g]=C.cvs(32,32),rg=g.createRadialGradient(16,16,0,16,16,16);rg.addColorStop(0,'#fff');rg.addColorStop(.35,'rgba(255,230,120,.9)');rg.addColorStop(1,'rgba(255,120,0,0)');g.fillStyle=rg;g.fillRect(0,0,32,32);return new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false})})();
const sparks=Array.from({length:28},()=>{const s=new THREE.Sprite(sparkMat);s.visible=false;scene.add(s);return {s,t:0}});
let sparkI=0;
function spark(p,big){const k=sparks[sparkI++%sparks.length];k.s.position.set(p.x,p.y+1.2,p.z);k.t=big?.32:.2;k.big=big;k.s.visible=true}
/* ---------------- healing items (as the meat buns of Dynasty Warriors 2) ----------------
   A Vital Orb (green) gives back 30% of your life, a Greater Vital Orb (gold) all of it. A dozen lie about the field,
   in the same places every time a battle is played; beaten officers drop one (leaders a Greater one) and now and then
   a trooper does. Only you can pick them up: walk over one. */
const ITEM={small:{col:0x40ff70,size:.55,heal:.3},big:{col:0xffd040,size:.8,heal:1}};
const itemGeo=new THREE.OctahedronGeometry(1,0);
const itemMats={},itemGlow={};for(const k in ITEM){itemMats[k]=new THREE.MeshLambertMaterial({color:ITEM[k].col,emissive:ITEM[k].col,emissiveIntensity:.55,flatShading:true});
  itemGlow[k]=new THREE.SpriteMaterial({map:sparkMat.map,color:ITEM[k].col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})}
function addItem(x,z,big){const k=big?'big':'small',m=new THREE.Mesh(itemGeo,itemMats[k]);m.scale.set(ITEM[k].size*.7,ITEM[k].size,ITEM[k].size*.7);
  const g=new THREE.Sprite(itemGlow[k]);g.scale.setScalar(ITEM[k].size*4);world.add(m,g);const it={x,z,big:!!big,m,g,ph:Math.random()*6};B.items.push(it);return it}
function dropItem(u,big){if(B.over)return;const a=Math.random()*6.3;addItem(u.pos.x+Math.cos(a)*.8,u.pos.z+Math.sin(a)*.8,big)}
function clearItems(){for(const it of B.items){world.remove(it.m);world.remove(it.g)}B.items.length=0}
function itemsFrame(dt){
  const P=B.P,t=B.t;
  for(let i=B.items.length-1;i>=0;i--){const it=B.items[i],y=B.hB(it.x,it.z);
    it.m.position.set(it.x,y+1.1+Math.sin(t*2.4+it.ph)*.18,it.z);it.m.rotation.y=t*1.8+it.ph;it.g.position.copy(it.m.position);
    if(alive(P)&&!B.over&&Math.hypot(P.pos.x-it.x,P.pos.z-it.z)<1.8){
      const before=P.hp;P.hp=Math.min(P.max,P.hp+P.max*ITEM[it.big?'big':'small'].heal);
      say(it.big?`${nm(P)} is fully recovered!`:`${nm(P)} recovered ${Math.round(P.hp-before)} life.`);
      [660,880,1320].forEach((f,k)=>C.blip(f,f*1.02,.09,'triangle',.06,k*.06));spark(P.pos,false);
      world.remove(it.m);world.remove(it.g);B.items.splice(i,1)}}
}
const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.12,4,24),new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,fog:false}));ring.rotation.x=Math.PI/2;ring.visible=false;scene.add(ring);

/* ---------------- battle state ---------------- */
let B=null;const keys={};
const DM={Easy:.5,Normal:1,Hard:1.5,Expert:2.2};
const msgsEl=$('#bMsgs'),radar=$('#radar'),rg=radar.getContext('2d');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* a third party (a chapter with third/thirdCmd) fights both sides; it shows in yellow. A fourth party (fourth/fourthCmd,
   only in Hunting Down the Remnants of Zark) fights everyone too, and shows in cyan */
const FCLS={ally:'a',enemy:'e',third:'t',fourth:'f'},FCOL={ally:'#2a50ff',enemy:'#ff2a2a',third:'#ffd020',fourth:'#20e4ff'},FLIT={ally:'#9fd8ff',enemy:'#ffb0b0',third:'#fff0a0',fourth:'#b0f8ff'};
const PARTY=f=>f==='third'||f==='fourth';
/* who fights whom: every army fights every other, except armies at peace (a chapter's truce: two leaders' names, such as
   Archamus and Taredesiba I in Taredesiba in Dire Straits, whose armies never fight each other, in any mode) */
const foe=(a,b)=>a!==b&&!B.peace?.has(a+'|'+b),hostile=u=>foe('ally',u.faction);
const nm=u=>`<span class="${FCLS[u.faction]||'e'}">${esc(u.name)}</span>`;
function say(html){B.msgs.push({html,t:0});if(B.msgs.length>3)B.msgs.shift();renderMsgs()}
function renderMsgs(){msgsEl.innerHTML=B.msgs.slice(-2).map(m=>`<div style="opacity:${m.t>3.4?0:1}">${m.html}</div>`).join('')}

function needed(){
  const M=C.M(),names=[...M.allies,...M.enemies,...(M.thirds||[]),...(M.fourths||[])].map(u=>u.name).concat(C.me().n);
  return [...new Set(names.map(n=>{const sb=C.SUBS?.[n];return sb?sb.model&&C.ROSTER.find(r=>r.id===sb.model):C.ROSTER.find(r=>r.n===n)})
    .concat(Object.values(M.st.models||{}).map(id=>C.ROSTER.find(r=>r.id===id))).filter(Boolean))];
}
function prepare(done){
  const list=needed();let left=list.length;if(!left)return done();
  list.forEach(r=>C.getModel(r,()=>{if(--left===0)done()}));
}
function portrait(){
  /* the face on your plate: the officer-select model, or the model the stage puts you in (hooded Archamus) */
  const hero=C.hero,alt=C.curStage().models?.[C.me().n],am=alt&&C.MODELS[alt],kept=am?[...hero.children]:null;
  if(am){hero.clear();hero.add(am.root)}
  /* the menu hides the model off the officer-select and Codex screens, so show it just for the snapshot */
  const vis=hero.visible;hero.visible=true;
  try{
    const px=hero.position.x,ry=hero.rotation.y;hero.position.x=0;hero.rotation.y=0;hero.updateMatrixWorld(true);
    const b=new THREE.Box3().setFromObject(hero);if(b.isEmpty())throw 0;
    const top=b.max.y,h=b.max.y-b.min.y,pc=new THREE.PerspectiveCamera(30,1,.1,60);
    pc.position.set(0,top-h*.14,h*.55);pc.lookAt(0,top-h*.16,0);
    const rt=new THREE.WebGLRenderTarget(96,96);rt.texture.colorSpace=THREE.SRGBColorSpace;
    C.renderer.setRenderTarget(rt);C.renderer.render(C.scene,pc);
    const px8=new Uint8Array(96*96*4);C.renderer.readRenderTargetPixels(rt,0,0,96,96,px8);C.renderer.setRenderTarget(null);rt.dispose();
    const [c,g]=C.cvs(96,96),im=g.createImageData(96,96);
    for(let y=0;y<96;y++)im.data.set(px8.subarray((95-y)*384,(96-y)*384),y*384);
    g.putImageData(im,0,0);$('#bPort').style.backgroundImage=`url(${c.toDataURL()})`;
    hero.position.x=px;hero.rotation.y=ry;
  }catch(e){$('#bPort').style.backgroundImage=''}
  hero.visible=vis;
  if(am){hero.clear();hero.add(...kept)}
}

/* Steca's ground: a neutral grain the blue tint shows through (the sand's tan has almost no blue in it to tint) */
const stecaTex=(()=>{const [c,g]=C.cvs(128,128),im=g.createImageData(128,128);for(let i=0;i<128*128;i++){const n=Math.random()*30-15,j=i*4;im.data[j]=im.data[j+1]=im.data[j+2]=205+n;im.data[j+3]=255}g.putImageData(im,0,0);const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
const B_night=[];
function disposeWorld(){B_night.forEach(s=>{s.material.map.dispose();s.material.dispose()});B_night.length=0;world.traverse(o=>{if(o.userData.own){o.geometry.dispose();if(o.material.map&&o.material.map!==sandTex&&o.material.map!==stecaTex)o.material.map.dispose();o.material.dispose()}});world.clear()}
function start(snap){
  const st=C.curStage(),M=C.M(),me=C.me(),N=C.mkNoise(st.seed+5),N2=C.mkNoise(st.seed+9),rnd=C.mulberry(st.seed*13+3);
  portrait();
  disposeWorld();
  /* Steca: blue land and red rivers, under a violet sky. Its rivers glow, and it has none of Zark's scorched ground */
  const land=st.land||'',ST=land==='steca',DS=land==='desert',MT=land==='mintropolis',CX=land==='carax',AR=land==='archiostal',NOSC=ST||DS||CX||!!st.noScorch; /* NOSC: no scorched ground, lava or spikes (Steca, or a chapter with noScorch) */
  const TH=ST?{river:['rgba(70,20,50,.55)','rgba(210,36,40,.95)','rgba(255,150,120,.6)'],glow:'#801010',map:'#e02828',mapHi:'rgba(255,170,150,.8)',
      base:[.2,.4,1],meadow:[.14,.52,.86],fol:[0x24408c,0x3058b0,0x3a62c0],trunk:0x3a2a48,rock:0x4a5a80,strata:[[.36,.44,.7],[.44,.52,.8],[.3,.36,.6],[.5,.6,.88]],mtn:[0x9a86c8,0x7a68a8],road:['rgba(30,40,90,.4)','rgba(24,30,70,.75)']}
    /* Hamadalia Prime: a desert world. Gold sand and dunes, red sandstone mesas, and an oasis river with palms and scrub only along its banks (dry) */
    :DS?{river:['rgba(120,96,48,.5)','rgba(28,150,170,.92)','rgba(190,245,240,.6)'],glow:null,map:'#1ea0b0',mapHi:'rgba(190,245,240,.8)',dry:true,
      base:[1.12,1,.84],meadow:[.6,.7,.3],dune:[1.3,1.1,.78],fol:[0x4e7428,0x5e8a2e,0x6e9838],trunk:0x6a5030,rock:0xb07a50,strata:[[.86,.5,.3],[.96,.66,.42],[.74,.4,.24],[1,.8,.54]],mtn:[0xc8905c,0xb07646],road:['rgba(150,110,60,.3)','rgba(118,82,42,.55)']}
    /* Mintropolis: the Minotaurus Scourge's world. Black basalt and ash, a river of lava, dead trees, no grass, and a sky lit red from below (dead) */
    :MT?{river:['rgba(40,10,4,.75)','rgba(255,110,20,.95)','rgba(255,220,120,.7)'],glow:'#ff5010',glowC:'#ff3a00',map:'#ff6a10',mapHi:'rgba(255,220,140,.8)',dead:true,castle:0x4a3a3a,
      base:[.46,.34,.31],meadow:[.3,.22,.2],fol:[0x2a1410,0x3a1a14,0x2a1410],trunk:0x1a1210,rock:0x3a2c2a,strata:[[.32,.22,.22],[.4,.28,.26],[.24,.17,.17],[.5,.3,.24]],mtn:[0x4a1c14,0x34140e],road:['rgba(20,10,8,.45)','rgba(12,6,4,.8)']}
    /* Carax: dark violet rock, glowing teal moss, rivers of blue-white plasma, crystal spires, under Sagittarius A* */
    :CX?{river:['rgba(16,20,50,.6)','rgba(90,220,255,.95)','rgba(235,250,255,.8)'],glow:'#1890ff',glowC:'#40c8ff',map:'#40d0ff',mapHi:'rgba(220,250,255,.85)',
      base:[.28,.25,.37],meadow:[.14,.36,.42],fol:[0x1a3a4a,0x22566a,0x2a6878],trunk:0x1a1420,rock:0x3e3650,strata:[[.32,.28,.42],[.42,.36,.54],[.26,.22,.34],[.5,.42,.62]],mtn:[0x3a2448,0x281a36],road:['rgba(20,14,30,.4)','rgba(14,10,24,.75)']}
    /* Archiostal, the Grek's garden station: deep green meadow, winding lakes, groves, pale gravel paths, white stone */
    :AR?{river:['rgba(40,72,46,.55)','rgba(40,92,126,.95)','rgba(200,236,255,.6)'],glow:null,map:'#2a6a9a',mapHi:'rgba(200,236,255,.8)',
      base:[.52,.7,.42],meadow:[.36,.6,.28],fol:[0x3a6a2a,0x4a7a32,0x2e5a28],trunk:0x4a3020,rock:0x8a8e98,strata:[[.8,.78,.72],[.88,.86,.8],[.7,.68,.62],[.92,.9,.84]],mtn:[0x8a8e98,0x6a6e78],road:['rgba(236,228,200,.4)','rgba(206,196,164,.78)'],castle:0xeee8d8}
    :{river:['rgba(60,92,40,.5)','rgba(44,92,200,.92)','rgba(170,210,255,.55)'],glow:null,map:'#2c5cff',mapHi:'rgba(160,208,255,.8)',
      base:null,meadow:[.46,.66,.26],fol:[0x2c5a24,0x3c7a2c,0x467f30],trunk:0x4a3020,rock:0x7a6a52,strata:[[.62,.46,.32],[.74,.58,.4],[.55,.38,.27],[.8,.66,.48]],mtn:[0xb8c2d4,0xa0acc2],road:['rgba(120,92,52,.4)','rgba(86,62,34,.72)']};
  cam.near=AR?.3:.1;cam.far=AR?2600:600;cam.updateProjectionMatrix();
  const sky=st.night?SKY.night:SKY[land]||SKY[''];scene.background=sky.tex;scene.fog.color.setHex(sky.fog);lighting(!!st.night);landLight(st.night?'':land);
  if(st.night)TH.mtn=[0x261c3e,0x1a1430]; /* dark mountains against the night sky */
  /* briefing map -> field coordinates */
  const sc=([x,z])=>[x*SC,z*SC];
  const river=M.river.map(sc),roads=M.roads.map(r=>r.map(sc)),HA=sc(M.A),HE=sc(M.E),HT=M.T?sc(M.T):null,HF=M.F?sc(M.F):null,noS=!!st.noSanctum;
  const N3=C.mkNoise(st.seed+21),N4=C.mkNoise(st.seed+33);
  /* the chapter's layout (index.html LAYOUTS): ridges of cliffs, a plateau, how hilly, how many of each prop */
  const LY=M.lay||{kind:'classic'},RG=(LY.ridges||[]).map(r=>r.map(sc)),HL=LY.hills??1,
    PLT=LY.plateau?{x:LY.plateau.c[0]*SC,z:LY.plateau.c[1]*SC,r:LY.plateau.r*SC,h:LY.plateau.h*1.6}:null;
  const roadD=(x,z)=>{let d=1e9;for(const r of roads)d=Math.min(d,segD(x,z,r));return d};
  /* lakes (LY.lakes): ellipses of still water; lakeE is 1 at the shore, less inside */
  const LK=(LY.lakes||[]).map(l=>({x:l.c[0]*SC,z:l.c[1]*SC,rx:l.rx*SC,rz:l.rz*SC,c:Math.cos(l.a||0),s:Math.sin(l.a||0)}));
  const lakeE=(x,z,l)=>{const dx=x-l.x,dz=z-l.z,u=(dx*l.c+dz*l.s)/l.rx,v=(-dx*l.s+dz*l.c)/l.rz;return Math.hypot(u,v)};
  const inLake=(x,z,m=0)=>LK.some(l=>{const dx=x-l.x,dz=z-l.z,u=(dx*l.c+dz*l.s)/(l.rx+m),v=(-dx*l.s+dz*l.c)/(l.rz+m);return u*u+v*v<1});
  /* raised ground along the ridges (lower where a road passes through) and on the plateau */
  const liftF=(x,z)=>{let h=0;if(RG.length){const rd=roadD(x,z);for(const r of RG)h=Math.max(h,C.sm(58,14,segD(x,z,r))*10*C.sm(16,46,rd))}
    if(PLT)h=Math.max(h,C.sm(PLT.r+26,PLT.r-8,Math.hypot(x-PLT.x,z-PLT.z))*PLT.h);return h};
  /* Archamus's Solar Sanctum and Lord Zark's scorched ground sit around their own HQ, whichever side you play */
  /* a chapter away from the Sanctum (noSanctum) has none: its scorched ground sits round the enemy HQ */
  /* when Archamus leads a third or fourth party (An Unauthorised Apotheosis), the Sanctum is round his HQ and Zark's ground round Zark's */
  const hqOf=n=>n===st.allyCmd?HA:n===st.enemyCmd?HE:n===st.thirdCmd?HT:n===st.fourthCmd?HF:null,AQ=hqOf('Archamus'),partyA=!!AQ&&(AQ===HT||AQ===HF);
  const archAlly=st.allyCmd==='Archamus'||(st.allyForces||[]).some(f=>f.cmd==='Archamus');
  const SH=noS?[1e6,1e6]:partyA?AQ:archAlly?HA:HE,IH=noS?HE:partyA?(hqOf('Lord Zark')||HE):SH===HA?HE:HA;
  /* bridges where roads cross the river */
  const bridges=[];
  const xseg=(a,b,c,d)=>{const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],den=r[0]*s[1]-r[1]*s[0];if(Math.abs(den)<1e-6)return null;const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/den,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/den;return t>=0&&t<=1&&u>=0&&u<=1?[a[0]+r[0]*t,a[1]+r[1]*t,Math.atan2(r[0],r[1])]:null};
  roads.forEach(rd=>{for(let i=0;i<rd.length-1;i++)for(let j=0;j<river.length-1;j++){const p=xseg(rd[i],rd[i+1],river[j],river[j+1]);if(p&&bridges.every(b=>Math.hypot(b[0]-p[0],b[1]-p[1])>30))bridges.push(p)}});
  if(LY.kind==='classic')for(const zc of[-200,0,200]){if(bridges.some(b=>Math.abs(b[1]-zc)<90))continue;let j=0;for(let i=0;i<river.length-1;i++)if(Math.abs((river[i][1]+river[i+1][1])/2-zc)<Math.abs((river[j][1]+river[j+1][1])/2-zc))j=i;
    const [ax,az]=river[j],[bx,bz]=river[j+1];bridges.push([(ax+bx)/2,(az+bz)/2,Math.atan2(-(bz-az),bx-ax)])}
  else{/* at least LY.bridges bridges, spread along the river's length, clear of the HQs and the edges */
    const cum=[0];for(let i=0;i<river.length-1;i++)cum.push(cum[i]+Math.hypot(river[i+1][0]-river[i][0],river[i+1][1]-river[i][1]));
    const L=cum[cum.length-1],want=LY.bridges??3,hq=[HA,HE,HT,HF].filter(Boolean),fr=[];
    for(let k=0;k<want;k++)fr.push((k+.5)/want);for(let k=0;k<want;k++)fr.push((k+.2)/want,(k+.8)/want);
    for(const f of fr){if(bridges.length>=want)break;const t=f*L;let j=0;while(j<river.length-2&&cum[j+1]<t)j++;
      const [ax,az]=river[j],[bx,bz]=river[j+1],u=clamp((t-cum[j])/((cum[j+1]-cum[j])||1)),x=lerp(ax,bx,u),z=lerp(az,bz,u);
      if(Math.abs(x)>W-40||Math.abs(z)>D-40||hq.some(h=>Math.hypot(x-h[0],z-h[1])<125)||bridges.some(b=>Math.hypot(b[0]-x,b[1]-z)<90))continue;
      bridges.push([x,z,Math.atan2(-(bz-az),bx-ax)])}}
  const hB=(x,z)=>{let dip=C.sm(26,6,segD(x,z,river))*1.6;if(dip>0)for(const b of bridges)dip*=1-C.sm(20,11,Math.hypot(x-b[0],z-b[1]));let lk=0;for(const l of LK)lk=Math.max(lk,C.sm(1.15,.8,lakeE(x,z,l)));return (N(x/120+3,z/120+3)-.5)*7*HL+(N2(x/26,z/26)-.5)*1.2-dip-lk*1.6+liftF(x,z)};
  /* zones: 0..1 weights for sanctum, scorched, riverside and meadow */
  const zone=(x,z)=>{const s=C.sm(250,100,Math.hypot(x-SH[0],z-SH[1])),f=NOSC?0:C.sm(260,100,Math.hypot(x-IH[0],z-IH[1]))*(.75+.5*N4(x/40,z/40)),w=C.sm(70,12,segD(x,z,river));
    return {s,f:clamp(f),w,m:C.sm(.5,.68,N3(x/80,z/80))*(1-clamp(f))*(1-s*.8)}};
  const groundCol=(x,z)=>{const q=zone(x,z),n=N4(x/14,z/14)*.25+.88;let c=TH.base?TH.base.map(v=>v*n):[n,n*.98,n*.95];
    const mix=(t,k)=>{c=c.map((v,i)=>lerp(v,k[i],t))};
    if(TH.dry){mix(q.m*.55,TH.dune);mix(q.w*.8,TH.meadow)}else mix(Math.max(q.w*.85,q.m*.9),TH.meadow);mix(q.s*.75,[1.16,1.08,.86]);mix(q.f,[.3,.17,.14]);return c};
  const own=m=>{m.userData.own=true;world.add(m);return m};
  const E=M.enemies[0].pos,A=M.allies[0].pos,toE=new THREE.Vector2(E.x-A.x,E.z-A.z).normalize();
  /* ground: 5-unit grid, the painted layer uses the same grid so it sits flush */
  const GW=2*W+240,GD=2*D+240;
  const shape=(geo,lift,col)=>{const pa=geo.attributes.position,cl=col&&new Float32Array(pa.count*3);for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=-pa.getY(i);pa.setZ(i,hB(x,z)+lift);if(cl)cl.set(groundCol(x,z),i*3)}if(cl)geo.setAttribute('color',new THREE.BufferAttribute(cl,3));geo.computeVertexNormals();return geo};
  sandTex.repeat.set(GW/11,GD/11);stecaTex.repeat.set(GW/11,GD/11);
  const ground=new THREE.Mesh(shape(new THREE.PlaneGeometry(GW,GD,GW/5,GD/5),0,true),new THREE.MeshLambertMaterial({map:ST||MT||CX||AR?stecaTex:sandTex,vertexColors:true}));ground.rotation.x=-Math.PI/2;own(ground);
  /* painted layer: roads, river, plaza, lava cracks (the glow goes in a second canvas used as the emissive map) */
  const [oc,og]=C.cvs(1024,768),[ec,eg]=C.cvs(1024,768),ox=1024/(2*W),OP=([x,z])=>[(x+W)*ox,(z+D)*ox];
  eg.fillStyle='#000';eg.fillRect(0,0,1024,768);
  const line=(g,P,pts,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();pts.forEach((p,i)=>{const [a,b]=P(p);i?g.lineTo(a,b):g.moveTo(a,b)});g.stroke()};
  const dot=(g,[x,z],r,col)=>{const [a,b]=OP([x,z]);g.fillStyle=col;g.beginPath();g.arc(a,b,r*ox,0,7);g.fill()};
  const camps=[{x:HA[0],z:HA[1],hw:80,hd:60},{x:HE[0],z:HE[1],hw:90,hd:70}];if(HT)camps.push({x:HT[0],z:HT[1],hw:70,hd:55});if(HF)camps.push({x:HF[0],z:HF[1],hw:70,hd:55});
  const SC_=camps.find(c=>c.x===SH[0]&&c.z===SH[1])||null,IC=camps.find(c=>c.x===IH[0]&&c.z===IH[1]);
  /* the castle a chapter with castle defends: the HQ of that leader's side */
  /* (or the third party's HQ, when that leader leads the third party: Purification of Mintropolis from the Hamadalians' side) */
  const CI=!st.castle?-1:st.castle===st.allyCmd?0:st.castle===st.thirdCmd&&HT?2:1,CS=CI>=0?camps[CI]:null;
  /* scorched blotches and craters */
  if(!NOSC)for(let i=0;i<70;i++){const a=rnd()*7,r=rnd()*230,p=[IH[0]+Math.cos(a)*r,IH[1]+Math.sin(a)*r];dot(og,p,6+rnd()*16,`rgba(20,8,6,${.18+rnd()*.25})`)}
  for(let i=0;i<26;i++){const p=[(rnd()-.5)*W*1.7,(rnd()-.5)*D*1.7],r=4+rnd()*7;dot(og,p,r+2.5,'rgba(70,52,30,.35)');dot(og,p,r,'rgba(28,20,12,.4)')}
  /* lava cracks around Zark's ground */
  og.lineCap=eg.lineCap='round';
  const crack=(x,z,a,len,w,depth)=>{const pts=[[x,z]];for(let s=0;s<len;s+=6){a+=(rnd()-.5)*.9;x+=Math.sin(a)*6;z+=Math.cos(a)*6;pts.push([x,z]);if(depth<2&&rnd()<.12)crack(x,z,a+(rnd()<.5?1:-1)*(.6+rnd()*.6),len*.45,w*.6,depth+1)}
    line(og,OP,pts,w*2.4*ox,'rgba(18,6,2,.85)');eg.shadowColor='#ff3a00';eg.shadowBlur=6;line(eg,OP,pts,w*ox,'#ff6418');eg.shadowBlur=0;line(og,OP,pts,w*ox,'#ff7a28')};
  if(!NOSC)for(let i=0;i<26;i++){const a=rnd()*7,r=40+rnd()*150;crack(IH[0]+Math.cos(a)*r,IH[1]+Math.sin(a)*r,rnd()*7,40+rnd()*90,1.6+rnd()*1.2,0)}
  const blockers=[],marks=[];
  const pools=[];if(!NOSC)for(let n=0,i=0;n<7&&i<200;i++){const a=rnd()*7,r=110+rnd()*120,p=[IH[0]+Math.cos(a)*r,IH[1]+Math.sin(a)*r],rr=6+rnd()*7;if(Math.abs(p[0])>W-20||Math.abs(p[1])>D-20||segD(p[0],p[1],river)<30||roads.some(q=>segD(p[0],p[1],q)<rr+10))continue;
    dot(og,p,rr+3,'rgba(30,10,4,.9)');dot(og,p,rr,'#ff6a1a');dot(eg,p,rr,'#ff7a20');dot(eg,p,rr*.55,'#ffd060');pools.push({x:p[0],z:p[1],r:rr});n++}
  /* infernal sigil inside Zark's fort */
  if(!NOSC){const [a,b]=OP([IC.x,IC.z]),R=24*ox;[og,eg].forEach((g,k)=>{g.strokeStyle=k?'#ff3010':'#a01808';g.lineWidth=2.4*ox;g.beginPath();g.arc(a,b,R,0,7);g.stroke();g.beginPath();g.arc(a,b,R*.72,0,7);g.stroke();g.beginPath();for(let i=0;i<=5;i++){const t=i*Math.PI*4/5-Math.PI/2;g[i?'lineTo':'moveTo'](a+Math.cos(t)*R*.72,b+Math.sin(t)*R*.72)}g.stroke()})}
  /* a city's paving, under its streets */
  if(LY.city){const c=LY.city,[a,b]=OP([(c.c[0]-c.hw)*SC-10,(c.c[1]-c.hd)*SC-10]);og.fillStyle=ST?'rgba(70,80,130,.45)':DS?'rgba(200,170,120,.4)':MT?'rgba(40,30,28,.5)':'rgba(150,140,120,.42)';og.fillRect(a,b,(c.hw*2*SC+20)*ox,(c.hd*2*SC+20)*ox)}
  /* roads: dirt, paved near the Sanctum */
  roads.forEach(r=>{line(og,OP,r,16*ox,TH.road[0]);line(og,OP,r,10*ox,TH.road[1])});
  og.save();og.beginPath();{const [a,b]=OP(SH);og.arc(a,b,190*ox,0,7)}og.clip();
  roads.forEach(r=>{line(og,OP,r,15*ox,'rgba(240,232,210,.95)');line(og,OP,r,1*ox,'rgba(150,130,90,.6)')});og.restore();
  /* the Sanctum plaza: marble tiles and a golden sun */
  if(SC_){const c=SC_,[a,b]=OP([c.x-c.hw+6,c.z-c.hd+6]),w=(c.hw-6)*2*ox,h=(c.hd-6)*2*ox;og.fillStyle='rgba(236,228,206,.93)';og.fillRect(a,b,w,h);og.strokeStyle='rgba(150,135,100,.5)';og.lineWidth=1;
    for(let x=0;x<=w;x+=7*ox){og.beginPath();og.moveTo(a+x,b);og.lineTo(a+x,b+h);og.stroke()}for(let y=0;y<=h;y+=7*ox){og.beginPath();og.moveTo(a,b+y);og.lineTo(a+w,b+y);og.stroke()}
    const [sx,sy]=OP([c.x,c.z]);[og,eg].forEach((g,k)=>{g.fillStyle=k?'#5a4008':'#e0b030';g.strokeStyle=k?'#806010':'#c89018';g.lineWidth=2*ox;g.beginPath();g.arc(sx,sy,14*ox,0,7);g.fill();for(let i=0;i<16;i++){const t=i/16*Math.PI*2;g.beginPath();g.moveTo(sx+Math.cos(t)*16*ox,sy+Math.sin(t)*16*ox);g.lineTo(sx+Math.cos(t)*(i%2?24:30)*ox,sy+Math.sin(t)*(i%2?24:30)*ox);g.stroke()}})}
  /* lakes: a reedy shore, deep water, a pale shine; units can't walk into them */
  for(const l of LK){const [a,b]=OP([l.x,l.z]),ang=Math.atan2(l.s,l.c);og.save();og.translate(a,b);og.rotate(ang);
    const ell=(rx,rz,col)=>{og.fillStyle=col;og.beginPath();og.ellipse(0,0,rx*ox,rz*ox,0,0,7);og.fill()};
    ell(l.rx+9,l.rz+9,TH.river[0]);ell(l.rx,l.rz,TH.river[1]);ell(l.rx*.55,l.rz*.4,'rgba(120,180,220,.35)');og.restore();
    for(let gx=-l.rx;gx<=l.rx;gx+=9)for(let gz=-l.rz;gz<=l.rz;gz+=9){const x=l.x+gx*l.c-gz*l.s,z=l.z+gx*l.s+gz*l.c;if(lakeE(x,z,l)<.92)blockers.push({x,z,r:7})}
    marks.push({x:l.x,z:l.z,r:Math.min(l.rx,l.rz),c:TH.map})}
  /* river with reedy banks, bridge decks painted over it */
  line(og,OP,river,30*ox,TH.river[0]);line(og,OP,river,13*ox,TH.river[1]);line(og,OP,river,4*ox,TH.river[2]);if(TH.glow){eg.shadowColor=TH.glowC||'#ff2010';eg.shadowBlur=8;line(eg,OP,river,12*ox,TH.glow);eg.shadowBlur=0}
  for(const [x,z,a] of bridges){og.save();const [px,py]=OP([x,z]);og.translate(px,py);og.rotate(-a);og.fillStyle='#6a4a2a';og.fillRect(-6*ox,-17*ox,12*ox,34*ox);og.strokeStyle='rgba(30,18,8,.7)';og.lineWidth=1;for(let y=-17;y<=17;y+=2.2){og.beginPath();og.moveTo(-6*ox,y*ox);og.lineTo(6*ox,y*ox);og.stroke()}og.restore()}
  const ot=C.tex(oc),et=C.tex(ec);ot.anisotropy=4;
  const overMat=new THREE.MeshLambertMaterial({map:ot,emissive:0xffffff,emissiveMap:et,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});
  const over=new THREE.Mesh(shape(new THREE.PlaneGeometry(2*W,2*D,2*W/5,2*D/5),.1),overMat);over.rotation.x=-Math.PI/2;over.renderOrder=1;own(over);
  over.userData.own=true;overMat.userData.extra=et;
  /* ---- props ---- */
  const LM=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c},o));
  const stone=LM(0x8a8478),marble=LM(0xeee6d2),gold=LM(0xe0b438,{emissive:0x3a2600}),basalt=LM(0x3a3230),dark=LM(0x4a4640),glow=new THREE.MeshBasicMaterial({color:0xa060ff}),rock=LM(TH.rock,{flatShading:true});
  const boxes=[],fx=[];marks.push(...pools.map(p=>({x:p.x,z:p.z,r:p.r,c:'rgba(255,110,30,.95)'})));
  const block=(x,z,r,mk)=>{blockers.push({x,z,r});if(mk)marks.push({x,z,r:mk.r??r,c:mk.c})};
  /* keep the ground clear where units start, inside forts, on roads and in the river */
  const starts=[...M.allies,...M.enemies,...(M.thirds||[]),...(M.fourths||[])].map(u=>[u.pos.x*SC,u.pos.z*SC]).concat(['ally','enemy','third','fourth'].flatMap(f=>(M.squads[f]||[]).map(p=>[p.x*SC,p.z*SC])));
  if(M.X)starts.push([M.X[0]*SC,M.X[1]*SC],[M.X[0]*SC,M.X[1]*SC+20],[M.X[0]*SC+20,M.X[1]*SC],[M.X[0]*SC-20,M.X[1]*SC],[M.X[0]*SC,M.X[1]*SC-20]);
  const inCamp=(x,z,m)=>camps.some(c=>Math.abs(x-c.x)<c.hw+m&&Math.abs(z-c.z)<c.hd+m);
  const clear=(x,z,r=0)=>!inLake(x,z,r+8)&&!(CS&&Math.abs(x-CS.x)<CS.hw+70+r&&Math.abs(z-CS.z)<CS.hd+70+r)&&Math.abs(x)<W-8-r&&Math.abs(z)<D-8-r&&!inCamp(x,z,22+r)&&segD(x,z,river)>16+r&&roads.every(q=>segD(x,z,q)>12+r)&&starts.every(([a,b])=>Math.hypot(x-a,z-b)>14+r)&&pools.every(p=>Math.hypot(x-p.x,z-p.z)>p.r+4+r);
  const spot=(test,tries=60)=>{for(let i=0;i<tries;i++){const x=(rnd()-.5)*W*1.94,z=(rnd()-.5)*D*1.94;if(test(x,z))return [x,z]}return null};
  const tower=(x,z,r,h,band,mat)=>{const y=hB(x,z);own(new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r,h,10),(mat||(band?dark:stone)).clone())).position.set(x,y+h/2-.5,z);
    if(band)own(new THREE.Mesh(new THREE.CylinderGeometry(r*.87,r*.87,.6,10),glow.clone())).position.set(x,y+h*.72,z);block(x,z,r+.6,{r,c:'rgba(220,210,190,.8)'})};
  const boulder=(x,z,r,mat)=>{const m=own(new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),(mat||rock).clone()));m.position.set(x,hB(x,z)+r*.35,z);m.scale.y=.7;m.rotation.set(rnd()*3,rnd()*3,rnd()*3);block(x,z,r*.9+.4,{r,c:'rgba(60,46,30,.75)'})};
  const wallBox=(x0,z0,x1,z1,mat,h=7)=>{const cx=(x0+x1)/2,cz=(z0+z1)/2,w=Math.max(3,Math.abs(x1-x0)),d=Math.max(3,Math.abs(z1-z0));
    let lo=1e9,hi=-1e9;for(let i=0;i<=4;i++){const y=hB(lerp(x0,x1,i/4),lerp(z0,z1,i/4));lo=Math.min(lo,y);hi=Math.max(hi,y)}
    const H=h+hi-lo+1.5;own(new THREE.Mesh(new THREE.BoxGeometry(w,H,d),mat.clone())).position.set(cx,lo-1.5+H/2,cz);boxes.push({x:cx,z:cz,hw:w/2,hd:d/2});return hi+h};
  /* flags in each army's colour */
  const flagGeo=new THREE.PlaneGeometry(4.2,2.6);flagGeo.translate(2.1,0,0);
  const flag=(x,z,hex,h=11)=>{const y=hB(x,z),p=own(new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,h,5),dark.clone()));p.position.set(x,y+h/2,z);
    const f=own(new THREE.Mesh(flagGeo.clone(),new THREE.MeshLambertMaterial({color:hex,side:THREE.DoubleSide})));f.userData.keep=true;f.position.set(x,y+h-1.4,z);const ph=rnd()*6;fx.push(t=>{f.rotation.y=Math.sin(t*1.7+ph)*.35+.4;f.scale.y=1+Math.sin(t*3.1+ph)*.06})};
  const fort=(c,mat,hex)=>{const g=11,{x,z,hw,hd}=c;
    for(const s of[-1,1]){wallBox(x-hw,z+s*hd,x-g,z+s*hd,mat);wallBox(x+g,z+s*hd,x+hw,z+s*hd,mat);wallBox(x+s*hw,z-hd,x+s*hw,z-g,mat);wallBox(x+s*hw,z+g,x+s*hw,z+hd,mat)}
    for(const sx of[-1,1])for(const sz of[-1,1]){tower(x+sx*hw,z+sz*hd,3.4,13,false,mat);flag(x+sx*hw,z+sz*hd,hex,19)}
    for(const s of[-1,1]){flag(x+s*(g+2),z-hd-3,hex);flag(x+s*(g+2),z+hd+3,hex);flag(x-hw-3,z+s*(g+2),hex);flag(x+hw+3,z+s*(g+2),hex)}};
  const colFor=(n,a)=>st.cols?.[n]||C.forceCol(n,a),colOf=hq=>hq===HA?colFor(st.allyCmd,true):hq===HT?colFor(st.thirdCmd,false):hq===HF?colFor(st.fourthCmd,false):colFor(st.enemyCmd,false);
  /* the castle a chapter with castle defends (the HQ of that leader's side): high walls with battlements, great towers,
     a keep at the back with lit windows, and fires at its gates */
  const castle=(c,hex)=>{const g=11,{x,z,hw,hd}=c,cm=LM(TH.castle||0xb4b0c0),roof=LM(0x2c2a3a),H=13;
    /* battlements along the top of a wall (top: the height of its top) */
    const merlons=(x0,z0,x1,z1,top)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.floor(L/4.2);for(let i=0;i<=n;i++){const t=i/n;own(new THREE.Mesh(new THREE.BoxGeometry(1.8,1.8,1.8),cm.clone())).position.set(lerp(x0,x1,t),top+.9,lerp(z0,z1,t))}};
    const cwall=(x0,z0,x1,z1)=>merlons(x0,z0,x1,z1,wallBox(x0,z0,x1,z1,cm,H));
    for(const s of[-1,1]){cwall(x-hw,z+s*hd,x-g,z+s*hd);cwall(x+g,z+s*hd,x+hw,z+s*hd);cwall(x+s*hw,z-hd,x+s*hw,z-g);cwall(x+s*hw,z+g,x+s*hw,z+hd)}
    const turret=(tx,tz,r,h)=>{const y=hB(tx,tz);own(new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.1,h,10),cm.clone())).position.set(tx,y+h/2-1,tz);own(new THREE.Mesh(new THREE.ConeGeometry(r*1.3,r*2.2,10),roof.clone())).position.set(tx,y+h-1+r*1.1,tz);block(tx,tz,r+.6,{r,c:'rgba(220,210,190,.8)'})};
    for(const sx of[-1,1])for(const sz of[-1,1]){turret(x+sx*hw,z+sz*hd,5,22);flag(x+sx*hw,z+sz*hd,hex,32)}
    for(const s of[-1,1]){turret(x+s*(g+3),z-hd,3.2,17);turret(x+s*(g+3),z+hd,3.2,17);turret(x-hw,z+s*(g+3),3.2,17);turret(x+hw,z+s*(g+3),3.2,17)}
    /* the keep, at the back of the castle (away from the enemy) */
    const bk=c===camps[0]?-1:1,kx=x+toE.x*bk*34,kz=z+toE.y*bk*34,K=14,y0=hB(kx,kz);
    const kt=wallBox(kx-K,kz-K,kx+K,kz+K,cm,26);
    for(const sx of[-1,1])for(const sz of[-1,1])turret(kx+sx*K,kz+sz*K,3.6,kt-y0+8);
    for(const [ax,az,bx,bz] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])merlons(kx+ax*K*.86,kz+az*K*.86,kx+bx*K*.86,kz+bz*K*.86,kt);
    const win=new THREE.MeshBasicMaterial({color:0xffc860});
    for(const [nx,nz] of [[1,0],[-1,0],[0,1],[0,-1]])for(const yy of [9,17])for(const o of [-6,0,6]){const w=own(new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.4),win.clone()));
      w.position.set(kx+nx*(K+.06)+nz*o,y0+yy,kz+nz*(K+.06)+nx*o);w.rotation.y=Math.atan2(nx,nz)}
    flag(kx,kz,hex,40);
    /* the glow of its fires and windows on its walls */
    const gl=new THREE.PointLight(0xffa050,st.night?1.6:.6,190,1);gl.position.set(x,hB(x,z)+24,z);world.add(gl);
    /* fires at its gates, lit once the braziers below are defined */
    c.fires=[];for(const [gx,gz] of [[x-hw,z],[x+hw,z],[x,z-hd],[x,z+hd]])for(const s of[-1,1])c.fires.push([gx===x?gx+s*(g+3):gx+Math.sign(gx-x)*6,gz===z?gz+s*(g+3):gz+Math.sign(gz-z)*6])};
  if(SC_)fort(SC_,marble,colOf(SH));if(IC===CS)castle(IC,colOf(IH));else fort(IC,basalt,colOf(IH));
  for(const c of camps)if(c!==SC_&&c!==IC){const k=[c.x,c.z].join(),hx=colOf(k===HA.join()?HA:HF&&k===HF.join()?HF:HT);c===CS?castle(c,hx):fort(c,stone,hx)}
  /* the gate of light an escaping commander runs for: a ring of gold on the ground and a beam up into the sky */
  if(M.X){const x=M.X[0]*SC,z=M.X[1]*SC,y=hB(x,z),gm=o=>new THREE.MeshBasicMaterial(Object.assign({color:0xffb830,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false},o));
    const beam=own(new THREE.Mesh(new THREE.CylinderGeometry(9,13,140,20,1,true),gm({opacity:.16,side:THREE.DoubleSide})));beam.position.set(x,y+70,z);
    const core=own(new THREE.Mesh(new THREE.CylinderGeometry(3,4,140,12,1,true),gm({opacity:.32,color:0xffe090})));core.position.set(x,y+70,z);
    const ring=own(new THREE.Mesh(new THREE.TorusGeometry(16,1.1,8,40),gm({opacity:.9})));ring.rotation.x=Math.PI/2;ring.position.set(x,y+.6,z);
    marks.push({x,z,r:14,c:'rgba(255,224,110,.95)'});fx.push(t=>{ring.rotation.z=t*.6;beam.material.opacity=.13+Math.sin(t*2.4)*.05;core.scale.x=core.scale.z=1+Math.sin(t*3.1)*.12})}
  /* the Sanctum spire with its sun */
  if(SC_){const [x,z]=[SC_.x,SC_.z],y=hB(x,z);own(new THREE.Mesh(new THREE.CylinderGeometry(3.4,6,46,12),marble.clone())).position.set(x,y+22,z);
    for(const k of[.25,.55,.85])own(new THREE.Mesh(new THREE.CylinderGeometry(lerp(6,3.4,k)+.25,lerp(6,3.4,k)+.25,1.1,12),gold.clone())).position.set(x,y+46*k-1,z);
    const sun=new THREE.Group();sun.position.set(x,y+52,z);
    const core=new THREE.Mesh(new THREE.SphereGeometry(3,12,8),new THREE.MeshBasicMaterial({color:0xfff0a0}));core.userData.own=true;
    const halo=new THREE.Mesh(new THREE.TorusGeometry(6,.5,6,32),new THREE.MeshBasicMaterial({color:0xffc830}));halo.userData.own=true;
    const halo2=new THREE.Mesh(new THREE.TorusGeometry(8,.3,6,32),new THREE.MeshBasicMaterial({color:0xffe080}));halo2.userData.own=true;sun.add(core,halo,halo2);world.add(sun);
    fx.push(t=>{halo.rotation.set(t*.6,t*.9,0);halo2.rotation.set(-t*.4,0,t*.7);core.scale.setScalar(1+Math.sin(t*2)*.06)});block(x,z,6.6,{r:6,c:'rgba(255,220,120,.95)'})}
  /* braziers and golden obelisks on the Sanctum roads */
  const fireMat=(()=>{const [c,g]=C.cvs(32,64),gr=g.createRadialGradient(16,44,0,16,40,30);gr.addColorStop(0,'#fff6c0');gr.addColorStop(.3,'rgba(255,190,60,.95)');gr.addColorStop(.7,'rgba(255,90,10,.5)');gr.addColorStop(1,'rgba(255,40,0,0)');g.fillStyle=gr;g.fillRect(0,0,32,64);return new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false})})();
  const brazier=(x,z)=>{const y=hB(x,z);own(new THREE.Mesh(new THREE.CylinderGeometry(.35,.6,2.6,6),dark.clone())).position.set(x,y+1.3,z);own(new THREE.Mesh(new THREE.CylinderGeometry(1.1,.5,.8,8),gold.clone())).position.set(x,y+2.9,z);
    const f=new THREE.Sprite(fireMat);f.position.set(x,y+4.1,z);world.add(f);const ph=rnd()*9;fx.push(t=>{const s=1+Math.sin(t*13+ph)*.12+Math.sin(t*7.3+ph)*.1;f.scale.set(2.2*s,3.4*s,1)});block(x,z,1.2)};
  if(CS)for(const [x,z] of CS.fires)brazier(x,z);
  if(SC_)[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const c=SC_;for(const s of[-1,1]){const gx=c.x+a*(c.hw+5)+(b?s*14:0),gz=c.z+b*(c.hd+5)+(a?s*14:0);brazier(gx,gz)}});
  if(SC_)for(const s of[-1,1])for(const t of[-1,1])brazier(SC_.x+s*20,SC_.z+t*16);
  const obeliskGeo=(()=>{const g=new THREE.CylinderGeometry(.7,1.2,9,4);g.translate(0,4.5,0);g.rotateY(Math.PI/4);return g})(),capGeo=(()=>{const g=new THREE.ConeGeometry(.75,1.6,4);g.translate(0,9.8,0);g.rotateY(Math.PI/4);return g})();
  const obs=[];
  roads.forEach(rd=>{for(let i=0;i<rd.length-1;i++){const [ax,az]=rd[i],[bx,bz]=rd[i+1],L=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/L,nz=(bx-ax)/L;
    for(let d=15;d<L;d+=30){const px=ax+(bx-ax)*d/L,pz=az+(bz-az)*d/L;if(Math.hypot(px-SH[0],pz-SH[1])>200||inCamp(px,pz,4))continue;
      for(const s of[-1,1]){const x=px+nx*s*11,z=pz+nz*s*11;if(segD(x,z,river)<14)continue;obs.push({x,y:hB(x,z)-.3,z,s:1});block(x,z,1.5,{r:1.4,c:'rgba(255,230,150,.95)'})}}}});

  /* mesas: big layered rock plateaus */
  const strata=TH.strata.map(c=>c.map(v=>v*v));
  const mesa=(x,z,r,h)=>{
    const g=new THREE.CylinderGeometry(r*.78,r,h,11,4),pa=g.attributes.position,col=new Float32Array(pa.count*3),f1=rnd()*6,f2=rnd()*6;
    for(let i=0;i<pa.count;i++){const vx=pa.getX(i),vy=pa.getY(i),vz=pa.getZ(i),an=Math.atan2(vz,vx),k=1+.14*Math.sin(3*an+f1)+.09*Math.sin(5*an+f2)+.05*Math.sin(9*an+vy);pa.setXYZ(i,vx*k,vy,vz*k);col.set(strata[Math.max(0,Math.floor((vy/h+.5)*7))%4],i*3)}
    g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
    const m=own(new THREE.Mesh(g,LM(0xffffff,{vertexColors:true,flatShading:true})));m.position.set(x,hB(x,z)+h/2-2,z);m.rotation.y=rnd()*6;block(x,z,r*1.06,{r:r*1.05,c:'rgba(120,84,52,.95)'})};
  for(let n=0;n<(LY.mesas??8);n++){const p=spot((x,z)=>clear(x,z,30)&&Math.hypot(x-SH[0],z-SH[1])>150);if(!p)break;const [x,z]=p;mesa(x,z,16+rnd()*14,10+rnd()*16)}
  /* cliffs along the ridges, broken where a road crosses: the passes */
  const cliffOk=(x,z,r)=>Math.abs(x)<W-6&&Math.abs(z)<D-6&&roadD(x,z)>r+20&&segD(x,z,river)>r+16&&!inCamp(x,z,r+14)&&starts.every(([a,b])=>Math.hypot(x-a,z-b)>r+8)&&!(CS&&Math.abs(x-CS.x)<CS.hw+60+r&&Math.abs(z-CS.z)<CS.hd+60+r);
  for(const rg of RG)for(let i=0;i<rg.length-1;i++){const [ax,az]=rg[i],[bx,bz]=rg[i+1],L=Math.hypot(bx-ax,bz-az);
    for(let d=0;d<L;d+=12){const x=ax+(bx-ax)*d/L+(rnd()-.5)*5,z=az+(bz-az)*d/L+(rnd()-.5)*5,r=9+rnd()*5;if(cliffOk(x,z,r))mesa(x,z,r,16+rnd()*14)}}
  /* the plateau's rim: rocks all round its edge, open where the roads climb up */
  if(PLT)for(let a=0;a<Math.PI*2;a+=11/(PLT.r+6)){const x=PLT.x+Math.cos(a)*(PLT.r+6),z=PLT.z+Math.sin(a)*(PLT.r+6),r=6+rnd()*4;if(cliffOk(x,z,r))mesa(x,z,r,8+rnd()*8)}
  /* ruins of an older temple: columns, some broken, and fallen drums */
  const colGeo=new THREE.CylinderGeometry(1,1.12,1,10);colGeo.translate(0,.5,0);const cols=[],drums=[];
  for(let n=0;n<(LY.ruins??6);n++){const p=spot((x,z)=>clear(x,z,18));if(!p)break;const [x,z]=p,rot=rnd()*3,w=8+rnd()*6,d=12+rnd()*8;
    {const [a,b]=OP([x,z]);og.save();og.translate(a,b);og.rotate(-rot);og.fillStyle='rgba(200,190,170,.55)';og.fillRect(-(w+3)*ox,-(d+3)*ox,(w+3)*2*ox,(d+3)*2*ox);og.restore()}
    for(let i=-2;i<=2;i++)for(const s of[-1,1]){if(rnd()<.2)continue;const lx=s*w,lz=i*d/2,cx=x+lx*Math.cos(rot)+lz*Math.sin(rot),cz=z-lx*Math.sin(rot)+lz*Math.cos(rot),hh=rnd()<.45?1.5+rnd()*4:9+rnd()*2;cols.push({x:cx,y:hB(cx,cz)-.4,z:cz,s:1,sy:hh});block(cx,cz,1.5,{r:1.4,c:'rgba(225,220,205,.95)'})}
    for(let i=0;i<4;i++){const cx=x+(rnd()-.5)*w*3,cz=z+(rnd()-.5)*d*2.4;drums.push({x:cx,y:hB(cx,cz)+.9,z:cz,s:1,sy:2+rnd()*3,rz:Math.PI/2,ry:rnd()*6})}}
  /* colonnade round the Sanctum plaza */
  if(SC_){const c=SC_;for(let x=-c.hw+14;x<=c.hw-14;x+=14)for(const s of[-1,1]){if(Math.abs(x)<18)continue;const cx=c.x+x,cz=c.z+s*(c.hd-12);cols.push({x:cx,y:hB(cx,cz)-.4,z:cz,s:.9,sy:10});block(cx,cz,1.4)}}
  /* a city: houses in blocks along its streets, some of them burnt-out shells */
  if(LY.city){const c=LY.city,cx=c.c[0]*SC,cz=c.c[1]*SC,hw=c.hw*SC,hd=c.hd*SC,wallM=LM(AR?0xeee8d8:ST?0x7a84b4:DS?0xd0a878:MT?0x3e302e:0xb8a88e),roofM=LM(ST?0x2a3470:DS?0xa0603a:MT?0x1c1210:0x8e3e2c);
    const roofG=new THREE.ConeGeometry(Math.SQRT2,1,4);roofG.rotateY(Math.PI/4);
    for(let x=cx-hw;x<=cx+hw;x+=26)for(let z=cz-hd;z<=cz+hd;z+=26){if(rnd()<.12)continue;const w=6+rnd()*5,d=6+rnd()*5,x0=x+(rnd()-.5)*5,z0=z+(rnd()-.5)*5,m=Math.max(w,d);
      if(Math.abs(x0)>W-20||Math.abs(z0)>D-20||roadD(x0,z0)<m+7||inCamp(x0,z0,m+6)||segD(x0,z0,river)<m+12||starts.some(([a,b])=>Math.hypot(x0-a,z0-b)<m+5)||(CS&&Math.abs(x0-CS.x)<CS.hw+40&&Math.abs(z0-CS.z)<CS.hd+40))continue;
      const ruin=rnd()<.22,top=wallBox(x0-w,z0-d,x0+w,z0+d,wallM,ruin?2+rnd()*3:6+rnd()*7);
      if(!ruin&&AR){if(rnd()<.45){const dm=own(new THREE.Mesh(new THREE.SphereGeometry(Math.min(w,d)*.8,14,8,0,6.3,0,1.6),gold.clone()));dm.position.set(x0,top,z0)}}
      else if(!ruin){const rh=4+rnd()*3,rf=own(new THREE.Mesh(roofG.clone(),roofM.clone()));rf.scale.set(w*1.08,rh,d*1.08);rf.position.set(x0,top+rh/2,z0)}}
    roofG.dispose()}
  const inst=(geo,mat,items,colors)=>{if(!items.length)return;const m=new THREE.InstancedMesh(geo,mat,items.length),o=new THREE.Object3D(),c=new THREE.Color();
    items.forEach((it,i)=>{o.position.set(it.x,it.y,it.z);o.rotation.set(it.rx||0,it.ry||0,it.rz||0);o.scale.set(it.s*(it.sx||1),it.s*(it.sy||1),it.s*(it.sx||1));o.updateMatrix();m.setMatrixAt(i,o.matrix);if(colors)m.setColorAt(i,c.setRGB(...colors(it,i)))});
    m.frustumCulled=false;own(m);return m};
  /* bridges: plank deck, posts and rails */
  const posts=[],bridgeParts=[];
  for(const [x,z,a] of bridges){const y=hB(x,z),deck=own(new THREE.Mesh(new THREE.BoxGeometry(12,.5,36),LM(0x8a6238)));deck.position.set(x,y+.12,z);deck.rotation.y=a;deck.userData.keep=true;
    const bp={deck,rails:[],p0:posts.length,y};bridgeParts.push(bp);
    for(const s of[-1,1]){const px=x+Math.cos(a)*s*5.6,pz=z-Math.sin(a)*s*5.6,r=own(new THREE.Mesh(new THREE.BoxGeometry(.22,.22,36),LM(0x6a4628)));r.position.set(px,y+1.25,pz);r.rotation.y=a;r.userData.keep=true;bp.rails.push(r);
      for(let d=-17;d<=17;d+=4.25)posts.push({x:px+Math.sin(a)*d,y:y,z:pz+Math.cos(a)*d,s:1})}
    bp.p1=posts.length}
  {const pg=new THREE.CylinderGeometry(.16,.18,1.4,5);pg.translate(0,.7,0);const pm=inst(pg,LM(0x5a3a1e),posts);bridgeParts.forEach(bp=>bp.posts=pm)}
  /* a destroyed bridge: the river painted back where its deck was */
  const paintGap=(x,z,a)=>{og.save();const [px,py]=OP([x,z]);og.translate(px,py);og.rotate(-a);og.beginPath();og.rect(-7.5*ox,-19*ox,15*ox,38*ox);og.restore();og.save();og.clip();
    og.clearRect(0,0,1024,768);roads.forEach(r=>{line(og,OP,r,16*ox,TH.road[0]);line(og,OP,r,10*ox,TH.road[1])});
    line(og,OP,river,30*ox,TH.river[0]);line(og,OP,river,13*ox,TH.river[1]);line(og,OP,river,4*ox,TH.river[2]);og.restore();
    ot.needsUpdate=true};
  inst(colGeo,LM(0xe6dfcc),cols);inst(obeliskGeo,marble.clone(),obs);inst(capGeo,gold.clone(),obs);inst(colGeo.clone(),LM(0xd6cfbb),drums);
  /* trees: cypress and broadleaf by the water and in the meadows, dead trees on Zark's ground */
  const part=(g,hex)=>{g=g.index?g.toNonIndexed():g;const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
  const merge=parts=>{let n=0;parts.forEach(g=>n+=g.attributes.position.count);const out=new THREE.BufferGeometry();['position','normal','color'].forEach(k=>{const a=new Float32Array(n*3);let o=0;parts.forEach(g=>{a.set(g.attributes[k].array,o);o+=g.attributes[k].array.length});out.setAttribute(k,new THREE.BufferAttribute(a,3))});return out};
  const T=(g,x,y,z,rx=0,rz=0)=>{g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return g};
  const cypress=merge([part(T(new THREE.CylinderGeometry(.22,.32,2,5),0,1,0),TH.trunk),part(T(new THREE.ConeGeometry(1.5,8,7),0,6,0),TH.fol[0])]);
  const broad=merge([part(T(new THREE.CylinderGeometry(.3,.45,3.4,6),0,1.7,0),TH.trunk),part(T(new THREE.IcosahedronGeometry(2.6,0),0,5,0),TH.fol[1]),part(T(new THREE.IcosahedronGeometry(1.8,0),1.4,4.2,.6),TH.fol[2])]);
  const deadT=merge([part(T(new THREE.CylinderGeometry(.18,.42,6,5),0,3,0),0x221a16),part(T(new THREE.CylinderGeometry(.08,.16,3,4),.9,5.2,0,0,-.8),0x221a16),part(T(new THREE.CylinderGeometry(.07,.14,2.6,4),-.8,4.4,.3,.3,.9),0x221a16),part(T(new THREE.CylinderGeometry(.06,.1,2,4),.2,6.4,-.5,-.7,0),0x221a16)]);
  const treeMat=LM(0xffffff,{vertexColors:true,flatShading:true});
  const trees={c:[],b:[],d:[]};
  const TB=LY.trees??1;for(let i=0;i<5000*TB&&trees.c.length+trees.b.length+trees.d.length<420*TB;i++){const x=(rnd()-.5)*W*1.96,z=(rnd()-.5)*D*1.96;if(!clear(x,z,-6))continue;const q=zone(x,z);
    if(TH.dead){if(rnd()<.12){trees.d.push({x,y:hB(x,z)-.2,z,s:.8+rnd()*.6,ry:rnd()*6});block(x,z,.8,{r:1.4,c:'rgba(20,14,10,.8)'})}continue}
    if(q.f>.55&&!NOSC){if(rnd()<.35){trees.d.push({x,y:hB(x,z)-.2,z,s:.8+rnd()*.6,ry:rnd()*6});block(x,z,.8,{r:1.4,c:'rgba(20,14,10,.8)'})}continue}
    const g=(TH.dry?q.w*.8:Math.max(q.w,q.m))*(1-q.s);if(rnd()>g*.9)continue;const t=rnd()<.45?'c':'b';trees[t].push({x,y:hB(x,z)-.2,z,s:.75+rnd()*.7,ry:rnd()*6});block(x,z,.9,{r:2.4,c:'rgba(40,90,30,.9)'})}
  /* dense woods (LY.forest) */
  for(const f of LY.forest||[]){const wx=f.c[0]*SC,wz=f.c[1]*SC,wr=f.r*SC;for(let i=0,n=0;i<wr*wr*.09&&n<wr*wr*.042;i++){const a=rnd()*7,r=Math.sqrt(rnd())*wr,x=wx+Math.cos(a)*r,z=wz+Math.sin(a)*r;if(!clear(x,z,-8))continue;n++;
    if(TH.dead){trees.d.push({x,y:hB(x,z)-.2,z,s:.8+rnd()*.6,ry:rnd()*6});block(x,z,.8,{r:1.4,c:'rgba(20,14,10,.8)'});continue}
    const t=rnd()<.5?'c':'b';trees[t].push({x,y:hB(x,z)-.2,z,s:.85+rnd()*.7,ry:rnd()*6});block(x,z,.9,{r:2.4,c:'rgba(40,90,30,.9)'})}}
  const tint=()=>{const k=.8+rnd()*.4;return [k,k*(.92+rnd()*.16),k*(.85+rnd()*.2)]};
  inst(cypress,treeMat,trees.c,tint);inst(broad,treeMat.clone(),trees.b,tint);inst(deadT,treeMat.clone(),trees.d);
  /* grass tufts and flowers */
  const tuft=(()=>{const parts=[];for(let i=0;i<3;i++){const g=new THREE.BufferGeometry(),a=i*Math.PI/3,c=Math.cos(a)*.55,s=Math.sin(a)*.55;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-c,0,-s,c,0,s,0,1.1,0]),3));g.computeVertexNormals();parts.push(part(g,0xffffff))}
    const m=merge(parts),n=m.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);return m})();
  const tufts=[];for(let i=0;i<9000&&tufts.length<2600;i++){const x=(rnd()-.5)*W*1.98,z=(rnd()-.5)*D*1.98,q=zone(x,z),g=TH.dead?0:(TH.dry?q.w*.5+q.m*.05:Math.max(q.w,q.m))*(1-q.f)*(1-q.s*.7);if(rnd()>g||segD(x,z,river)<8||inCamp(x,z,0))continue;tufts.push({x,y:hB(x,z)-.05,z,s:.7+rnd()*.9,ry:rnd()*6})}
  inst(tuft,LM(0xffffff,{side:THREE.DoubleSide}),tufts,()=>{const r=rnd();return r<.06?[1,.85,.2]:r<.1?[.95,.95,.9]:r<.13?[.85,.3,.5]:(CX?[.12+rnd()*.08,.5+rnd()*.2,.6+rnd()*.15]:ST?[.16+rnd()*.1,.4+rnd()*.2,.8+rnd()*.2]:DS?[.5+rnd()*.15,.55+rnd()*.15,.24+rnd()*.08]:[.3+rnd()*.15,.55+rnd()*.2,.16+rnd()*.08])});
  /* obsidian spikes on Zark's ground, violet crystals on the high ground */
  const spikes=[];if(!NOSC)for(let n=0,i=0;n<34&&i<800;i++){const a=rnd()*7,r=60+rnd()*200,x=IH[0]+Math.cos(a)*r,z=IH[1]+Math.sin(a)*r;if(!clear(x,z,2))continue;n++;
    for(let k=0;k<4+rnd()*4;k++){const sx=x+(rnd()-.5)*7,sz=z+(rnd()-.5)*7,h=2+rnd()*6;spikes.push({x:sx,y:hB(sx,sz)-.3,z:sz,s:1,sx:.5+rnd()*.5,sy:h,rx:(rnd()-.5)*.5,rz:(rnd()-.5)*.5})}block(x,z,4.5,{r:4,c:'rgba(10,6,8,.9)'})}
  const spikeGeo=new THREE.ConeGeometry(1,1,5);spikeGeo.translate(0,.5,0);
  inst(spikeGeo,LM(0x16121a,{emissive:0x300404,flatShading:true}),spikes);
  const crys=[];for(let n=0,i=0;n<(LY.crystals??22)&&i<1800;i++){const p=spot((x,z)=>clear(x,z,3)&&hB(x,z)>.8,1);if(!p)continue;n++;const [x,z]=p;
    for(let k=0;k<3+rnd()*4;k++){const sx=x+(rnd()-.5)*5,sz=z+(rnd()-.5)*5;crys.push({x:sx,y:hB(sx,sz)+.2,z:sz,s:.8+rnd()*.7,sx:.6,sy:2+rnd()*2.2,rx:(rnd()-.5)*.7,rz:(rnd()-.5)*.7,ry:rnd()*3})}block(x,z,3.5,{r:3,c:'rgba(190,110,255,.95)'})}
  const crysMat=LM(0x9a5cff,{emissive:0x4a10a0,flatShading:true,transparent:true,opacity:.9});
  inst(new THREE.OctahedronGeometry(1,0),crysMat,crys);fx.push(t=>{crysMat.emissiveIntensity=.8+Math.sin(t*2.2)*.35});
  fx.push(t=>{overMat.emissiveIntensity=.85+Math.sin(t*1.6)*.15+Math.sin(t*4.1)*.05});
  /* embers drifting up from the lava */
  const emberMat=new THREE.SpriteMaterial({map:sparkMat.map,color:0xff7020,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
  const embers=[];pools.forEach(p=>{for(let i=0;i<8;i++){const s=new THREE.Sprite(emberMat);world.add(s);embers.push({s,p,ph:rnd(),a:rnd()*7,r:rnd()*p.r})}});
  fx.push(t=>{for(const e of embers){const k=(t*.25+e.ph)%1;e.s.position.set(e.p.x+Math.cos(e.a+k*2)*e.r,hB(e.p.x,e.p.z)+k*14,e.p.z+Math.sin(e.a+k*2)*e.r);e.s.scale.setScalar(.6*(1-k)+.1)}});
  /* scattered boulders, coloured by ground; outer ring of towers */
  for(let n=0;n<(LY.boulders??40);n++){const p=spot((x,z)=>clear(x,z,5));if(!p)break;const [x,z]=p,q=zone(x,z),mat=q.f>.5?basalt:q.s>.5?marble:rock,r=2.5+rnd()*5;boulder(x,z,r,mat);if(rnd()<.5)boulder(x+(rnd()-.5)*r*3,z+(rnd()-.5)*r*3,r*(.4+rnd()*.4),mat)}
  if(!AR)for(let i=0;i<48;i++){const side=i%4,x=side<2?(side?1:-1)*(W+16):(rnd()-.5)*2*W,z=side>=2?(side===2?1:-1)*(D+16):(rnd()-.5)*2*D;tower(x,z,2+rnd()*3,8+rnd()*14,false)}
  const wall=(x,z,w,rot)=>{const m=own(new THREE.Mesh(new THREE.BoxGeometry(w,7,3),stone.clone()));m.position.set(x,hB(x,z)+3,z);m.rotation.y=rot};
  if(!AR)for(let i=-9;i<=9;i++){wall(i*42,-(D+30),40,0);wall(i*42,D+30,40,0)}if(!AR)for(let i=-7;i<=7;i++){wall(-(W+30),i*44,42,Math.PI/2);wall(W+30,i*44,42,Math.PI/2)}
  /* mountains on the horizon: a ring that travels with the camera (Archiostal has the station instead) */
  if(AR)station();else{const parts=[];for(let L=0;L<2;L++)for(let i=0;i<34;i++){const a=i/34*Math.PI*2+rnd()*.12+L*.09,r=L?560:470,h=(L?110:60)+rnd()*(L?90:60);
      const g=new THREE.ConeGeometry(h*(.9+rnd()*.5),h,5+Math.floor(rnd()*3));g.rotateY(rnd()*6);g.translate(Math.cos(a)*r,h/2-18,Math.sin(a)*r);parts.push(part(g,TH.mtn[L?0:1]))}
    const ring=own(new THREE.Mesh(merge(parts),new THREE.MeshBasicMaterial({vertexColors:true,fog:false})));ring.userData.keep=true;fx.push(()=>ring.position.set(cam.position.x,0,cam.position.z))}
  /* Archiostal from inside the Sanctum Ring: hull walls with decks of lit windows, teal strips and gold buttresses down the
     long sides of the field; the ring's floor curving up beyond either end and over towards the top; golden ribs arching
     across the glass; stars and the blue glow of Malana in the open sky between */
  function station(){
    const ZW=D+70,XF=W+110,RR=700,keep=m=>{m.userData.keep=true;return own(m)};
    const winT=(()=>{const [c,g]=C.cvs(256,512),R=C.mulberry(77);g.fillStyle='#2a2c34';g.fillRect(0,0,256,512);
      for(let y=6;y<512;y+=12)for(let x=4;x<256;x+=8){if(R()<.35)continue;g.fillStyle=['#ffd890','#9ff0e8','#ffe8c0'][R()*3|0];g.globalAlpha=.5+R()*.5;g.fillRect(x,y,5,6)}
      g.globalAlpha=1;g.fillStyle='#5ff0e0';for(let y=0;y<512;y+=128)g.fillRect(0,y,256,2);const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
    const H0=1500,L0=2*(XF+RR*1.05);winT.repeat.set(L0/160,H0/320);
    for(const s of[-1,1]){const w=keep(new THREE.Mesh(new THREE.PlaneGeometry(L0,H0),new THREE.MeshBasicMaterial({map:winT,fog:false,side:THREE.DoubleSide,color:0xb8bcc8})));w.position.set(0,H0/2-30,s*ZW);w.rotation.x=s*.06;
      for(let x=-L0/2+80;x<L0/2;x+=160){const b=keep(new THREE.Mesh(new THREE.BoxGeometry(6,H0*.6,6),new THREE.MeshBasicMaterial({color:0xc8a040,fog:false})));b.position.set(x,H0*.3-30,s*(ZW-4))}}
    const grassT=(()=>{const [c,g]=C.cvs(512,512),R=C.mulberry(31);g.fillStyle='#4e7a40';g.fillRect(0,0,512,512);
      for(let i=0;i<900;i++){g.fillStyle=R()<.5?'rgba(40,80,34,.6)':'rgba(110,150,80,.45)';g.beginPath();g.arc(R()*512,R()*512,2+R()*9,0,7);g.fill()}
      for(let i=0;i<10;i++){g.fillStyle='rgba(42,90,122,.95)';g.beginPath();g.ellipse(R()*512,R()*512,20+R()*40,8+R()*14,R()*3,0,7);g.fill()}
      for(let i=0;i<60;i++){g.fillStyle='rgba(238,232,216,.9)';g.fillRect(R()*512,R()*512,3+R()*6,3+R()*6)}
      const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
    const pos=[],uv=[],idx=[],NP=40,NZ=8;
    for(const s of[-1,1]){const base=pos.length/3;for(let i=0;i<=NP;i++){const f=i/NP*1.9,x=s*(XF+RR*Math.sin(f)),y=RR*(1-Math.cos(f))-6;
      for(let j=0;j<=NZ;j++){const z=-ZW+2*ZW*j/NZ;pos.push(x,y,z);uv.push(i/NP*6,j/NZ*3)}}
      for(let i=0;i<NP;i++)for(let j=0;j<NZ;j++){const a=base+i*(NZ+1)+j,b=a+NZ+1;idx.push(a,b,a+1,b,b+1,a+1)}}
    const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));fg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));fg.setIndex(idx);
    keep(new THREE.Mesh(fg,new THREE.MeshBasicMaterial({map:grassT,fog:false,side:THREE.DoubleSide,color:0xc0d0c4})));
    const gm=new THREE.MeshBasicMaterial({color:0xe0b438,fog:false});
    for(let x=-XF-RR;x<=XF+RR;x+=150){const r=keep(new THREE.Mesh(new THREE.TorusGeometry(ZW,2.2,6,48,Math.PI),gm.clone()));r.rotation.y=Math.PI/2;r.position.set(x,140,0)}
    const sk=new THREE.Group(),R2=C.mulberry(1400),N=1200,sp=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R2()*Math.PI*2,u=.25+R2()*.75,q=Math.sqrt(1-u*u);sp.set([Math.cos(a)*q*1800,u*1800,Math.sin(a)*q*1800],i*3)}
    const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const pts=new THREE.Points(sg,new THREE.PointsMaterial({size:2,sizeAttenuation:false,color:0xdde6ff,fog:false,depthWrite:false}));pts.userData.own=true;pts.renderOrder=-2;sk.add(pts);
    const [c,g]=C.cvs(256,256),gr=g.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'rgba(170,210,255,1)');gr.addColorStop(.45,'rgba(90,150,220,.75)');gr.addColorStop(.7,'rgba(60,110,190,.25)');gr.addColorStop(1,'rgba(40,80,160,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
    const mal=new THREE.Sprite(new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));mal.position.set(-200,1300,-300);mal.scale.set(700,700,1);sk.add(mal);
    world.add(sk);fx.push(()=>sk.position.set(cam.position.x,0,cam.position.z));B_night.push(mal)}
  /* the night sky's stars and galaxy, which also travel with the camera */
  /* Carax's sky: the crowded stars of the galaxy's heart, and Sagittarius A* itself, a black disc in a ring of fire */
  if(CX&&!st.night){const sk=new THREE.Group(),R2=C.mulberry(1300),N=2200,pos=new Float32Array(N*3),col=new Float32Array(N*3);
    for(let i=0;i<N;i++){const a=R2()*Math.PI*2,u=.04+Math.pow(R2(),.7)*.96,q=Math.sqrt(1-u*u);pos.set([Math.cos(a)*q*540,u*540,Math.sin(a)*q*540],i*3);const cc=new THREE.Color().setHSL(R2()<.5?.08:.62,.6,.6+R2()*.4);col.set([cc.r,cc.g,cc.b],i*3)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
    const pts=new THREE.Points(g,new THREE.PointsMaterial({size:2,sizeAttenuation:false,vertexColors:true,fog:false,depthWrite:false,transparent:true,opacity:.85}));pts.userData.own=true;pts.renderOrder=-2;sk.add(pts);
    const [c,gg]=C.cvs(512,512);gg.translate(256,256);
    /* the glow round it, then the disc seen almost edge-on, the photon ring, and the black shadow over the near side of the disc */
    let gr=gg.createRadialGradient(0,0,40,0,0,250);gr.addColorStop(0,'rgba(255,190,110,.55)');gr.addColorStop(.35,'rgba(255,110,40,.25)');gr.addColorStop(1,'rgba(120,30,60,0)');gg.fillStyle=gr;gg.fillRect(-256,-256,512,512);
    gg.save();gg.scale(1,.24);for(let r=230;r>58;r-=4){const t=(230-r)/172;gg.strokeStyle=`rgba(255,${Math.round(120+t*120)},${Math.round(50+t*170)},${.05+t*.11})`;gg.lineWidth=5;gg.beginPath();gg.arc(0,0,r,0,7);gg.stroke()}gg.restore();
    gg.strokeStyle='rgba(255,240,210,.95)';gg.lineWidth=5;gg.beginPath();gg.arc(0,0,62,0,7);gg.stroke();gg.strokeStyle='rgba(255,170,90,.6)';gg.lineWidth=12;gg.beginPath();gg.arc(0,0,70,0,7);gg.stroke();
    gg.fillStyle='#000';gg.beginPath();gg.arc(0,0,57,0,7);gg.fill();
    gg.save();gg.scale(1,.24);gg.beginPath();gg.rect(-240,0,480,240);gg.clip();for(let r=230;r>58;r-=4){const t=(230-r)/172;gg.strokeStyle=`rgba(255,${Math.round(140+t*110)},${Math.round(70+t*160)},${.08+t*.16})`;gg.lineWidth=5;gg.beginPath();gg.arc(0,0,r,0,Math.PI);gg.stroke()}gg.restore();
    const bh=new THREE.Sprite(new THREE.SpriteMaterial({map:C.tex(c),depthWrite:false,fog:false,transparent:true}));/* it hangs over the far side of the field from your camp, a little off to one side, so it fills the sky ahead of you
       when the battle starts, whichever corner you start in (Zark Lands on Carax, Richards on Carax, custom battles) */
    {let fx_=HE[0]-HA[0],fz=HE[1]-HA[1];const l=Math.hypot(fx_,fz)||1;fx_/=l;fz/=l;bh.position.set(fx_*450+fz*45,55,fz*450-fx_*45)}
    bh.scale.set(320,320,1);bh.material.rotation=-.18;bh.renderOrder=-1;sk.add(bh);
    world.add(sk);fx.push(()=>sk.position.set(cam.position.x,0,cam.position.z));B_night.push(bh)}
  if(st.night){const sk=new THREE.Group(),R2=C.mulberry(1200),N=1400,pos=new Float32Array(N*3),col=new Float32Array(N*3);
    for(let i=0;i<N;i++){const a=R2()*Math.PI*2,u=.06+Math.pow(R2(),.8)*.94,q=Math.sqrt(1-u*u);pos.set([Math.cos(a)*q*540,u*540,Math.sin(a)*q*540],i*3);const cc=new THREE.Color().setHSL(.58+R2()*.08,.7,.6+R2()*.4);col.set([cc.r,cc.g,cc.b],i*3)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
    const pts=new THREE.Points(g,new THREE.PointsMaterial({size:2,sizeAttenuation:false,vertexColors:true,fog:false,depthWrite:false}));pts.userData.own=true;pts.renderOrder=-2;sk.add(pts);
    const [c,gg]=C.cvs(256,256);gg.translate(128,128);const core=gg.createRadialGradient(0,0,0,0,0,40);core.addColorStop(0,'rgba(255,246,230,1)');core.addColorStop(1,'rgba(200,150,255,0)');gg.fillStyle=core;gg.beginPath();gg.arc(0,0,40,0,7);gg.fill();
    for(let i=0;i<2600;i++){const arm=i%2,t=R2()*3.4,a=t*1.9+arm*Math.PI+(R2()-.5)*.5,r=10+t*34+(R2()-.5)*10;gg.fillStyle=`rgba(${150+R2()*100|0},${150+R2()*90|0},255,${.08+R2()*.25})`;gg.fillRect(Math.cos(a)*r,Math.sin(a)*r,1.6,1.6)}
    const gal=new THREE.Sprite(new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.9}));gal.position.set(-140,250,-470);gal.scale.set(280,170,1);gal.material.rotation=.4;gal.renderOrder=-1;sk.add(gal);
    world.add(sk);fx.push(()=>sk.position.set(cam.position.x,0,cam.position.z));B_night.push(gal)}
  /* lamps among the trees along Archiostal's paths, as in Archamus's ending */
  if(AR){const lp=[],glowT=(()=>{const [c,g]=C.cvs(32,32),gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.35,'rgba(255,214,140,.7)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return C.tex(c)})(),lm=new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
    roads.forEach(rd=>{for(let i=0;i<rd.length-1;i++){const [ax,az]=rd[i],[bx,bz]=rd[i+1],L=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/L,nz=(bx-ax)/L;
      for(let d=20;d<L;d+=36){const sd=((d/36|0)%2)?1:-1,x=ax+(bx-ax)*d/L+nx*sd*10,z=az+(bz-az)*d/L+nz*sd*10;if(inCamp(x,z,4)||segD(x,z,river)<14||inLake(x,z,4))continue;
        lp.push({x,y:hB(x,z),z,s:1});const sp=new THREE.Sprite(lm);sp.position.set(x,hB(x,z)+5.4,z);sp.scale.set(4,4,1);world.add(sp);block(x,z,.8)}}});
    const pg=new THREE.CylinderGeometry(.14,.2,5,6);pg.translate(0,2.5,0);inst(pg,LM(0x3a3a40),lp);B_night.push({material:lm})}
  flagGeo.dispose();
  {const parts=[],drop=[];world.updateMatrixWorld(true);
    for(const o of world.children){if(!o.isMesh||o.isInstancedMesh||!o.userData.own||o.userData.keep||o===ground||o===over||!o.material.isMeshLambertMaterial||o.material.transparent||o.material.map)continue;
      const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);
      if(!g.attributes.color){const c=o.material.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3))}
      g.deleteAttribute('normal');g.computeVertexNormals();parts.push(g);drop.push(o)}
    drop.forEach(o=>{o.geometry.dispose();o.material.dispose();world.remove(o)});
    const sb=own(new THREE.Mesh(merge(parts),LM(0xffffff,{vertexColors:true})));sb.frustumCulled=false;parts.forEach(g=>g.dispose())}
  /* blocker grid, so each unit only checks what is near it */
  const grid=new Map(),GC=24,gk=(i,j)=>i*4096+j;
  for(const b of blockers){for(let i=Math.floor((b.x-b.r)/GC);i<=Math.floor((b.x+b.r)/GC);i++)for(let j=Math.floor((b.z-b.r)/GC);j<=Math.floor((b.z+b.r)/GC);j++){const k=gk(i,j);(grid.get(k)||grid.set(k,[]).get(k)).push(b)}}
  const near=(x,z)=>grid.get(gk(Math.floor(x/GC),Math.floor(z/GC)))||[];
  /* units: every army wears its leader's colour */
  /* forces: each side's commander's force first, then allied leaders' forces; each has its own colour and morale stars */
  const forces=[...M.allyForces.map(F=>({side:'ally',name:F.leader,fac:F.fac,col:F.col,mor:F.morale})),...M.enemyForces.map(F=>({side:'enemy',name:F.leader,fac:F.fac,col:F.col,mor:F.morale})),...(M.thirdForces||[]).map(F=>({side:'third',name:F.leader,fac:F.fac,col:F.col,mor:F.morale})),...(M.fourthForces||[]).map(F=>({side:'fourth',name:F.leader,fac:F.fac,col:F.col,mor:F.morale}))];
  const forceOf=(side,k)=>forces.filter(f=>f.side===side)[k||0];
  const allyCol=forces[0].col,enemyCol=forceOf('enemy').col;
  B={st,th:TH,hB,groundCol,near,fx,plaza:SC_,bridges,bridgeParts,paintGap,blockers,boxes,marks,camps,river,roads,units:[],msgs:[],ko:0,time:st.time*60,forces,vec:30,vecT:0,vecTick:0,over:false,paused:false,pSel:0,dm:DM[C.S.diff]||1,t:0,spawnT:25,resShown:false,offKills:0,radarT:0,helpT:0,lastHitT:0,allyCol,enemyCol,map:C.S.map==='Wide map'?'wide':'mini'};
  /* a chapter with alone: the side that fights with no troops at all (true or 'ally': yours; 'enemy': the enemy's) */
  const ALONE=st.alone===true||st.alone==='ally'?'ally':st.alone==='enemy'?'enemy':null;B.alone=ALONE;
  const add=o=>{
    o.force=o.force||forceOf(o.faction);o.col=o.force.col;o.army=o.force.name;
    const sb=o.kind==='officer'&&C.SUBS?.[o.name];if(sb){o.sub=true;o.model=sb.model||undefined}
    if(o.kind!=='grunt'&&st.models?.[o.name])o.model=st.models[o.name]; /* a chapter's own model for them: hooded Archamus */
    const vis=(o.model&&modelUnit(o.model,o.sub&&!sb.keep&&(sb.tint||o.col)))||makeGrunt(o.col,o.kind!=='grunt');
    vis.root.rotation.order='YXZ';world.add(vis.root);
    const u=Object.assign({pos:new THREE.Vector3(o.x,hB(o.x,o.z),o.z),yaw:o.faction==='ally'?Math.atan2(toE.x,toE.y):PARTY(o.faction)?Math.atan2(-o.x,-o.z):Math.atan2(-toE.x,-toE.y),kb:new THREE.Vector2(),cd:Math.random()*1.5,atkT:0,atkD:.42,ph:Math.random()*6,think:Math.random()*.4,dead:false,deadT:0,moving:0,home:new THREE.Vector2(o.x,o.z),off:new THREE.Vector2((rnd()-.5)*9,(rnd()-.5)*9)},o,{root:vis.root,rig:vis.rig,max:o.hp});
    B.units.push(u);return u;
  };
  const rosterId=n=>{const r=C.ROSTER.find(x=>x.n===n);return r&&r.id};
  const stat=k=>(me.st.find(s=>s[0]===k)||[0,70])[1];
  const squad=(lead,n)=>{for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=2.5+rnd()*6;add({faction:lead.faction,force:lead.force,kind:'grunt',name:'Trooper',x:lead.pos.x+Math.cos(a)*r,z:lead.pos.z+Math.sin(a)*r,hp:30,dmg:2.4,speed:4.4,reach:1.9,rad:.45,leader:lead})}};
  M.allies.forEach(mu=>{
    const x=mu.pos.x*SC,z=mu.pos.z*SC,force=forceOf('ally',mu.force),lead=mu.rank==='Leader',top=lead&&!mu.force;let u;
    if(mu.you){u=B.P=add({faction:'ally',force,kind:'player',name:me.n,x,z,hp:150+stat('Life')*2.2,dmg:10+stat('Attack')/9,speed:9+stat('Speed')/40,reach:3.3,rad:.6,model:me.id,cmd:top});if(!top)squad(u,lead?9:6)}
    else{u=add({faction:'ally',force,kind:'officer',name:mu.name,x,z,hp:top?700:lead?520:360,dmg:top?9:lead?8:7,speed:5.4,reach:2.4,rad:.6,model:rosterId(mu.name),cmd:top});squad(u,lead?11:8)}
    if(lead)force.lead=u;
  });
  /* a chapter with tough (Taredesiba I's Siege of Obra-Spira) makes the enemy's officers and leader that much harder to beat */
  const TF=st.tough||1,TD=1+(TF-1)*.6;
  M.enemies.forEach(mu=>{
    const x=mu.pos.x*SC,z=mu.pos.z*SC,force=forceOf('enemy',mu.force),lead=mu.rank==='Leader',top=lead&&!mu.force;
    const u=add({faction:'enemy',force,kind:'officer',name:mu.name,x,z,hp:Math.round((top?380+mu.morale*70:lead?330+mu.morale*50:260+mu.morale*30)*TF),dmg:(top?10:lead?8:7)*TD,speed:5.4,reach:2.4,rad:.6,model:rosterId(mu.name),cmd:top});
    if(ALONE!=='enemy')squad(u,top?14:11);if(lead)force.lead=u;
  });
  /* the third party (and a fourth): its own leader and officers, at its own HQ */
  [...(M.thirds||[]).map(mu=>['third',mu]),...(M.fourths||[]).map(mu=>['fourth',mu])].forEach(([fc,mu])=>{
    const x=mu.pos.x*SC,z=mu.pos.z*SC,force=forceOf(fc,mu.force),lead=mu.rank==='Leader',top=lead&&!mu.force;
    const u=add({faction:fc,force,kind:'officer',name:mu.name,x,z,hp:lead?360+mu.morale*60:240+mu.morale*30,dmg:lead?9:7,speed:5.4,reach:2.4,rad:.6,model:rosterId(mu.name),cmd:top});
    squad(u,lead?12:9);if(lead)force.lead=u;
  });
  /* the loose troop blocks on the briefing map hold their ground, for each side's commander */
  ['ally','enemy','third','fourth'].filter(f=>f!==ALONE).forEach(f=>(M.squads[f]||[]).forEach(p=>squad({faction:f,force:forceOf(f),pos:new THREE.Vector3(p.x*SC,0,p.z*SC)},9)));
  /* garrisons: blocks of troopers posted all over the field, so there is no empty ground anywhere. Each block belongs to
     the army whose HQ is nearest (the enemy's reach furthest), wears the colour of that side's nearest leader, and holds
     its ground until something comes near. The enemy's blocks are the biggest; a side's troops (st.troops) and a
     chapter's tough make them bigger still */
  {const hqs=[['ally',HA,1],['enemy',HE,.8],...(HT?[['third',HT,1]]:[]),...(HF?[['fourth',HF,1]]:[])],SI={ally:0,enemy:1,third:2,fourth:3},BASE={ally:4,enemy:7,third:5,fourth:5},TF=st.tough||1,gr=C.mulberry(st.seed*19+7),GS=78;
    for(let gx=-W+40;gx<=W-40;gx+=GS)for(let gz=-D+40;gz<=D-40;gz+=GS){const x=gx+(gr()-.5)*GS*.6,z=gz+(gr()-.5)*GS*.6;
      if(camps.some(c=>Math.abs(x-c.x)<c.hw+12&&Math.abs(z-c.z)<c.hd+12))continue;
      if(segD(x,z,river)<RIVER_HW+14||boxes.some(b=>Math.abs(x-b.x)<b.hw+6&&Math.abs(z-b.z)<b.hd+6)||near(x,z).some(b=>Math.hypot(x-b.x,z-b.z)<b.r+6))continue;
      let side=null,bd=1e9;for(const [sd,p,k] of hqs){const d=Math.hypot(x-p[0],z-p[1])*k;if(d<bd){bd=d;side=sd}}
      /* a chapter with alone (the Prime Secretary's last): no troops for his side anywhere */
      if(side===ALONE)continue;
      let ld=null;bd=1e9;for(const u of B.units)if(u.faction===side&&u.kind!=='grunt'&&u.force.lead===u){const d=Math.hypot(x-u.pos.x,z-u.pos.z);if(d<bd){bd=d;ld=u}}
      const n=Math.round(BASE[side]*(.6+.6*(st.troops[SI[side]]??.7))*(side==='enemy'?TF:1));
      squad({faction:side,force:ld?ld.force:forceOf(side),pos:new THREE.Vector3(x,0,z)},n)}}
  B.allyCmd=B.units.find(u=>u.faction==='ally'&&u.cmd);B.enemyCmd=B.units.find(u=>u.faction==='enemy'&&u.cmd);B.thirdCmd=B.units.find(u=>u.faction==='third'&&u.cmd);B.fourthCmd=B.units.find(u=>u.faction==='fourth'&&u.cmd);
  /* armies at peace (truce), the leader whose fall loses the battle (protect, unless he is your own commander), and the
     one the enemy's officers march on (besiege) */
  {const sideOf=n=>forces.find(f=>f.name===n)?.side;B.peace=new Set();const [ta,tb]=(st.truce||[]).map(sideOf);if(ta&&tb&&ta!==tb){B.peace.add(ta+'|'+tb);B.peace.add(tb+'|'+ta)}
    const lead=n=>n&&B.units.find(u=>u.name===n&&u.kind!=='grunt'&&u.force.lead===u);B.protU=lead(st.protect);if(B.protU===B.allyCmd||B.protU===B.P)B.protU=null;B.siegeU=lead(st.besiege)}
  /* the castle (a chapter with castle): who holds it and who attacks it */
  if(CS){const def=CI===0?'ally':CI===2?'third':'enemy',atk=def==='enemy'?'ally':'enemy';B.castle={c:CS,atk,def,hp:100,lv:0}}$('#bCst').classList.toggle('on',!!CS);
  /* a chapter with defect: the officer who changes sides part way through, and the side he goes over to */
  if(st.defect){const u=B.units.find(v=>v.name===st.defect&&v.kind!=='grunt'),A=B.units.find(v=>v.name===st.defectTo&&v.kind!=='grunt');
    if(u&&A&&u!==B.P&&u.faction!==A.faction&&u.force.lead===u){B.defU=u;B.defA=A;B.defAp=B.units.find(v=>v.name==='Apolinothanatus'&&v.kind!=='grunt')}}
  /* a chapter with escape: the enemy commander runs for the gate of light (index.html layout X) */
  B.esc=M.X?{x:M.X[0]*SC,z:M.X[1]*SC,r:26}:null;B.fleeing=false;B.fleeWarn=false;
  B.fleeU=B.esc?(st.runner&&B.units.find(u=>u.name===st.runner&&u.kind!=='grunt'&&u.faction==='ally'))||B.enemyCmd:null;
  if(B.esc&&B.fleeU)B.fleeD0=Math.hypot(B.fleeU.pos.x-B.esc.x,B.fleeU.pos.z-B.esc.z);
  B.n0=B.units.length;B.bridges0=bridges.slice();B.march=false;B.eOffs=B.units.filter(u=>u.faction==='enemy'&&u.kind==='officer'&&!u.cmd);B.eG0=B.units.filter(u=>u.faction==='enemy'&&u.kind==='grunt').length;
  B.items=[];{const ir=C.mulberry(st.seed*7+11),ok=(x,z)=>Math.abs(x)<W-20&&Math.abs(z)<D-20&&segD(x,z,river)>18&&!boxes.some(b=>Math.abs(x-b.x)<b.hw+4&&Math.abs(z-b.z)<b.hd+4)&&near(x,z).every(b=>Math.hypot(x-b.x,z-b.z)>b.r+2);
    for(let n=0,i=0;n<12&&i<600;i++){const x=(ir()-.5)*W*1.8,z=(ir()-.5)*D*1.8;if(!ok(x,z))continue;addItem(x,z,n<2);n++}}
  if(snap)try{restore(snap)}catch(e){console.error(e)}
  B.cy=B.P.yaw;
  B.mapBg=mapBg();
  $('#bPN').textContent=me.n;const pl=$('#bPLd');B.plK=-1;pl.style.color=B.P.force.col;pl.classList.toggle('dk',C.isDark(B.P.force.col));
  $('#bKO').textContent=B.ko;$('#bBig').className='big cgold';$('#bRes').className='panel res';$('#bPause').className='pause';$('#bHelp').style.opacity=1;
  B.tgKey='';$('#bTN').style.opacity=0;$('#bTL').style.opacity=0;$('#bTH').style.opacity=0;
  applyMap();
  for(const k in keys)keys[k]=false;
  C.show('battle');document.body.classList.add('inbattle');
  say(snap?'Battle resumed.':`${nm(B.allyCmd||B.P)} has begun battle with ${nm(B.enemyCmd)}!!`);
  C.sfx.ok();
}
/* ---------------- saving and loading in the middle of a battle ----------------
   The battle is rebuilt from its stage exactly as it began (same units in the same order), then this puts back what
   had changed: time, K.O.s, morale, the Vector gauge, the bridge, and every unit's place, health and fate.
   Troopers sent in as reinforcements are added again after the starting units. */
function snapshot(){
  const idx=new Map(B.units.map((u,i)=>[u,i])),r=(x,k=100)=>Math.round(x*k)/k;
  return {v:1,n0:B.n0,time:r(B.time),t:r(B.t),ko:B.ko,offKills:B.offKills,vec:r(B.vec),spawnT:r(B.spawnT),dm:B.dm,bridgeDone:!!B.bridgeDone,fire:!!B.fireDone,defect:!!B.defected,castle:B.castle?r(B.castle.hp):null,march:!!B.march,flee:B.fleeing?(B.fleeWarn?2:1):0,
    gone:B.bridges0.filter(b=>!B.bridges.includes(b)).map(b=>[b[0],b[1]]),mor:B.forces.map(f=>f.mor),items:B.items.map(it=>[r(it.x),r(it.z),it.big?1:0]),
    units:B.units.map((u,i)=>{const o={x:r(u.pos.x),z:r(u.pos.z),y:r(u.yaw,1000),hp:r(u.hp,10)};
      if(u.dead||u.leaving)o.d=1;if(u.retreated)o.r=1;if(u.met)o.m=1;
      if(i>=B.n0){o.s={fo:B.forces.indexOf(u.force),l:idx.has(u.leader)?idx.get(u.leader):-1};if(u.dupe)o.s.k=1}
      return o})};
}
function spawnGrunt(f,ld,x,z){const vis=makeGrunt(f.col,false);vis.root.rotation.order='YXZ';world.add(vis.root);
  const u={faction:f.side,force:f,kind:'grunt',name:'Trooper',army:f.name,col:f.col,pos:new THREE.Vector3(x,0,z),yaw:0,kb:new THREE.Vector2(),cd:1,atkT:0,atkD:.42,ph:0,think:0,dead:false,deadT:0,moving:0,home:new THREE.Vector2(ld.pos.x,ld.pos.z),off:new THREE.Vector2((Math.random()-.5)*9,(Math.random()-.5)*9),hp:30,max:30,dmg:2.4,speed:4.4,reach:1.9,rad:.45,leader:ld,root:vis.root,rig:vis.rig};
  B.units.push(u);return u}
function restore(s){
  B.time=s.time;B.t=s.t;B.ko=s.ko|0;B.offKills=s.offKills|0;B.vec=s.vec;B.spawnT=s.spawnT;if(s.dm)B.dm=s.dm;B.bridgeDone=!!s.bridgeDone;
  $('#bKO').textContent=B.ko;
  /* Timpur after the fire: the camp burns and the duplicates' armies exist before morale and units are put back */
  if(s.fire&&B.st.tareFire&&tareU()){B.fireDone=true;igniteCamp(true);tareForces()}
  /* the officer who changed sides is on his new side before the units are put back */
  if(s.defect&&B.defU)applyDefect(true);
  if(B.castle&&s.castle!=null){B.castle.hp=s.castle;B.castle.lv=castleLv(s.castle)}
  if(s.march)startMarch(true);
  if(s.flee&&B.esc){B.fleeing=true;B.fleeWarn=s.flee>1}
  (s.mor||[]).forEach((m,i)=>{if(B.forces[i])B.forces[i].mor=m});
  if(Array.isArray(s.items)){clearItems();for(const [x,z,b] of s.items)addItem(x,z,b)}
  for(const [x,z] of s.gone||[]){const i=B.bridges.findIndex(b=>Math.abs(b[0]-x)<.01&&Math.abs(b[1]-z)<.01);if(i<0)continue;
    const [bx,bz,a]=B.bridges[i];hideBridge({bp:B.bridgeParts[i]});B.paintGap(bx,bz,a);B.bridges.splice(i,1);B.bridgeParts.splice(i,1)}
  /* a save from a different version of the battle can't be matched unit for unit: keep the rest, start the units fresh */
  if(s.n0!==B.n0||!Array.isArray(s.units))return;
  s.units.forEach((o,i)=>{let u=B.units[i];
    if(!u){if(!o.s)return;const f=B.forces[o.s.fo]||B.forces[B.forces.length-1],ld=B.units[o.s.l]||B.enemyCmd||f.lead;u=o.s.k?spawnDupe(f,o.x,o.z):spawnGrunt(f,ld,o.x,o.z)}
    u.pos.set(o.x,B.hB(o.x,o.z),o.z);u.yaw=o.y;u.hp=o.hp;u.met=!!o.m;
    if(o.d||u.hp<=0){u.dead=true;u.gone=true;u.deadT=9;u.hp=0;u.root.visible=false;if(o.r)u.retreated=true}
    u.root.position.copy(u.pos);u.root.rotation.y=u.yaw});
  if(B.fireDone&&tareSide()==='enemy'&&alive(B.enemyCmd))B.enemyCmd.home.set(B.enemyCmd.pos.x,B.enemyCmd.pos.z);
}
/* leave a battle without its ending: used when a save is loaded from the pause menu */
function abort(){if(!B)return;B.over=true;B.paused=false;B.cut=null;$('#bGO').className='gover';$('#bPause').className='pause';$('#bCut')?.classList.remove('on');$('#s-battle').classList.remove('cutting');
  document.body.classList.remove('inbattle');disposeWorld();ring.visible=false;sparks.forEach(k=>k.s.visible=false)}
/* the whole field, top-down: terrain shade, roads, river, forts, towers */
function mapBg(){
  const w=208,h=156,[c0,g0]=C.cvs(w,h),im=g0.createImageData(w,h),base=[176,146,96];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const wx=(x+.5)/w*2*W-W,wz=(y+.5)/h*2*D-D,t=.75+clamp((B.hB(wx,wz)+4)/8)*.4,gc=B.groundCol(wx,wz),j=(y*w+x)*4;for(let i=0;i<3;i++)im.data[j+i]=clamp(base[i]*Math.sqrt(Math.max(0,gc[i]))*t*.85,0,255);im.data[j+3]=255}
  g0.putImageData(im,0,0);
  const [c,g]=C.cvs(416,312),k=416/(2*W),P=([x,z])=>[(x+W)*k,(z+D)*k];
  g.imageSmoothingEnabled=true;g.drawImage(c0,0,0,416,312);
  const line=(pts,lw,col)=>{g.strokeStyle=col;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.beginPath();pts.forEach((p,i)=>{const [a,b]=P(p);i?g.lineTo(a,b):g.moveTo(a,b)});g.stroke()};
  if(B.plaza){const c=B.plaza,[a,d]=P([c.x-c.hw,c.z-c.hd]);g.fillStyle='rgba(240,232,210,.85)';g.fillRect(a,d,c.hw*2*k,c.hd*2*k)}
  B.roads.forEach(r=>line(r,10*k+1,'rgba(52,38,20,.8)'));
  line(B.river,13*k+2,B.th.map);line(B.river,3,B.th.mapHi);
  g.fillStyle='rgba(230,220,190,.85)';for(const b of B.boxes){const [a,d]=P([b.x-b.hw,b.z-b.hd]);g.fillRect(a,d,Math.max(2,b.hw*2*k),Math.max(2,b.hd*2*k))}
  for(const m of B.marks){const [a,d]=P([m.x,m.z]);g.fillStyle=m.c;g.beginPath();g.arc(a,d,Math.max(1.1,m.r*k),0,7);g.fill()}
  return c;
}

/* ---------------- combat ---------------- */
const alive=u=>u&&!u.dead;
function damage(u,dmg,src,kbF){
  if(!alive(u)||B.over||u.leaving)return;
  if(u===B.P&&(B.vecT>0||u.iframe>0))return;
  if(u===B.P&&u.guard&&Math.abs(angD(Math.atan2(src.pos.x-u.pos.x,src.pos.z-u.pos.z),u.yaw))<1.75){
    /* blocked: a spark on the guard and a little push back, no damage */
    const dx=u.pos.x-src.pos.x,dz=u.pos.z-src.pos.z,l=Math.hypot(dx,dz)||1;u.kb.x+=dx/l*1.2;u.kb.y+=dz/l*1.2;u.iframe=.12;spark(u.pos,false);C.blip(1300,700,.06,'square',.05);return}
  u.hp-=dmg*(src.faction!=='ally'?B.dm:1)*(u.faction!=='ally'&&src!==B.P&&u.kind==='officer'?.35:1)*(u===B.protU&&u===B.fleeU?.5:1);
  if(foeCmd(u)&&src!==B.P&&u.hp<1)u.hp=1; /* only you can defeat the enemy commander (and a third party's, when both must fall) */
  const dx=u.pos.x-src.pos.x,dz=u.pos.z-src.pos.z,l=Math.hypot(dx,dz)||1,f=kbF??(src===B.P?6:2.5);
  u.kb.x+=dx/l*f*(u.kind==='grunt'?1:.35);u.kb.y+=dz/l*f*(u.kind==='grunt'?1:.35);
  u.hitT=.12;spark(u.pos,src===B.P);
  if(u===B.P){B.vec=Math.min(100,B.vec+4);C.blip(160,90,.1,'sawtooth',.08);
    /* every hit breaks your combo and staggers you; five in a row knock you down */
    u.atkT=0;u.combo=0;u.stun=.32;u.iframe=.2;u.hits=(u.hitsT>0?u.hits:0)+1;u.hitsT=1.4;
    if(u.hits>=5){u.hits=0;u.stun=0;u.down=.9;u.iframe=1.25;u.kb.x+=dx/l*4;u.kb.y+=dz/l*4;C.blip(120,50,.25,'sawtooth',.1)}}
  if(src===B.P){B.vec=Math.min(100,B.vec+1.6);C.blip(900+Math.random()*200,300,.05,'square',.05)}
  /* a duplicate Taredesiba I vanishes when beaten, in every mode */
  if(u.hp<=0&&u.dupe){vanishDupe(u,src);return}
  /* in the campaign, enemy officers live to fight another chapter: beaten, they retreat. In free mode they fall */
  /* Lord Sevirrus and Thomas Hawthorne have no campaign: beaten as an enemy in Free mode or a custom battle, they fall back
     all the same, with their retreat lines (their last words are for when you fall as them) */
  if(u.hp<=0&&(!B.st.free||NO_CAMP.has(u.name))&&u.faction!=='ally'&&u!==B.protU&&u.kind==='officer'&&u.model&&!u.sub){u.hp=1;u.leaving=true;
    const win=foeCmd(u)?checkWin:null;
    if(cutFor(u,src)){const c=startCut(u,'retreat',src);if(win){if(c)c.after=win;else B.cutQ.at(-1).push(win)}}
    else{retreatOfficer(u,src);if(win)win()}
    return}
  if(u.hp<=0)kill(u,src);
}
const stars=f=>clamp(Math.ceil(f.mor-1e-6),0,8),starTxt=f=>'★'.repeat(stars(f)),nmF=f=>`<span class="${FCLS[f.side]||'e'}">${esc(f.name)}</span>`;
/* the leaders you must beat: the enemy commander, and the third party's too in a chapter with beatAll */
/* with beatForces, every enemy army's leader (The Prime Secretary Walks Alone in Steca) */
const foeCmd=u=>!!u&&(u===B.enemyCmd||(B.st.beatAll&&(u===B.thirdCmd||u===B.fourthCmd))||(B.st.beatForces&&u.faction==='enemy'&&u.force?.lead===u));
function checkWin(){if(B.over)return;
  /* when your own side's runner must reach the gate, beating their leaders only drives them back: the gate is the win */
  if(B.fleeU&&B.fleeU.faction==='ally'){say('The Legion still hunts him!! Get him to the gate!!');return}const need=[B.enemyCmd,...(B.st.beatAll?[B.thirdCmd,B.fourthCmd]:[]),...(B.st.beatForces?B.forces.filter(f=>f.side==='enemy'&&f.lead!==B.enemyCmd).map(f=>f.lead):[])].filter(Boolean),left=need.filter(alive);
  if(!left.length)end(true);else say(`Now defeat ${left.length>1?left.slice(0,-1).map(nm).join(', ')+' and '+nm(left.at(-1)):nm(left[0])}!!`)}
function kill(u,src){
  u.dead=true;u.deadT=0;u.hp=0;
  if(u!==B.P&&hostile(u)){if(u.kind==='officer')dropItem(u,u.cmd||u===u.force?.lead);else if(Math.random()<.04)dropItem(u,false)}
  const dc=B.st.free&&cutFor(u,src)?startCut(u,'defeat',src)||true:null;
  if(src===B.P){B.ko++;$('#bKO').textContent=B.ko}
  /* morale stars: every trooper lost chips at the leader's morale (10 troopers = 1 star);
     an officer lost costs their side a star and gives the victor's side one, 0 to 8 stars */
  const f=u.force,g=src&&src.force;
  if(u.kind==='grunt'){const was=stars(f);f.mor=clamp(f.mor-.05,0,8);if(stars(f)<was)say(`${nmF(f)}'s morale has fallen!!`)}
  else{f.mor=Math.max(0,stars(f)-1);if(g&&g.side!==f.side)g.mor=Math.min(8,stars(g)+1)}
  if(u.kind!=='grunt'){
    say(`${nm(src)} has defeated ${nm(u)}!!`);
    if(src===B.P)B.offKills++;
    if(u.faction!=='ally'&&!u.cmd)B.units.forEach(g=>{if(g.leader===u&&alive(g))g.hp=Math.min(g.hp,12)});
  }
  if(foeCmd(u)){/* victory once his defeat has played */if(dc===true)B.cutQ.at(-1).push(checkWin);else if(dc)dc.after=checkWin;else checkWin()}
  else if(u===B.allyCmd){/* your own commander falls: their death plays (never a retreat), then DEFEAT and GAME OVER */
    const lose=()=>end(false,`${u.name} has fallen…`);if(!B.over&&alive(B.P)||u===B.P){const c=startCut(u,'defeat',src);if(c)c.after=lose;else B.cutQ.at(-1).push(lose)}else lose()}
  else if(u===B.P){/* you fall: your own defeat plays (your last words), then DEFEAT and GAME OVER */
    const lose=()=>end(false,`${u.name} has fallen…`);if(B.over)lose();else{const c=startCut(u,'defeat',src);if(c)c.after=lose;else B.cutQ.at(-1).push(lose)}}
  else if(u===B.protU&&!B.over)end(false,`${u.name} has fallen…`);
}
function hitArc(range,arc,dmg,kb){
  const P=B.P,hit=[];
  for(const u of B.units){if(!hostile(u)||!alive(u))continue;const dx=u.pos.x-P.pos.x,dz=u.pos.z-P.pos.z,d=Math.hypot(dx,dz);
    if(d<range+u.rad&&(arc>=Math.PI||Math.abs(angD(Math.atan2(dx,dz),P.yaw))<arc)){hit.push(u);damage(u,dmg,P,kb)}}
  /* target display: an officer if one was hit, else stay on the same trooper, else the first one */
  if(hit.length){B.lastHit=hit.find(u=>u.kind!=='grunt')||(hit.includes(B.lastHit)?B.lastHit:hit[0]);B.lastHitT=3}
}
function faceNearest(r){const P=B.P;let best=null,bd=r;for(const u of B.units){if(!hostile(u)||!alive(u))continue;const d=Math.hypot(u.pos.x-P.pos.x,u.pos.z-P.pos.z);if(d<bd){bd=d;best=u}}if(best)P.yaw=Math.atan2(best.pos.x-P.pos.x,best.pos.z-P.pos.z)}
function press(k){
  if(!B)return;
  C.audioOn();
  if(B.over){if(B.resShown&&(k==='Enter'||k==='Escape'||k==='j'||k===' ')){C.sfx.back();finish()}return}
  if(B.cut){if(k==='Enter'||k==='j'||k===' '||k==='Escape')skipCut();return}
  if(B.paused){
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','s','a','d'].includes(k)){const n=PAUSE.length,d={ArrowUp:-2,w:-2,ArrowDown:2,s:2,ArrowLeft:-1,a:-1,ArrowRight:1,d:1}[k];B.pSel=(B.pSel+d+n)%n;C.sfx.move();renderPause()}
    else if(k==='Enter'||k==='j'||k===' '){C.sfx.ok();const it=PAUSE[B.pSel];if(it==='Resume')togglePause();else if(it==='Retreat')finish();else C.battleSaves(it==='Save'?'save':'load')}
    else if(k==='Escape')togglePause();
    return;
  }
  const P=B.P;
  if(k==='Escape'){togglePause();return}
  if(k==='m'||k==='Tab'){B.map=B.map==='wide'?'mini':'wide';C.S.map=B.map==='wide'?'Wide map':'Minimap';C.save();applyMap();C.sfx.move();return}
  const busy=P.stun>0||P.down>0;
  if((k==='j'||k==='Enter'||k==='k')&&(busy||P.guard))return;
  if((k==='l'||k===' ')&&P.down>0)return;
  if(k==='j'||k==='Enter'){
    if(B.vecT>0)return;
    P.buf=.4;comboStep(P);/* a press during a swing is held until the next blow can start */
  }else if(k==='k'){
    if(P.atkT<=0&&B.vecT<=0){P.akind='c';P.mv=MOVES[P.model]?.c||null;P.atkD=P.atkT=P.mv?P.mv.d:.55;P.hitDone=false;P.hitN=0;C.blip(200,600,.12,'sawtooth',.06)}
  }else if(k==='l'||k===' '){
    if(B.vec>=100&&B.vecT<=0){B.vecT=2.6;P.stun=0;B.vec=0;B.vecTick=0;P.atkT=0;C.sfx.ok();C.blip(110,880,.6,'sawtooth',.09);const f=$('#bFlash');f.style.transition='none';f.style.opacity=.85;requestAnimationFrame(()=>{f.style.transition='opacity .5s';f.style.opacity=0})}
  }
}
function comboStep(P){
  if(!(P.buf>0)||B.vecT>0||P.stun>0||P.down>0||P.guard)return;
  if(P.atkT<=0||(P.akind==='n'&&P.atkT<Math.max(.15,P.atkD*.3)&&P.combo<4)){P.buf=0;P.combo=P.atkT>0||P.comboT>0?P.combo+1:1;if(P.combo>4)P.combo=1;P.akind='n';
    P.mv=nextMove(P,P.combo-1);P.atkD=P.atkT=P.mv?P.mv.d:P.combo===4?.42:.32;faceNearest(4.8);P.hitDone=false;P.hitN=0;P.comboT=P.atkD+.25;C.blip(300,520,.05,'triangle',.05)}
}
function togglePause(){B.paused=!B.paused;B.pSel=0;$('#bPause').className='pause'+(B.paused?' on':'');renderPause();C.sfx.move();
  if(B.paused){drawMap($('#pmap').getContext('2d'),768,576,true);forceBoxes();$('#bPK').innerHTML=`<span style="color:#6f8cff">■</span> ${esc(B.st.ally.join(' '))} &nbsp; <span style="color:#ff4a4a">■</span> ${esc(B.st.enemy.join(' '))} &nbsp; ${B.st.third?`<span style="color:#ffd020">■</span> ${esc(B.st.third.join(' '))} &nbsp; `:''}${B.st.fourth?`<span style="color:#20e4ff">■</span> ${esc(B.st.fourth.join(' '))} &nbsp; `:''}<span style="color:#40ff40">▲</span> You`}}
/* each leader's box, as on the briefing: officers who have been defeated are no longer listed */
function forceBoxes(){
  $('#bPF').innerHTML=B.forces.map(f=>{
    const fb=C.forceBox(f.col),lead=f.lead,offs=B.units.filter(u=>u.force===f&&u.kind!=='grunt'&&u!==lead&&alive(u));
    return `<div class="pf" style="--fb:${fb.fb};--fe:${fb.fe}"><h5><span><span class="${f.side==='ally'?'cy':f.side==='third'?'yl':f.side==='fourth'?'cn':'rd'}">${esc(f.fac[0])}</span> <span class="gr">${esc(f.fac[1])}</span></span><i>${starTxt(f)}</i></h5>
      <div class="ld">Leader<b${alive(lead)?'':' class="gone"'}>${esc(f.name)}${lead===B.P?' <span class="gold">(you)</span>':''}${alive(lead)?'':' <span class="gr">defeated</span>'}</b></div>
      ${offs.length?`<div class="k4">Officers</div><div class="os">${offs.map(u=>`<span>${esc(u.name)}${u===B.P?' <span class="gold">(you)</span>':''}</span>`).join('')}</div>`:''}</div>`}).join('');
}
function applyMap(){const w=B.map==='wide';$('#radar').style.display=w?'none':'block';$('#bComp').style.display=w?'none':'grid';$('#wmap').style.display=w?'block':'none';$('#bMapK').textContent=w?'M · MINIMAP':'M · WIDE MAP';$('#bMapK').style.top=w?'268px':'240px';$('#bMapK').style.right=w?'14px':'42px';B.radarT=0}
const PAUSE=['Resume','Save','Load','Retreat'];
function renderPause(){$('#bPL').innerHTML=PAUSE.map((t,i)=>`<button class="li${i===B.pSel?' sel':''}" data-bp="${i}"><span>${t}</span></button>`).join('')}
$('#bPL').addEventListener('click',e=>{const b=e.target.closest('[data-bp]');if(!b)return;B.pSel=+b.dataset.bp;press('Enter')});
function end(win,why){
  if(B.over||B.cut?.kind==='win'||(win&&B.winPend!=null))return;
  /* a chapter with winCut closes on a scene of its own before VICTORY (An Unauthorised Apotheosis); if another cutscene is
     still playing (the last son's retreat), it waits for that one to finish (nextCut) */
  if(win&&B.st.winCut&&!B.winCutDone&&alive(B.P)){B.winCutDone=true;if(B.cut)B.winPend=why||'';else startWinCut(why);return}B.over=true;B.won=win;B.vecT=0;ring.visible=false;
  const big=$('#bBig');big.textContent=win?'VICTORY':'DEFEAT';big.className='big cgold on';
  if(win)[523,659,784,1046].forEach((f,i)=>C.blip(f,f,.25,'square',.07,i*.16));else[392,330,262,196].forEach((f,i)=>C.blip(f,f*.98,.3,'triangle',.08,i*.2));
  if(why)say(why);
  if(win)C.campaignWon?.();
  if(!win){setTimeout(()=>{if(!B||!B.over)return;gameOver(why)},2800);return}
  setTimeout(()=>{if(!B||!B.over)return;const used=B.st.time*60-Math.max(0,B.time),m=Math.floor(used/60),s=Math.floor(used%60);
    $('#bRes').innerHTML=`<div><span class="gold">K.O. count</span><b>${B.ko}</b></div><div><span class="gold">Officers defeated</span><b>${B.offKills}</b></div><div><span class="gold">Time</span><b>${m}:${String(s).padStart(2,'0')}</b></div><p class="gold">PRESS START</p>`;
    $('#bRes').className='panel res on';B.resShown=true},2600);
}
const NO_CAMP=new Set(['Lord Sevirrus','Thomas Hawthorne']);
/* the GAME OVER picture: the character you played, kneeling in defeat in their army's colour, over embers and a fallen standard */
/* each character's own colour for their GAME OVER screen */
const GO_COL={'Hamadalia IX':'#28c8c0','Horpmala':'#ff5a14','Alenia':'#a050f0','Librae':'#c45a8a','Archamostra':'#3a6ae8',"Gor'er'garen'dur":'#c08a3a','Josiah Richards':'#d9a72e','Lord Zark':'#e8222a','Obsidnia':'#7a3ad6','Primercer':'#3cc048','Tyromairon':'#b0182a','Tyronihlus':'#22a89c','Tyrotaronus':'#8fd8ec','Archamus':'#f4d630','Apolinothanatus':'#fff0b0','Taredesiba I':'#2ee8f4','Grekitan':'#3c9a62','Lord Sevirrus':'#a8183a','Thomas Hawthorne':'#d0343a'};
const mixHex=(h,w)=>{const n=parseInt(h.slice(1),16),f=c=>Math.round(c+(255-c)*w);return `rgb(${f(n>>16&255)},${f(n>>8&255)},${f(n&255)})`};
function goFigure(id,col){
  const u=modelUnit(id);if(!u)return null;
  const W=480,H=600,sc=new THREE.Scene(),root=u.root,R=u.rig;
  /* bend a limb about the model's own side-to-side axis, whatever way its bone is oriented
     (skinned rigs such as Taredesiba I's have bones with their own local axes) */
  const qr=new THREE.Quaternion(),qp=new THREE.Quaternion(),set=(n,x)=>{const q=R[n];if(!q)return;const o=q.o;
    root.updateMatrixWorld(true);root.getWorldQuaternion(qr);o.parent.getWorldQuaternion(qp);
    const ax=new THREE.Vector3(1,0,0).applyQuaternion(qr).applyQuaternion(qp.invert());
    o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax.normalize(),x))};
  /* the kneel from the defeat cutscene: one knee down, arms hanging, head bowed */
  sc.add(root);
  set('leftArm',-.6);set('rightArm',.1);set('head',.5);
  if(R.leftKnee){set('leftLeg',-1.4);set('leftKnee',1.5);set('rightLeg',.1);set('rightKnee',1.55)}else{set('leftLeg',-1.45);set('rightLeg',.95)}
  root.rotation.order='YXZ';root.rotation.set(.22,.5,0);root.position.y=-.42;root.updateMatrixWorld(true);
  const b=new THREE.Box3().setFromObject(root),cy=(b.min.y+b.max.y)/2,h=Math.max(b.max.y-b.min.y,(b.max.x-b.min.x)*H/W,.5);
  const cam=new THREE.PerspectiveCamera(26,W/H,.1,200),d=h*.5/Math.tan(13*Math.PI/180)*1.02;
  cam.position.set((b.min.x+b.max.x)/2,cy+h*.12,d+b.max.z);cam.lookAt((b.min.x+b.max.x)/2,cy,0);
  const c3=new THREE.Color(col);
  /* the Grek model's pale skin takes light easily: softer lights so it isn't washed out */
  const LS=id==='grek'?.5:1;
  sc.add(new THREE.HemisphereLight(0x9890a8,0x140808,1.1*LS));
  const key=new THREE.DirectionalLight(0xfff0e0,2.4*LS);key.position.set(-3,6,8);sc.add(key);
  const rimA=new THREE.DirectionalLight(c3,2.6*LS);rimA.position.set(5,3,-6);sc.add(rimA);
  const rimB=new THREE.DirectionalLight(c3,1.8*LS);rimB.position.set(-6,2,-4);sc.add(rimB);
  const rt=new THREE.WebGLRenderTarget(W,H);rt.texture.colorSpace=THREE.SRGBColorSpace;
  const r=C.renderer,cc=r.getClearColor(new THREE.Color()),ca=r.getClearAlpha();
  r.setClearColor(0,0);r.setRenderTarget(rt);r.clear();r.render(sc,cam);
  const px=new Uint8Array(W*H*4);r.readRenderTargetPixels(rt,0,0,W,H,px);r.setRenderTarget(null);r.setClearColor(cc,ca);rt.dispose();
  const [cv,g]=C.cvs(W,H),im=g.createImageData(W,H);
  for(let y=0;y<H;y++)im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);
  g.putImageData(im,0,0);
  /* fade the figure into the dark towards the ground */
  g.globalCompositeOperation='source-atop';const fd=g.createLinearGradient(0,H*.55,0,H);fd.addColorStop(0,'rgba(0,0,0,0)');fd.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=fd;g.fillRect(0,0,W,H);
  return cv;
}
function gameOver(why){
  const go=$('#bGO'),c=$('#bGOc'),g=c.getContext('2d'),P=B.P,col=GO_COL[P.name]||P.force.col,lit=mixHex(col,.35);
  g.clearRect(0,0,640,480);
  /* a glow in your army's colour behind the figure, with a fiery floor */
  let rg=g.createRadialGradient(320,300,10,320,290,330);rg.addColorStop(0,mixHex(col,.1));rg.addColorStop(.3,col);rg.addColorStop(1,'#000');
  g.globalAlpha=.5;g.fillStyle=rg;g.fillRect(0,0,640,480);g.globalAlpha=.6;
  rg=g.createRadialGradient(320,470,10,320,470,300);rg.addColorStop(0,col);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,640,480);g.globalAlpha=1;
  const vg=g.createRadialGradient(320,260,180,320,260,460);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=vg;g.fillRect(0,0,640,480);
  /* a fallen standard: a snapped pole and a torn flag in your army's colour */
  const flag=(x,y,r,s)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#2a1c10';g.fillRect(-3,-170,6,170);g.fillStyle=col;g.globalAlpha=.6;
    g.beginPath();g.moveTo(3,-168);g.lineTo(92,-150);g.lineTo(70,-128);g.lineTo(96,-104);g.lineTo(40,-110);g.lineTo(20,-92);g.lineTo(3,-100);g.closePath();g.fill();g.restore()};
  /* Josiah Richards has no standard: his golden chains lie broken on the floor instead */
  const chain=(x,y,a,n)=>{g.save();g.translate(x,y);g.rotate(a);g.lineWidth=4;g.globalAlpha=.85;
    for(let i=0;i<n;i++){g.strokeStyle=i%2?'#a8801f':lit;g.beginPath();g.ellipse(i*15,Math.sin(i*.7)*4,i%2?10:11,i%2?3:6,0,0,7);g.stroke()}g.restore()};
  /* the characters who carry no Oilkoumene standard leave their own things on the floor */
  const poly=(pts,fill,stroke)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke()}};
  const PROPS={
    /* Josiah Richards: his golden chains, broken */
    primesecretary(){chain(430,462,-.12,9);chain(70,470,.2,8);chain(560,440,-1.1,6)},
    /* Hamadalia IX: his legion's eagle standard fallen, and his scutum split */
    hamadalia(){g.save();g.translate(560,470);g.rotate(-.5);g.fillStyle='#3a2a14';g.fillRect(-3,-190,6,190);g.fillStyle='#d8a838';g.globalAlpha=.85;
        poly([[-22,-196],[0,-210],[22,-196],[8,-190],[0,-200],[-8,-190]],'#e0b440');g.beginPath();g.arc(0,-186,7,0,7);g.fill();
        g.fillStyle=col;g.globalAlpha=.6;g.fillRect(-26,-176,52,40);g.fillStyle='#e0b440';g.fillRect(-26,-176,52,4);g.restore();
      g.save();g.translate(84,462);g.rotate(.35);g.globalAlpha=.75;poly([[-34,-60],[30,-62],[34,40],[-30,44]],col,'#e0b440');poly([[-10,-62],[2,-10],[-6,44]],null,'#1a1008');g.restore()},
    /* Horpmala: a horn snapped from his head, and his chains */
    horpmala(){g.save();g.translate(540,456);g.rotate(-.3);g.globalAlpha=.9;g.fillStyle='#d8c8a0';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(60,-10,78,-58);g.quadraticCurveTo(48,-22,8,-18);g.closePath();g.fill();
        g.strokeStyle='#8a7a5a';g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(i*14,-4-i*2);g.lineTo(i*14+6,-16-i*4);g.stroke()}g.restore();
      g.save();g.translate(60,468);g.rotate(.15);g.lineWidth=5;g.globalAlpha=.8;for(let i=0;i<8;i++){g.strokeStyle=i%2?'#3a2c2a':'#5a4a46';g.beginPath();g.ellipse(i*15,Math.sin(i)*3,i%2?9:10,i%2?3:6,0,0,7);g.stroke()}g.restore();
      g.save();g.globalAlpha=.55;g.strokeStyle='#ff6a18';g.lineWidth=2;g.beginPath();g.moveTo(200,476);g.lineTo(250,462);g.lineTo(300,470);g.lineTo(350,458);g.moveTo(380,474);g.lineTo(430,462);g.lineTo(470,470);g.stroke();g.restore()},
    /* Alenia: shards of her crystal crown, and her staff broken in two */
    alenia(){g.save();g.globalAlpha=.85;[[470,452,.4],[520,466,-.6],[160,462,.9],[110,450,-.2],[560,446,1.2]].forEach(([x,y,r],i)=>{g.save();g.translate(x,y);g.rotate(r);const sz=10+i*3;
        g.shadowColor='#c080ff';g.shadowBlur=12;poly([[0,-sz*1.6],[sz*.5,0],[0,sz*.5],[-sz*.5,0]],i%2?'#a050f0':'#d8a8ff');g.restore()});
      g.shadowBlur=0;g.save();g.translate(560,470);g.rotate(-.42);g.fillStyle='#2a1a3a';g.fillRect(-3,-110,6,110);g.restore();g.save();g.translate(70,474);g.rotate(.5);g.fillStyle='#2a1a3a';g.fillRect(-3,-90,6,90);
        g.shadowColor='#c080ff';g.shadowBlur=16;poly([[0,-112],[9,-92],[0,-84],[-9,-92]],'#c080ff');g.restore();g.restore()},
    /* Gor'er'garen'dur: his great hammer, dropped at last */
    gorer(){g.save();g.translate(486,436);g.rotate(-.12);g.globalAlpha=.9;g.fillStyle='#3a2a1a';g.fillRect(-110,-5,150,10);
        g.fillStyle='#6a5a48';g.fillRect(30,-30,52,60);g.fillStyle='#b08a40';g.fillRect(30,-30,52,6);g.fillRect(30,24,52,6);g.strokeStyle='#8a40c0';g.lineWidth=2;g.beginPath();g.moveTo(-100,0);g.lineTo(30,0);g.stroke();g.restore();
      flag(70,482,.5,.62)},
    /* Grekitan: a lamp from the gardens, fallen, and leaves scattered round it */
    grek(){g.save();g.translate(556,472);g.rotate(-.55);g.fillStyle='#3a3a40';g.fillRect(-3,-150,6,150);g.shadowColor='#ffd890';g.shadowBlur=18;g.fillStyle='#ffe0a0';g.globalAlpha=.9;g.beginPath();g.arc(0,-156,9,0,7);g.fill();g.restore();
      g.save();for(let i=0;i<26;i++){const x=40+((i*97)%560),y=448+((i*37)%30);g.save();g.translate(x,y);g.rotate(i*1.3);g.globalAlpha=.7;g.fillStyle=['#4a7a32','#3a6a2a','#6a9a40','#8aa050'][i%4];g.beginPath();g.ellipse(0,0,7,3,0,0,7);g.fill();g.restore()}g.restore()},
    /* Thomas Hawthorne: Terra Imperia's black-and-crimson standard fallen, his reactor heart cracked and guttering, and his
       service ribbons torn off and scattered */
    hawthorne(){g.save();g.translate(566,478);g.rotate(-.42);g.scale(.8,.8);g.fillStyle='#4a4c56';g.fillRect(-3,-180,6,180);g.globalAlpha=.88;
        poly([[3,-176],[98,-176],[98,-102],[50,-84],[3,-102]],'#1c1d23','#d0343a');poly([[24,-162],[50,-132],[76,-162],[76,-146],[50,-116],[24,-146]],'#d0343a');
        g.fillStyle='#d0343a';g.fillRect(3,-176,95,5);g.restore();
      g.save();g.translate(112,436);g.scale(1.25,.7);g.shadowColor='#ff3030';g.shadowBlur=26;g.globalAlpha=.92;g.fillStyle='#d0343a';g.beginPath();g.arc(0,0,21,0,7);g.fill();
        g.shadowBlur=0;g.fillStyle='#ffc0b0';g.beginPath();g.arc(2,-2,8,0,7);g.fill();g.strokeStyle='#5a5c66';g.lineWidth=5;g.beginPath();g.arc(0,0,23,0,7);g.stroke();
        g.strokeStyle='#120606';g.lineWidth=2.5;g.beginPath();g.moveTo(-16,-12);g.lineTo(-3,0);g.lineTo(-9,14);g.moveTo(-3,0);g.lineTo(13,-7);g.lineTo(18,4);g.stroke();g.restore();
      [[184,444,.3],[214,450,-.5],[432,440,.8],[466,448,-.2],[156,452,1.1]].forEach(([x,y,r])=>{g.save();g.translate(x,y);g.rotate(r);g.globalAlpha=.8;
        ['#d0343a','#2a62b0','#d8b040'].forEach((c,k)=>{g.fillStyle=c;g.fillRect(-12+k*8,-3,8,6)});g.restore()})}};
  if(PROPS[P.model])PROPS[P.model]();else{flag(566,478,-.42,.8);flag(70,482,.5,.62)}
  /* the character, kneeling in a pool of light */
  let fig=null;try{fig=goFigure(P.model,col)}catch(e){}
  if(fig){const fh=290,fw=fig.width*fh/fig.height,fy=446-fh;
    const pl=g.createRadialGradient(320,438,4,320,438,140);pl.addColorStop(0,lit);pl.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalAlpha=.45;g.translate(320,438);g.scale(1,.18);g.translate(-320,-438);g.fillStyle=pl;g.fillRect(150,380,340,120);g.restore();
    g.drawImage(fig,320-fw/2,fy,fw,fh)}
  for(let i=0;i<150;i++){const x=Math.random()*640,y=170+Math.random()*310,r=Math.random()*2.2+.4;g.fillStyle=Math.random()<.5?lit:`rgba(255,${120+Math.random()*100|0},40,${Math.random()*.7+.15})`;g.globalAlpha=Math.random()*.7+.2;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  g.globalAlpha=1;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,452,640,28);
  $('#bGOs').textContent=why?why.replace(/…$/,''):'';
  const n=$('#bGOn');n.textContent=P.name;n.style.setProperty('--gc',lit);
  go.classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>go.classList.add('show')));
  $('#bBig').className='big cgold';C.blip(196,98,1.2,'triangle',.08);
  setTimeout(()=>{if(B)B.resShown=true},900);
}
function finish(){$('#bGO').className='gover';document.body.classList.remove('inbattle');B.over=true;B.paused=false;$('#bPause').className='pause';disposeWorld();ring.visible=false;sparks.forEach(k=>k.s.visible=false);C.afterBattle?C.afterBattle(!!B.won):C.toMenu()}

/* ---------------- update ---------------- */
function nearestHostile(u,r){let best=null,bd=r*r;for(const v of B.units){if(!foe(v.faction,u.faction)||!alive(v))continue;const dx=v.pos.x-u.pos.x,dz=v.pos.z-u.pos.z,d=dx*dx+dz*dz;if(d<bd){bd=d;best=v}}return best}
/* the river is a barrier: only the bridges cross it */
const RIVER_HW=6.8;
function onBridge(x,z){for(const [bx,bz,a] of B.bridges){const dx=x-bx,dz=z-bz;if(Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<5.4&&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<18)return true}return false}
function riverHit(x,z){let best=null,bd=1e9;const R=B.river;for(let i=0;i<R.length-1;i++){const [ax,az]=R[i],[bx,bz]=R[i+1],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)),px=ax+dx*t,pz=az+dz*t,d=Math.hypot(x-px,z-pz);if(d<bd){bd=d;best=[px,pz,d]}}return best}
function crossesRiver(ax,az,bx,bz){const R=B.river;for(let i=0;i<R.length-1;i++){const [cx,cz]=R[i],[dx,dz]=R[i+1],rx=bx-ax,rz=bz-az,sx=dx-cx,sz=dz-cz,den=rx*sz-rz*sx;if(Math.abs(den)<1e-9)continue;
  const t=((cx-ax)*sz-(cz-az)*sx)/den,v=((cx-ax)*rz-(cz-az)*rx)/den;if(t>=0&&t<=1&&v>=0&&v<=1)return true}return false}
/* where to walk to reach (x,z): straight there, or to the best bridge and over it */
function route(u,x,z){
  if(!crossesRiver(u.pos.x,u.pos.z,x,z))return null;
  let best=null,bc=1e9;
  for(const [bx,bz,a] of B.bridges){const ex=Math.sin(a)*22,ez=Math.cos(a)*22,e1=[bx+ex,bz+ez],e2=[bx-ex,bz-ez];
    const d1=Math.hypot(u.pos.x-e1[0],u.pos.z-e1[1]),d2=Math.hypot(u.pos.x-e2[0],u.pos.z-e2[1]),[nr,fr]=d1<d2?[e1,e2]:[e2,e1];
    const c=Math.min(d1,d2)+Math.hypot(fr[0]-x,fr[1]-z);if(c<bc){bc=c;best={nr,fr,c:[bx,bz]}}}
  if(!best)return null;
  const [nx,nz]=best.nr,[cx,cz]=best.c;
  if(onBridge(u.pos.x,u.pos.z)||Math.hypot(u.pos.x-nx,u.pos.z-nz)<4||Math.hypot(u.pos.x-cx,u.pos.z-cz)<20)return best.fr;
  return best.nr;
}
/* leaving a fort for somewhere outside it: first line up with the gate in the middle of the wall on that side, so the
   walls are not walked into (castles have their own way in and out) */
function campExit(u,x,z){for(const c of B.camps){if(B.castle&&B.castle.c===c)continue;
  const ix=Math.abs(u.pos.x-c.x)<c.hw,iz=Math.abs(u.pos.z-c.z)<c.hd;if(!ix||!iz)continue;if(Math.abs(x-c.x)<c.hw&&Math.abs(z-c.z)<c.hd)return null;
  const ew=Math.abs(x-c.x)/c.hw>Math.abs(z-c.z)/c.hd,G=9;
  if(ew){const sx=Math.sign(x-c.x);if(Math.abs(u.pos.z-c.z)<G)return null;return [c.x+sx*(c.hw-8),c.z]}
  const sz=Math.sign(z-c.z);if(Math.abs(u.pos.x-c.x)<G)return null;return [c.x,c.z+sz*(c.hd-8)]}return null}
function moveTo(u,x,z,spd,dt,stop=0){const g=u.kind!=='grunt'&&campExit(u,x,z);if(g){x=g[0];z=g[1];stop=0}const w=route(u,x,z);if(w){x=w[0];z=w[1];stop=0}const dx=x-u.pos.x,dz=z-u.pos.z,d=Math.hypot(dx,dz);if(d<=stop)return d;u.mv=[dx/d,dz/d];const s=Math.min(spd*dt,d-stop);u.pos.x+=dx/d*s;u.pos.z+=dz/d*s;u.yaw+=angD(Math.atan2(dx,dz),u.yaw)*Math.min(1,dt*8);u.moving=spd;return d}
function ai(u,dt){
  u.think-=dt;u.cd-=dt;
  const P=B.P,peon=u.kind==='grunt'&&hostile(u),fierce=u.kind==='officer'&&u.faction==='enemy';
  if(u.think<=0){u.think=.35+Math.random()*.3;
    /* enemy troops go for you when you're close, as in the old Dynasty Warriors */
    if(peon)u.target=alive(P)&&P.pos.distanceTo(u.pos)<20&&Math.random()<.85?P:nearestHostile(u,15);
    /* an escaping commander only stops to fight whoever is right on top of him */
    /* hunting your runner, the enemy commander fights only him, or you if you stand in his way */
    else if(u===B.enemyCmd&&B.fleeing&&B.fleeU&&B.fleeU.faction==='ally'&&alive(B.fleeU))u.target=B.fleeU.pos.distanceTo(u.pos)<30?B.fleeU:alive(P)&&P.pos.distanceTo(u.pos)<20?P:null;
    else if(u===B.fleeU&&B.fleeing){const h=nearestHostile(u,5.5);u.target=h&&(h.kind!=='grunt'||u.faction!=='ally')?h:null}  /* your runner pushes past troopers */
    /* enemy officers look further, and go for you over anyone else when you're in reach */
    else if(fierce)u.target=alive(P)&&P.pos.distanceTo(u.pos)<46&&Math.random()<.75?P:nearestHostile(u,u.cmd?30:36);
    else u.target=nearestHostile(u,u.kind==='grunt'?15:24);
    /* where an enemy officer heads with no one in reach: you when you're anywhere near, else the nearest of your
       side's officers, else your camp */
    if(fierce&&!u.cmd){let g=null;if(alive(P)&&P.pos.distanceTo(u.pos)<170)g=P.pos;
      /* while their commander runs, his officers keep close to him unless you come near */
      if(B.fleeing&&alive(B.fleeU)&&!(alive(P)&&P.pos.distanceTo(u.pos)<110))g=B.fleeU.pos;
      else{let bd=1e9;for(const v of B.units)if(v.faction==='ally'&&v.kind!=='grunt'&&alive(v)){const d=v.pos.distanceTo(u.pos);if(d<bd){bd=d;g=v.pos}}}
      u.goal=g?{x:g.x,z:g.z}:{x:B.camps[0].x,z:B.camps[0].z}}}
  const T=alive(u.target)?u.target:null;
  if(T){
    const d=Math.hypot(T.pos.x-u.pos.x,T.pos.z-u.pos.z),onP=peon&&T===P;
    if(onP){/* surround you: each trooper takes its own side */
      if(u.slot===undefined)u.slot=Math.random()*Math.PI*2;
      if(u.atkT<=0&&d>u.reach*.7)moveTo(u,P.pos.x+Math.sin(u.slot)*u.reach*.7,P.pos.z+Math.cos(u.slot)*u.reach*.7,u.speed*(d>6?.95:.8),dt,.25);
      u.yaw+=angD(Math.atan2(T.pos.x-u.pos.x,T.pos.z-u.pos.z),u.yaw)*Math.min(1,dt*8)}
    else if(u.atkT<=0)moveTo(u,T.pos.x,T.pos.z,u.speed,dt,u.reach*.85);
    else u.yaw+=angD(Math.atan2(T.pos.x-u.pos.x,T.pos.z-u.pos.z),u.yaw)*Math.min(1,dt*6);
    const wait=onP&&P.down>0;
    if(d<=u.reach+(onP?.25:0)&&u.cd<=0&&u.atkT<=0&&!wait){u.mv=u.kind==='grunt'?null:nextMove(u,u.mvI=(u.mvI||0)+1);u.atkD=u.atkT=u.mv?u.mv.d*1.1:onP?.38:.42;u.hitDone=false;u.cd=onP?.7+Math.random()*.9:fierce?.55+Math.random()*.45:(u.kind==='grunt'?1.7:1.05)+Math.random()*(u.kind==='grunt'?1.4:.6)}
  }else if(u===B.fleeU&&B.fleeing){
    /* running for the gate of light */
    moveTo(u,B.esc.x,B.esc.z,u.speed*.62,dt,2);
  }else if(B.castle&&B.castle.hp>0&&u.faction===B.castle.atk&&B.t>4&&(!u.cmd||B.t>CASTLE_CMD_T)){
    /* the siege: the attackers make for the castle, through its gates, and stay inside its walls */
    const [gx,gz]=castleGoal(u);moveTo(u,gx,gz,u.speed*(u.kind==='grunt'?.9:.75),dt,1.5);
  }else if(u.kind==='grunt'){
    const l=alive(u.leader)?u.leader:null;
    if(l)moveTo(u,l.pos.x+u.off.x,l.pos.z+u.off.y,u.speed*.8,dt,1.2);
  }else if(u.faction==='enemy'&&u.kind==='officer'&&!u.cmd&&alive(B.siegeU)&&foe('enemy',B.siegeU.faction)&&B.t>6){
    /* a chapter with besiege: the enemy's officers march on that leader (Taredesiba in Dire Straits) */
    moveTo(u,B.siegeU.pos.x,B.siegeU.pos.z,u.speed*.75,dt,6);
  }else if(u===B.enemyCmd&&B.fleeing&&B.fleeU&&B.fleeU.faction==='ally'&&alive(B.fleeU)){
    /* your side's runner: the enemy commander hunts him himself */
    moveTo(u,B.fleeU.pos.x,B.fleeU.pos.z,u.speed,dt,3);
  }else if(u===B.enemyCmd&&B.march){
    /* the battle has turned against him: he leads his troops on your camp */
    const c=B.camps[0];moveTo(u,c.x,c.z,u.speed*.8,dt,10);
  }else if(fierce&&!u.cmd&&u.goal&&B.t>(u.aggT??(u.aggT=4+Math.random()*14))){
    /* enemy officers don't wait at their posts: they take the fight to you */
    moveTo(u,u.goal.x,u.goal.z,u.speed*.85,dt,3);
  }else if((u.faction==='ally'||PARTY(u.faction))&&!u.cmd&&B.t>6){
    /* allied officers go after the enemy's; a third (or fourth) party's go after anyone else's they are at war with */
    let goal=null,bd=1e9;for(const v of B.units)if(foe(v.faction,u.faction)&&v.kind==='officer'&&alive(v)){const d=v.pos.distanceTo(u.pos);if(d<bd){bd=d;goal=v}}
    if(goal)moveTo(u,goal.pos.x,goal.pos.z,u.speed*.75,dt,8);
  }else moveTo(u,u.home.x,u.home.y,u.speed*.5,dt,2);
  if(u.atkT>0){u.atkT-=dt;if(!u.hitDone&&u.atkT<u.atkD*(u.mv?1-hitsOf(u.mv)[0]:.5)){u.hitDone=true;if(T&&Math.hypot(T.pos.x-u.pos.x,T.pos.z-u.pos.z)<u.reach+.7&&!(T===P&&P.down>0))damage(T,u.dmg*(peon&&T===P?2.5:1),u)}/* troopers hit you much harder than they hit each other */}
}
/* ---------------- the enemy commander's march ----------------
   He leaves his HQ once the battle goes badly for him: his own morale down to two stars, his side two stars behind
   yours on average, half his officers beaten (or his only one), or the last third of the time running out with his side
   no better off than yours. His troops go with him, and his reinforcements arrive round him on the way. Inside your camp
   he costs your commander's army a star of morale every 8 seconds. Only you can beat him, so go back and stop him */
function losing(){const E=B.enemyCmd,avg=s=>{const l=B.forces.filter(f=>f.side===s);return l.reduce((a,f)=>a+stars(f),0)/Math.max(1,l.length)},ea=avg('enemy'),aa=avg('ally');
  const offs=B.eOffs||[],lost=offs.filter(u=>!alive(u)||u.leaving||u.faction!=='enemy').length;
  return stars(E.force)<=2||ea<=aa-2||(offs.length>=2&&lost/offs.length>=.5)||(offs.length===1&&lost===1)||(B.time<B.st.time*60/3&&ea<=aa)}
function startMarch(quiet){B.march=true;B.marchIn=false;B.marchT=0;if(quiet)return;
  say(`${nm(B.enemyCmd)} is marching on our camp!!`);C.blip(200,110,.6,'sawtooth',.08)}
function marchFrame(dt){const E=B.enemyCmd,c=B.camps[0];if(!alive(E))return;
  const inC=Math.abs(E.pos.x-c.x)<c.hw+10&&Math.abs(E.pos.z-c.z)<c.hd+10;
  if(inC&&!B.marchIn){B.marchIn=true;B.marchT=8;say(`${nm(E)} has broken into our camp!!`);C.blip(140,70,.6,'sawtooth',.09)}
  else if(!inC)B.marchIn=false;
  if(B.marchIn){B.marchT-=dt;if(B.marchT<=0){B.marchT=8;const f=B.forces[0],was=stars(f);f.mor=Math.max(0,was-1);if(stars(f)<was)say(`${nmF(f)}'s morale has fallen!!`)}}}
/* ---------------- escape (Archamus' Flight) ----------------
   A few seconds in, the enemy commander runs for the gate of light, stopping only to fight whoever is right on him; his
   officers keep close to him unless you come near. If he reaches it, the battle is lost */
const FLEE_T=6;
function fleeFrame(){const u=B.fleeU,d=Math.hypot(u.pos.x-B.esc.x,u.pos.z-B.esc.z),ours=u.faction==='ally';
  if(!B.fleeing&&B.t>=FLEE_T){B.fleeing=true;say(`${nm(u)} is making for the gate of light!!`+(ours?' Protect him!!':''));C.blip(330,500,.4,'triangle',.07)}
  if(B.fleeing&&!B.fleeWarn&&d<B.fleeD0*.35){B.fleeWarn=true;say(`${nm(u)} has nearly reached the gate!!`);C.blip(500,250,.5,'sawtooth',.08)}
  /* the enemy's runner escaping loses the battle; yours reaching the gate wins it */
  if(B.fleeing&&d<B.esc.r)end(ours,`${esc(u.name)} has escaped!!`)}
let padPrev={};
function player(dt){
  const P=B.P;let ix=0,iz=0;
  if(keys.d||keys.arrowright)ix+=1;if(keys.a||keys.arrowleft)ix-=1;if(keys.w||keys.arrowup)iz+=1;if(keys.s||keys.arrowdown)iz-=1;
  if(TC.id!==null){ix+=TC.x;iz+=TC.y}
  let p=null;try{p=[...(navigator.getGamepads?.()||[])].find(Boolean)}catch(e){}
  if(p){const ax=p.axes||[],b=p.buttons||[];if(Math.abs(ax[0])>.2)ix+=ax[0];if(Math.abs(ax[1])>.2)iz-=ax[1];if(b[14]?.pressed)ix-=1;if(b[15]?.pressed)ix+=1;if(b[12]?.pressed)iz+=1;if(b[13]?.pressed)iz-=1;
    const now={j:b[2]?.pressed||b[0]?.pressed,k:b[3]?.pressed,l:b[1]?.pressed,m:b[8]?.pressed,Escape:b[9]?.pressed};
    for(const k in now)if(now[k]&&!padPrev[k])press(B.over&&k==='j'?'Enter':k);padPrev=now;}
  P.stun=(P.stun||0)-dt;P.down=(P.down||0)-dt;P.hitsT=(P.hitsT||0)-dt;
  const held=keys.shift||keys.u||TC.guard||!!(p&&(p.buttons[4]?.pressed||p.buttons[5]?.pressed));
  P.guard=held&&P.stun<=0&&P.down<=0&&P.atkT<=0&&B.vecT<=0;
  if(P.stun>0||P.down>0){ix=0;iz=0}
  const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}
  P.iframe=(P.iframe||0)-dt;P.comboT=(P.comboT||0)-dt;P.buf=(P.buf||0)-dt;comboStep(P);if(P.comboT<=0&&P.atkT<=0)P.combo=0;
  const fx=Math.sin(B.cy),fz=Math.cos(B.cy),rx=-Math.cos(B.cy),rz=Math.sin(B.cy);
  if(B.vecT>0){
    B.vecT-=dt;B.vecTick-=dt;P.yaw+=dt*16;
    if(il>.1){P.pos.x+=(fx*iz+rx*ix)*P.speed*.6*dt;P.pos.z+=(fz*iz+rz*ix)*P.speed*.6*dt;P.moving=P.speed*.6}
    if(B.vecTick<=0){B.vecTick=.17;hitArc(5.6,Math.PI,P.dmg*.9,5)}
    ring.visible=true;ring.position.set(P.pos.x,P.pos.y+.6,P.pos.z);const s=5.6*(1-((B.vecT*6)%1)*.3);ring.scale.setScalar(s);ring.material.opacity=.5+.4*Math.sin(B.vecT*30);
    if(B.vecT<=0){ring.visible=false;hitArc(7,Math.PI,P.dmg*2.4,14);spark(P.pos,true)}
  }else if(il>.1){
    const mx=fx*iz+rx*ix,mz=fz*iz+rz*ix,sp=P.speed*(P.atkT>0?.18:P.guard?.3:1);
    P.pos.x+=mx*sp*dt;P.pos.z+=mz*sp*dt;P.moving=sp;
    if(!P.guard&&(P.atkT<=0||P.atkT>P.atkD*.7))P.yaw+=angD(Math.atan2(mx,mz),P.yaw)*Math.min(1,dt*14);
    if(iz>-.3)B.cy+=angD(P.yaw,B.cy)*Math.min(1,dt*1.6);
  }
  if(P.atkT>0){
    P.atkT-=dt;
    const m=P.mv;
    if(m){/* this character's own move: carry forward until it lands, then each hit at its moment */
      const p=1-P.atkT/P.atkD,H=hitsOf(m);
      if(p<H[H.length-1]&&m.st){P.pos.x+=Math.sin(P.yaw)*m.st*dt;P.pos.z+=Math.cos(P.yaw)*m.st*dt;if(m.st>6)P.moving=m.st}
      while(P.hitN<H.length&&p>=H[P.hitN]){P.hitN++;hitArc(m.rng||P.reach,m.arc||1.15,P.dmg*(m.dm||1),m.kb||5);if(P.hitN>1||H.length===1&&(m.dm||1)>1.6)C.blip(160,90,.08,'square',.04)}
    }else{
      if(P.akind==='n'&&P.atkT>P.atkD*.5){P.pos.x+=Math.sin(P.yaw)*3*dt;P.pos.z+=Math.cos(P.yaw)*3*dt}
      if(!P.hitDone&&P.atkT<P.atkD*.5){P.hitDone=true;
        if(P.akind==='n')hitArc(P.reach,1.15,P.dmg*(P.combo===4?1.9:1),P.combo===4?11:5);
        else hitArc(4.4,Math.PI,P.dmg*1.5,13);}
    }
  }
}
/* ---------------- movesets: every officer fights the way they are ----------------
   A move: d its length (s); h when it lands (0-1, or a list for several hits); rng/arc/dm/kb the hit
   (reach, half-angle, damage x, knockback); st how fast it carries you forward; then keyframes [[t,v],...]
   over the move for the right/left arm (rA,lA: - raises forward/up), legs (rL,lL: - kicks forward),
   knees (rK,lK, rigs that have them), body twist (tw, radians), lean (ln: + forward), hop (y) and wings (wg).
   n: the four-hit combo (the fourth is the finisher); c: the charge attack; v: the pose during the Vector attack.
   Quicker moves hit lighter and slower ones harder, so no one is simply stronger. */
const T2=Math.PI*2;
const MOVES={
  /* Lord Sevirrus, King of Aridaxx: a fencer, trained in a court of 1780. Quick thrusts from the shoulder, a backhand cut, a
     riposte, then a lunge that runs the length of his sabre; his charge is a long, low fleche */
  prince:{n:[
    {d:.3,h:.55,dm:1,arc:.7,rng:3.9,st:3.5,rA:[[0,0],[.3,.5],[.55,-1.5],[1,0]],ln:[[0,0],[.55,.25],[1,0]],rL:[[0,0],[.55,-.4],[1,0]]},
    {d:.3,h:.55,dm:1,arc:1.4,rng:3.4,st:2,rA:[[0,-1.4],[.35,-2.2],[.6,-.4],[1,0]],tw:[[0,-.5],[.6,.6],[1,0]]},
    {d:.34,h:.55,dm:1.15,arc:.8,rng:4,st:4,rA:[[0,0],[.3,.6],[.55,-1.6],[1,0]],ln:[[0,0],[.55,.3],[1,0]],tw:[[0,.3],[.55,-.2],[1,0]]},
    {d:.6,h:.62,dm:2.3,arc:.9,rng:5.6,kb:13,st:16,rA:[[0,0],[.4,.8],[.62,-1.6],[1,0]],lA:[[0,0],[.62,1],[1,0]],ln:[[0,0],[.4,-.2],[.62,.55],[1,0]],rL:[[0,0],[.62,-.9],[1,0]],lL:[[0,0],[.62,.6],[1,0]]}],
    c:{d:.62,h:.55,dm:1.8,arc:.8,rng:5,kb:13,st:18,rA:[[0,0],[.2,-1.5],[.85,-1.5],[1,0]],ln:[[0,0],[.2,.5],[.85,.5],[1,0]],rL:[[0,0],[.2,-.7],[.85,-.7],[1,0]]},
    v:{rA:-2.8,lA:-1,ln:-.05}},
  /* Thomas Hawthorne, Grand Imperarch of Terra Imperia: a soldier of the Third World War, drilled and brutal. A short thrust
     from the hip, a backhand cut, his off hand driven into the body behind the blade, then the slam from his fight on the
     Cygnus: a leap and both hands brought down, hitting all round. His charge is a running shoulder barge that hits twice,
     and for the Vector attack he raises his blade to call the falling stars down */
  hawthorne:{n:[
    {d:.28,h:.5,dm:.9,arc:.8,rng:3.7,st:3.5,rA:[[0,0],[.25,.5],[.5,-1.5],[1,0]],ln:[[0,0],[.5,.2],[1,0]],rL:[[0,0],[.5,-.35],[1,0]]},
    {d:.3,h:.52,dm:.95,arc:1.4,rng:3.4,st:2,rA:[[0,-1.5],[.3,-2.1],[.55,-.3],[1,0]],tw:[[0,-.55],[.55,.6],[1,0]]},
    {d:.32,h:.55,dm:1.1,arc:1,rng:3.2,kb:7,st:3,lA:[[0,0],[.3,.4],[.55,-1.5],[1,0]],rA:[[0,-.5],[1,-.5]],tw:[[0,.35],[.55,-.4],[1,0]],ln:[[0,0],[.55,.3],[1,0]]},
    {d:.62,h:.66,dm:2.4,arc:Math.PI,rng:4.6,kb:14,st:3,rA:[[0,0],[.42,-3],[.66,-.6],[1,0]],lA:[[0,0],[.42,-3],[.66,-.6],[1,0]],y:[[0,0],[.42,.75],[.66,0],[1,0]],
      ln:[[0,0],[.42,-.2],[.66,.45],[1,0]],rL:[[0,0],[.42,-.6],[.66,-.9],[1,0]],rK:[[0,0],[.42,.9],[.66,1.2],[1,0]],lK:[[0,0],[.66,.5],[1,0]]}],
    c:{d:.58,h:[.32,.6],dm:1.1,arc:1,rng:3.8,kb:15,st:18,ln:[[0,0],[.2,.55],[.85,.55],[1,0]],tw:[[0,0],[.2,.7],[.85,.7],[1,0]],lA:[[0,0],[.2,.6],[.85,.6],[1,0]],rA:[[0,0],[.2,.3],[.85,.3],[1,0]]},
    v:{rA:-3,lA:-1.1,ln:-.12}},
  /* Grekitan, warden of Archiostal: patient and heavy. Open-palmed strikes from each side, a two-handed shove, then he
     raises both hands and the garden's light bursts out all round him; his charge is a shoulder-first rush */
  grek:{n:[
    {d:.42,h:.58,dm:1.3,arc:1.1,rng:3.4,st:2.5,rA:[[0,0],[.35,-1.8],[.58,-1.4],[1,0]],tw:[[0,.3],[.58,-.35],[1,0]],ln:[[0,0],[.58,.2],[1,0]]},
    {d:.42,h:.58,dm:1.3,arc:1.1,rng:3.4,st:2.5,lA:[[0,0],[.35,-1.8],[.58,-1.4],[1,0]],tw:[[0,-.3],[.58,.35],[1,0]],ln:[[0,0],[.58,.2],[1,0]]},
    {d:.5,h:.6,dm:1.55,arc:1,rng:3.8,kb:9,st:4,rA:[[0,0],[.4,.4],[.6,-1.6],[1,0]],lA:[[0,0],[.4,.4],[.6,-1.6],[1,0]],ln:[[0,0],[.4,-.15],[.6,.4],[1,0]]},
    {d:.72,h:.72,dm:2.6,arc:Math.PI,rng:4.8,kb:14,st:0,rA:[[0,0],[.5,-3.1],[.72,-3],[1,0]],lA:[[0,0],[.5,-3.1],[.72,-3],[1,0]],y:[[0,0],[.5,.35],[.72,0],[1,0]],ln:[[0,0],[.5,-.2],[1,0]]}],
    c:{d:.6,h:.55,dm:1.7,arc:1.1,rng:3.8,kb:15,st:14,ln:[[0,0],[.2,.5],[.8,.5],[1,0]],tw:[[0,0],[.2,.6],[.8,.6],[1,0]],rA:[[0,0],[.2,.5],[.8,.5],[1,0]]},
    v:{rA:-3,lA:-3,y:.2}},
  /* Obsidnia, Vector of Destruction: brute force. Slow, crushing hammer-fists, and a leap that ends in a ground-pound */
  obsidnia:{n:[
    {d:.42,h:.55,dm:1.25,arc:1,st:2.5,rA:[[0,0],[.35,-2.9],[.58,-.15],[1,0]],ln:[[0,0],[.35,-.12],[.58,.32],[1,0]],tw:[[0,-.15],[.58,.2],[1,0]]},
    {d:.42,h:.55,dm:1.25,arc:1,st:2.5,lA:[[0,0],[.35,-2.9],[.58,-.15],[1,0]],ln:[[0,0],[.35,-.12],[.58,.32],[1,0]],tw:[[0,.15],[.58,-.2],[1,0]]},
    {d:.48,h:.58,dm:1.45,arc:1.25,st:2,rA:[[0,0],[.4,-3.1],[.6,-.1],[1,0]],lA:[[0,0],[.4,-3.1],[.6,-.1],[1,0]],ln:[[0,0],[.4,-.2],[.6,.45],[1,0]]},
    {d:.66,h:.72,dm:2.5,arc:Math.PI,rng:4.3,kb:13,st:1,rA:[[0,0],[.45,-3.1],[.72,-.2],[1,0]],lA:[[0,0],[.45,-3.1],[.72,-.2],[1,0]],y:[[0,0],[.45,1.1],[.72,0],[1,0]],ln:[[0,0],[.45,-.2],[.72,.5],[1,0]],rL:[[0,0],[.45,-.6],[.72,0]],lL:[[0,0],[.45,-.6],[.72,0]]}],
    c:{d:.6,h:.55,dm:1.7,arc:1.2,rng:3.8,kb:15,st:14,ln:[[0,0],[.2,.55],[.8,.55],[1,0]],rA:[[0,0],[.2,.6],[.8,.6],[1,0]],lA:[[0,0],[.2,.6],[.8,.6],[1,0]]},
    v:{rA:-3,lA:-3,ln:-.1}},
  /* Gor'er'garen'dur of the Conqrix Tribes: slow and crushing. A hammer blow, a blade slash, hammer and blades
     together, then a leap that brings the hammer down on everyone around him; his charge is a blades-first rush */
  gorer:{n:[
    {d:.52,h:.64,dm:1.5,arc:1,rng:4.4,st:1.5,rA:[[0,0],[.42,-3],[.64,-.4],[1,0]],ln:[[0,0],[.42,-.15],[.64,.35],[1,0]]},
    {d:.36,h:.55,dm:1.05,arc:1.5,rng:3.6,st:2.5,lA:[[0,0],[.3,-1.9],[.55,-.5],[1,0]],tw:[[0,.35],[.55,-.5],[1,0]]},
    {d:.56,h:[.45,.66],dm:1.1,arc:1.2,rng:4.2,st:1.5,rA:[[0,0],[.45,-3],[.66,-.4],[1,0]],lA:[[0,0],[.3,-1.8],[.45,-.4],[1,0]],ln:[[0,0],[.45,-.1],[.66,.35],[1,0]]},
    {d:.8,h:.74,dm:2.8,arc:Math.PI,rng:5.2,kb:15,st:1,rA:[[0,0],[.5,-3.2],[.74,-.3],[1,0]],lA:[[0,0],[.5,-2],[.74,-.3],[1,0]],y:[[0,0],[.5,1.2],[.74,0]],ln:[[0,0],[.5,-.25],[.74,.5],[1,0]]}],
    c:{d:.66,h:.55,dm:1.8,arc:1.1,rng:4,kb:15,st:13,ln:[[0,0],[.2,.5],[.8,.5],[1,0]],lA:[[0,0],[.2,-1.4],[.8,-1.4],[1,0]],rA:[[0,0],[.2,-2.6],[.8,-2.6],[1,0]]},
    v:{rA:-3,lA:-1.8,ln:-.1}},
  /* Hamadalia IX, Emperor of the Hamadalians: a drilled legionary. Gladius thrusts from behind the shield, a shield
     bash, a rising cut, then a lunge that ends in a shield slam all round him; his charge is a shield-first advance */
  hamadalia:{n:[
    {d:.3,h:.55,dm:1,arc:.9,rng:3.6,st:3,rA:[[0,0],[.3,.3],[.55,-1.6],[1,0]],lA:[[0,-.5],[1,-.5]],ln:[[0,0],[.55,.25],[1,0]]},
    {d:.34,h:.55,dm:1.1,arc:1.2,rng:3,st:3,lA:[[0,-.5],[.3,-1.4],[.6,-1.4],[1,-.5]],tw:[[0,.3],[.55,-.3],[1,0]]},
    {d:.36,h:.6,dm:1.2,arc:1,rng:3.6,st:2,rA:[[0,.5],[.35,.6],[.6,-2.6],[1,0]],lA:[[0,-.5],[1,-.5]],ln:[[0,0],[.35,.2],[.6,-.1],[1,0]]},
    {d:.62,h:.72,dm:2.3,arc:Math.PI,rng:4.4,kb:13,st:4,lA:[[0,-.5],[.5,-1.6],[.72,-1.6],[1,0]],rA:[[0,0],[.5,.5],[.72,-1.4],[1,0]],y:[[0,0],[.5,.5],[.72,0]],ln:[[0,0],[.5,-.15],[.72,.4],[1,0]]}],
    c:{d:.6,h:.55,dm:1.7,arc:1.1,rng:3.8,kb:14,st:14,lA:[[0,-.5],[.2,-1.5],[.85,-1.5],[1,0]],ln:[[0,0],[.2,.35],[.85,.35],[1,0]]},
    v:{rA:-2.8,lA:-1.5}},
  /* Horpmala, Demon King of the Minotaurus: savage. Raking claws from each side, a horn gore, then a leap on beating
     wings that crashes down all round him; his charge is a winged swoop */
  horpmala:{n:[
    {d:.3,h:.5,dm:1,arc:1.5,rng:3.6,st:3,rA:[[0,0],[.3,-2.4],[.55,-.6],[1,0]],tw:[[0,.4],[.55,-.5],[1,0]]},
    {d:.3,h:.5,dm:1,arc:1.5,rng:3.6,st:3,lA:[[0,0],[.3,-2.4],[.55,-.6],[1,0]],tw:[[0,-.4],[.55,.5],[1,0]]},
    {d:.38,h:.58,dm:1.3,arc:.9,rng:3.6,st:5,ln:[[0,0],[.35,-.2],[.58,.55],[1,0]],rA:[[0,0],[.58,.5],[1,0]],lA:[[0,0],[.58,.5],[1,0]]},
    {d:.72,h:.74,dm:2.6,arc:Math.PI,rng:5,kb:15,st:1,y:[[0,0],[.5,1.6],[.74,0]],wg:[[0,0],[.25,.9],[.5,-.6],[.74,.3],[1,0]],rA:[[0,0],[.5,-2.8],[.74,-.4],[1,0]],lA:[[0,0],[.5,-2.8],[.74,-.4],[1,0]]}],
    c:{d:.6,h:.55,dm:1.7,arc:1.2,rng:4.2,kb:14,st:15,y:[[0,0],[.3,.6],[.8,.6],[1,0]],wg:[[0,0],[.3,.8],[.8,.8],[1,0]],ln:[[0,0],[.3,.4],[.8,.4],[1,0]],rA:[[0,0],[.3,-1.6],[.8,-1.6],[1,0]],lA:[[0,0],[.3,-1.6],[.8,-1.6],[1,0]]},
    v:{rA:-2.6,lA:-2.6,wg:.6,y:.4}},
  /* the Hamadalian sub-officers fight like their emperor */
  get hamadalian(){return this.hamadalia},
  /* Alenia, Empress of the Conqrix: poised and precise. Staff sweeps from each side, a thrust, then the crystal
     raised for a burst of light all round her; her charge is a gliding thrust */
  alenia:{n:[
    {d:.32,h:.55,dm:1,arc:1.5,rng:3.8,st:2.5,rA:[[0,0],[.3,-2.2],[.6,-.8],[1,0]],tw:[[0,.4],[.6,-.5],[1,0]]},
    {d:.32,h:.55,dm:1,arc:1.5,rng:3.8,st:2.5,rA:[[0,-.8],[.3,-1.6],[.6,-.4],[1,0]],tw:[[0,-.4],[.6,.5],[1,0]]},
    {d:.36,h:.55,dm:1.2,arc:.8,rng:4.4,st:4,rA:[[0,0],[.3,.4],[.55,-1.6],[1,0]],ln:[[0,0],[.55,.3],[1,0]]},
    {d:.62,h:.7,dm:2.2,arc:Math.PI,rng:4.8,kb:12,st:0,rA:[[0,0],[.5,-3],[.75,-3],[1,0]],lA:[[0,0],[.5,-2.4],[.75,-2.4],[1,0]],y:[[0,0],[.55,.45],[1,0]]}],
    c:{d:.55,h:.55,dm:1.6,arc:1,rng:4.2,kb:12,st:14,rA:[[0,0],[.3,-1.6],[.85,-1.6],[1,0]],ln:[[0,0],[.3,.3],[.85,.3],[1,0]],y:[[0,0],[.3,.2],[.85,.2],[1,0]]},
    v:{rA:-3,lA:-2.4,y:.3}},
  /* Josiah Richards, the Prime Secretary: unhurried and exact. Long lashes of his golden chains that strike from well out of reach,
     a double overhead slam, a spinning sweep that catches everyone around him, and a forward throw that drags enemies in */
  primesecretary:{n:[
    {d:.4,h:.55,dm:1.1,arc:1.5,rng:4.2,st:1.5,rA:[[0,0],[.3,-2.6],[.55,-1.1],[1,0]],tw:[[0,-.3],[.55,.55],[1,0]]},
    {d:.4,h:.55,dm:1.1,arc:1.5,rng:4.2,st:1.5,lA:[[0,0],[.3,-2.6],[.55,-1.1],[1,0]],tw:[[0,.3],[.55,-.55],[1,0]]},
    {d:.5,h:.62,dm:1.4,arc:1,rng:4.6,st:1.5,rA:[[0,0],[.4,-3.1],[.62,-1],[1,0]],lA:[[0,0],[.4,-3.1],[.62,-1],[1,0]],ln:[[0,0],[.4,-.15],[.62,.3],[1,0]]},
    {d:.72,h:[.35,.6,.85],dm:.9,arc:Math.PI,rng:5,kb:13,st:0,rA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],lA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],tw:[[0,0],[.15,0],[.9,T2]]}],
    c:{d:.62,h:.55,dm:1.7,arc:.75,rng:5.4,kb:15,st:5,rA:[[0,0],[.3,.6],[.55,-1.6],[.9,-1.6],[1,0]],lA:[[0,0],[.3,.6],[.55,-1.6],[.9,-1.6],[1,0]],ln:[[0,-.1],[.55,.3],[1,0]]},
    v:{rA:-3,lA:-3,y:.3}},
  /* Lord Zark, the Prime Evil: savage blade sweeps from both forearms, a spinning wing-slash and a winged pounce */
  lordzark:{n:[
    {d:.3,h:.5,dm:.95,arc:1.6,st:3.5,rA:[[0,0],[.3,-2.3],[.6,-.7],[1,0]],tw:[[0,0],[.3,.75],[.6,-.75],[1,0]]},
    {d:.3,h:.5,dm:.95,arc:1.6,st:3.5,lA:[[0,0],[.3,-2.3],[.6,-.7],[1,0]],tw:[[0,0],[.3,-.75],[.6,.75],[1,0]]},
    {d:.36,h:.55,dm:1.15,arc:1.3,st:3,rA:[[0,0],[.35,-2.6],[.6,-.5],[1,0]],lA:[[0,0],[.35,-2.6],[.6,-.5],[1,0]],ln:[[0,0],[.35,-.15],[.6,.25],[1,0]],wg:[[0,0],[.35,.5],[1,0]]},
    {d:.52,h:[.4,.7],dm:1.1,arc:Math.PI,rng:4,kb:11,st:1.5,rA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],lA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],tw:[[0,0],[.15,0],[.9,T2]],wg:[[0,0],[.15,.7],[.9,.7],[1,0]]}],
    c:{d:.58,h:.62,dm:1.8,arc:1.3,rng:4,kb:13,st:12,y:[[0,0],[.35,1.3],[.62,0]],rA:[[0,0],[.35,-3],[.62,-.4],[1,0]],lA:[[0,0],[.35,-3],[.62,-.4],[1,0]],wg:[[0,0],[.3,.9],[.62,-.3],[1,0]],ln:[[0,0],[.35,-.2],[.62,.4],[1,0]]},
    v:{rA:-1.6,lA:-1.6,wg:.8}},
  /* Primercer, Vector of Chaos: no pattern at all. Each blow is picked at random, at a random speed */
  primercer:{rnd:true,n:[
    {d:.34,h:.55,dm:1,arc:Math.PI,rng:3.4,st:2,rA:[[0,0],[.2,-1.5],[.8,-1.5],[1,0]],tw:[[0,0],[.85,T2*.75],[1,T2]]},
    {d:.32,h:[.35,.7],dm:.6,arc:1.2,st:4,rA:[[0,0],[.2,-2.6],[.4,-.3],[.6,-2.4],[.8,-.3],[1,0]],lA:[[0,0],[.2,-.3],[.4,-2.6],[.6,-.3],[.8,-2.4],[1,0]],tw:[[0,0],[.3,.4],[.6,-.4],[1,0]]},
    {d:.34,h:.55,dm:1.1,arc:.9,st:9,ln:[[0,0],[.3,-.3],[.55,.75],[1,0]],rA:[[0,0],[.55,.7],[1,0]],lA:[[0,0],[.55,.7],[1,0]]},
    {d:.38,h:.55,dm:1.1,arc:1,st:5,y:[[0,0],[.4,.8],[.7,0]],rL:[[0,0],[.3,.4],[.55,-1.7],[.8,0]],lL:[[0,0],[.4,.5],[.8,0]],ln:[[0,0],[.55,-.3],[1,0]]},
    {d:.32,h:.5,dm:.95,arc:1.4,st:3,lA:[[0,0],[.3,-2.4],[.55,-.5],[1,0]],tw:[[0,0],[.3,-1],[.55,.6],[1,0]],ln:[[0,0],[.3,.2],[1,0]]}],
    c:{d:.78,h:[.3,.55,.8],dm:.75,arc:Math.PI,rng:3.8,kb:9,st:5,rA:[[0,0],[.1,-1.5],[.9,-1.5],[1,0]],lA:[[0,0],[.1,-1.5],[.9,-1.5],[1,0]],tw:[[0,0],[.1,0],[.95,T2*2]],y:[[0,0],[.5,.35],[1,0]]},
    v:{rA:-2.6,lA:-.6,ln:.2}},
  /* Tyromairon, Vector of Darkness: patient and sly. Low, darting thrusts, a feint to the side, and a twin blast at the end */
  tyromairon:{n:[
    {d:.28,h:.55,dm:.9,arc:.9,rng:3.7,st:7,ln:[[0,.1],[.3,.45],[1,0]],rA:[[0,.3],[.3,.5],[.55,-1.6],[1,0]],rL:[[0,0],[.55,-.5],[1,0]],lL:[[0,0],[.55,.4],[1,0]]},
    {d:.28,h:.55,dm:.9,arc:.9,rng:3.7,st:7,ln:[[0,.1],[.3,.45],[1,0]],lA:[[0,.3],[.3,.5],[.55,-1.6],[1,0]],lL:[[0,0],[.55,-.5],[1,0]],rL:[[0,0],[.55,.4],[1,0]]},
    {d:.36,h:.6,dm:1.2,arc:1.3,st:2,tw:[[0,0],[.35,-1.1],[.6,.5],[1,0]],rA:[[0,0],[.35,-.5],[.6,-1.8],[1,0]],ln:[[0,0],[.35,.35],[1,0]]},
    {d:.5,h:.65,dm:2.3,arc:.75,rng:4.6,kb:14,st:0,ln:[[0,0],[.45,.5],[.65,-.05],[1,0]],rA:[[0,0],[.45,.6],[.65,-1.65],[1,0]],lA:[[0,0],[.45,.6],[.65,-1.65],[1,0]]}],
    c:{d:.44,h:.62,dm:1.7,arc:1,rng:3.8,kb:12,st:18,ln:[[0,0],[.15,.6],[.6,.6],[1,0]],rA:[[0,0],[.3,.9],[.62,-1.6],[1,0]],lA:[[0,0],[.3,.9],[.62,-1.6],[1,0]],y:[[0,0],[.3,-.25],[.62,0]]},
    v:{rA:-1.6,lA:-1.6,ln:.35}},
  /* Tyronihlus, Vector of Order: drilled and exact. Upright, straight jabs in strict rhythm, then a stamp and drive */
  tyronihlus:{n:[
    {d:.3,h:.5,dm:.95,arc:.85,rng:3.6,st:3,rA:[[0,0],[.25,.4],[.5,-1.6],[1,0]]},
    {d:.3,h:.5,dm:.95,arc:.85,rng:3.6,st:3,lA:[[0,0],[.25,.4],[.5,-1.6],[1,0]]},
    {d:.3,h:.5,dm:.95,arc:.85,rng:3.6,st:3,rA:[[0,0],[.25,.4],[.5,-1.6],[1,0]]},
    {d:.46,h:.6,dm:2.1,arc:.95,rng:4.1,kb:12,st:4,lL:[[0,0],[.35,-.9],[.6,0]],rA:[[0,0],[.35,.4],[.6,-1.6],[1,0]],lA:[[0,0],[.35,.4],[.6,-1.6],[1,0]]}],
    c:{d:.7,h:[.3,.55,.8],dm:.8,arc:.9,rng:3.8,kb:8,st:5,rA:[[0,0],[.3,-1.6],[.42,0],[.8,-1.6],[1,0]],lA:[[0,0],[.3,0],[.55,-1.6],[.67,0],[1,0]],lL:[[0,0],[.3,-.4],[.42,0],[.55,-.4],[.67,0],[.8,-.4],[1,0]]},
    v:{rA:-3,lA:0}},
  /* Tyrotaronus, Vector of Neutrality: every move balanced by its mirror. Calm, even sweeps and a measured turn */
  tyrotaronus:{n:[
    {d:.34,h:.55,dm:1.05,arc:1.4,st:2.5,rA:[[0,0],[.3,-1.6],[.7,-1.6],[1,0]],tw:[[0,0],[.3,.7],[.7,-.7],[1,0]]},
    {d:.34,h:.55,dm:1.05,arc:1.4,st:2.5,lA:[[0,0],[.3,-1.6],[.7,-1.6],[1,0]],tw:[[0,0],[.3,-.7],[.7,.7],[1,0]]},
    {d:.38,h:.6,dm:1.15,arc:1,st:2.5,rA:[[0,0],[.35,.5],[.6,-1.6],[1,0]],lA:[[0,0],[.35,.5],[.6,-1.6],[1,0]]},
    {d:.56,h:.6,dm:2.1,arc:Math.PI,rng:4,kb:11,st:0,rA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],lA:[[0,0],[.15,-1.6],[.9,-1.6],[1,0]],tw:[[0,0],[.15,0],[.9,T2]]}],
    c:{d:.62,h:.65,dm:1.6,arc:Math.PI,rng:4.4,kb:12,st:0,rA:[[0,0],[.45,-3],[.65,-.6],[1,0]],lA:[[0,0],[.45,-3],[.65,-.6],[1,0]],y:[[0,0],[.45,.3],[.65,0]]},
    v:{rA:-1.6,lA:-1.6}},
  /* Archamus, the Prime Good: righteous and deliberate. Heavy hammer blows, and a leaping judgment smash */
  archamus:{n:[
    {d:.44,h:.6,dm:1.3,arc:1,st:2,rA:[[0,0],[.4,-3],[.6,-.2],[1,0]],ln:[[0,0],[.4,-.12],[.6,.3],[1,0]]},
    {d:.44,h:.6,dm:1.3,arc:1.7,st:2,rA:[[0,0],[.3,-1.5],[.85,-1.5],[1,0]],tw:[[0,0],[.35,1],[.65,-.9],[1,0]]},
    {d:.42,h:.6,dm:1.25,arc:1.1,st:2,rA:[[0,.3],[.35,.9],[.6,-2.7],[1,0]],ln:[[0,0],[.35,.25],[.6,-.15],[1,0]]},
    {d:.7,h:.72,dm:2.7,arc:Math.PI,rng:4.6,kb:14,st:1.5,rA:[[0,0],[.5,-3.1],[.72,-.2],[1,0]],lA:[[0,0],[.5,-3.1],[.72,-.2],[1,0]],y:[[0,0],[.5,.8],[.72,0]],ln:[[0,0],[.5,-.2],[.72,.45],[1,0]]}],
    c:{d:.6,h:.6,dm:1.7,arc:1.1,rng:4.2,kb:14,st:12,rA:[[0,0],[.25,.5],[.6,-1.6],[1,0]],lA:[[0,0],[.25,.5],[.6,-1.6],[1,0]],ln:[[0,0],[.6,.35],[1,0]]},
    v:{rA:-3,lA:-2.2}},
  /* Apolinothanatus, Vector of Light: graceful and flowing. Sweeping arcs, a rising pirouette, and a gliding dash */
  apolinothanatus:{n:[
    {d:.34,h:.55,dm:1,arc:1.5,st:3,rA:[[0,0],[.3,-2],[.7,-1],[1,0]],tw:[[0,0],[.3,.8],[.75,-.8],[1,0]],y:[[0,0],[.5,.18],[1,0]]},
    {d:.34,h:.55,dm:1,arc:1.5,st:3,lA:[[0,0],[.3,-2],[.7,-1],[1,0]],tw:[[0,0],[.3,-.8],[.75,.8],[1,0]],y:[[0,0],[.5,.18],[1,0]]},
    {d:.4,h:.6,dm:1.15,arc:Math.PI,rng:3.4,st:2,rA:[[0,-.5],[.6,-2.3],[1,0]],lA:[[0,-.5],[.6,-2.3],[1,0]],tw:[[0,0],[.9,T2]],y:[[0,0],[.6,.35],[1,0]]},
    {d:.6,h:.7,dm:2.1,arc:Math.PI,rng:4.3,kb:12,st:1,rA:[[0,0],[.5,-2.8],[.85,-1.4],[1,0]],lA:[[0,0],[.5,-2.8],[.85,-1.4],[1,0]],tw:[[0,0],[.9,T2]],y:[[0,0],[.55,.65],[1,0]]}],
    c:{d:.55,h:.6,dm:1.6,arc:1.3,rng:4,kb:12,st:14,y:[[0,0],[.2,.4],[.8,.4],[1,0]],rA:[[0,0],[.3,.8],[.6,-1.9],[1,0]],lA:[[0,0],[.3,.8],[.6,-1.9],[1,0]],ln:[[0,0],[.3,.3],[.6,0]]},
    v:{rA:-2.7,lA:-2.7,y:.4}},
  /* Librae, Tyromairon's wife: a duellist's footwork. A lunging thrust, a backhand cut, two crossing cuts, then a leap
     that brings her blade down on everyone around her; her charge is a long running thrust */
  librae:{n:[
    {d:.26,h:.5,dm:.85,arc:.8,rng:4,st:8,rA:[[0,.2],[.25,.4],[.5,-1.6],[1,0]],ln:[[0,0],[.5,.4],[1,0]],rL:[[0,0],[.5,-.7],[1,0]],lL:[[0,0],[.5,.4],[1,0]]},
    {d:.28,h:.5,dm:.9,arc:1.4,st:3,rA:[[0,-1.6],[.25,-2.1],[.55,-.6],[1,0]],tw:[[0,-.5],[.55,.7],[1,0]]},
    {d:.36,h:[.42,.66],dm:.7,arc:1.2,st:3,rA:[[0,0],[.3,-2.5],[.5,-.5],[1,0]],lA:[[0,0],[.45,-2.5],[.7,-.5],[1,0]],tw:[[0,.3],[.5,-.3],[.7,.3],[1,0]]},
    {d:.6,h:.7,dm:2.2,arc:Math.PI,rng:4.3,kb:13,st:3,y:[[0,0],[.45,1],[.7,0]],rA:[[0,0],[.45,-3],[.7,-.3],[1,0]],lA:[[0,0],[.45,-3],[.7,-.3],[1,0]],ln:[[0,0],[.45,-.2],[.7,.5],[1,0]],rL:[[0,0],[.45,-.5],[.7,0]]}],
    c:{d:.42,h:.6,dm:1.6,arc:.9,rng:4.2,kb:12,st:20,ln:[[0,0],[.2,.55],[.7,.55],[1,0]],rA:[[0,0],[.2,-1.6],[.8,-1.6],[1,0]],lA:[[0,0],[.2,.6],[.8,.6],[1,0]],rL:[[0,0],[.25,-.6],[.8,-.6],[1,0]],lL:[[0,0],[.25,.5],[.8,.5],[1,0]]},
    v:{rA:-2.4,lA:.5,ln:.15}},
  /* Archamostra, Obsidnia's son: his father's crushing blows, but quicker. A rising cut, a hammer-fist, a spinning
     cleave, then a leap that brings both fists down on everyone around him; his charge is a shoulder-first ram */
  archamostra:{n:[
    {d:.32,h:.55,dm:1,arc:1.1,st:4,rA:[[0,.3],[.3,.5],[.55,-2.4],[1,0]],ln:[[0,0],[.3,.15],[.55,-.15],[1,0]],tw:[[0,-.3],[.55,.3],[1,0]]},
    {d:.36,h:.55,dm:1.15,arc:1,st:3,lA:[[0,0],[.3,-2.8],[.55,-.2],[1,0]],ln:[[0,0],[.3,-.1],[.55,.35],[1,0]],tw:[[0,.2],[.55,-.25],[1,0]]},
    {d:.44,h:[.4,.7],dm:.9,arc:Math.PI,rng:3.8,st:2,rA:[[0,-1.5],[1,-1.5]],lA:[[0,-1.5],[1,-1.5]],tw:[[0,0],[.9,T2]],ln:[[0,0],[.5,.2],[1,0]]},
    {d:.62,h:.72,dm:2.3,arc:Math.PI,rng:4.3,kb:13,st:2,rA:[[0,0],[.45,-3.1],[.72,-.2],[1,0]],lA:[[0,0],[.45,-3.1],[.72,-.2],[1,0]],y:[[0,0],[.45,1.2],[.72,0],[1,0]],ln:[[0,0],[.45,-.2],[.72,.5],[1,0]],rL:[[0,0],[.45,-.6],[.72,0]],lL:[[0,0],[.45,-.6],[.72,0]]}],
    c:{d:.52,h:.55,dm:1.6,arc:1.2,rng:3.8,kb:15,st:17,ln:[[0,0],[.2,.6],[.8,.6],[1,0]],tw:[[0,0],[.2,-.6],[.8,-.6],[1,0]],rA:[[0,0],[.2,.5],[.8,.5],[1,0]],lA:[[0,0],[.2,-.8],[.8,-.8],[1,0]]},
    v:{rA:-3,lA:-2.2,ln:-.15}},
  /* Taredesiba I, the Emperor: the quickest fighter on the field. A trained martial artist's jab, cross, front kick and roundhouse */
  taredesiba:{n:[
    {d:.22,h:.5,dm:.7,arc:.9,st:4,rA:[[0,0],[.45,-1.6],[1,0]],lA:[[0,-.55],[1,-.55]],tw:[[0,0],[.45,-.25],[1,0]]},
    {d:.22,h:.5,dm:.7,arc:.9,st:4,lA:[[0,-.55],[.45,-1.6],[1,0]],rA:[[0,-.55],[1,-.55]],tw:[[0,0],[.45,.3],[1,0]]},
    {d:.3,h:.55,dm:.95,arc:.9,rng:3.8,st:3,rL:[[0,0],[.3,-1.2],[.55,-1.55],[.8,0]],rK:[[0,0],[.3,1.5],[.55,0],[.8,0]],rA:[[0,-.55],[1,-.55]],lA:[[0,-.55],[1,-.55]],ln:[[0,0],[.55,-.15],[1,0]]},
    {d:.42,h:.6,dm:1.7,arc:Math.PI,rng:3.9,kb:12,st:1.5,lL:[[0,0],[.3,-1.4],[.8,-1.4],[1,0]],tw:[[0,0],[.2,0],[.9,T2]],y:[[0,0],[.5,.25],[1,0]],rA:[[0,-.55],[1,-.55]],lA:[[0,-.55],[1,-.55]]}],
    c:{d:.46,h:.6,dm:1.6,arc:1.1,rng:3.8,kb:13,st:15,y:[[0,0],[.35,.7],[.7,0]],rL:[[0,0],[.35,-1.4],[.8,0]],rK:[[0,0],[.35,1.7],[.8,0]],rA:[[0,0],[.35,.6],[1,0]],lA:[[0,0],[.35,.6],[1,0]]},
    v:{rA:-1.6,lA:-1.6,ln:-.1}}
};
/* a chapter can put a character in another model of theirs (models on the stage): hooded Archamus fights as Archamus */
MOVES.archamushooded=MOVES.archamus;
const kf=(K,p)=>{if(!K)return 0;if(p<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(p<=K[i][0]){const a=K[i-1],b=K[i],t=(p-a[0])/Math.max(1e-6,b[0]-a[0]),e=t*t*(3-2*t);return a[1]+(b[1]-a[1])*e}return K[K.length-1][1]};
const hitsOf=m=>Array.isArray(m.h)?m.h:[m.h];
/* the next combo move for a unit; Primercer's are random, in order and speed */
function nextMove(u,i){const S=MOVES[u.model];if(!S)return null;
  if(S.rnd){const m=S.n[Math.floor(Math.random()*S.n.length)],f=.8+Math.random()*.45;return {...m,d:m.d*f,dm:(m.dm||1)*(i===3?1.8:1)*f,arc:i===3?Math.PI:m.arc,kb:i===3?12:m.kb}}
  return S.n[i%4]}
function anim(u,dt){
  const R=u.rig,root=u.root;
  if(u.dead){u.deadT+=dt;/* legs and knees ease back to straight, so nobody falls with a foot frozen in the air mid-stride */
    {const f=Math.max(0,1-dt*12);for(const k of ['leftLeg','rightLeg','leftKnee','rightKnee']){const r=R[k];if(r)r.o.rotation.x=r.r.x+(r.o.rotation.x-r.r.x)*f}}
    root.rotation.x=-Math.min(1,u.deadT*3)*Math.PI/2;if(u.deadT>1.4)root.position.y=u.pos.y-(u.deadT-1.4)*1.5;if(u.deadT>2.6){u.gone=true;root.visible=false}return}
  u.ph+=dt*(3+u.moving*1.05);
  const sw=Math.min(1,u.moving/4)*.7*Math.sin(u.ph);
  const set=(k,x)=>{const r=R[k];if(r)r.o.rotation.x=r.r.x+x};
  set('leftLeg',sw);set('rightLeg',-sw);set('leftArm',-sw*.6);
  const vec=u===B.P&&B.vecT>0;
  if(u.down>0){/* knocked flat, then back up */const k=u.down>.35?1:u.down/.35;root.position.set(u.pos.x,u.pos.y+.15*k,u.pos.z);root.rotation.y=u.yaw;root.rotation.x=-1.35*Math.min(1,(.9-u.down)*8)*k;set('leftArm',-.4*k);set('rightArm',-.4*k);return}
  let tw=0,ln=0,hy=0,wg=0;
  if(u.guard){set('leftArm',-1.5);set('rightArm',-1.3)}
  else if(vec){const v=MOVES[u.model]?.v||{rA:-2.7,lA:-2.7};set('leftArm',v.lA||0);set('rightArm',v.rA||0);ln=v.ln||0;hy=(v.y||0)+Math.sin(B.t*6)*.05;wg=v.wg||0}
  else if(u.atkT>0&&u.mv){/* this character's own move */const m=u.mv,p=clamp(1-u.atkT/u.atkD);
    set('rightArm',kf(m.rA,p));set('leftArm',kf(m.lA,p));set('rightLeg',kf(m.rL,p));set('leftLeg',kf(m.lL,p));set('rightKnee',kf(m.rK,p));set('leftKnee',kf(m.lK,p));
    tw=kf(m.tw,p);ln=kf(m.ln,p);hy=kf(m.y,p);wg=kf(m.wg,p)}
  else if(u.atkT>0){const p=1-u.atkT/u.atkD;set('rightArm',u.akind==='c'?-1.6:lerp(-2.7,-.3,clamp(p*1.6)));if(u.akind==='c')set('leftArm',-1.6)}
  else if(!u.guard)set('rightArm',sw*.6);
  if(R.tail)R.tail.o.rotation.y=R.tail.r.y+Math.sin(u.ph*.5)*.25;
  if(R.leftWing){R.leftWing.o.rotation.y=R.leftWing.r.y+Math.sin(u.ph*.4)*.2+wg;R.rightWing.o.rotation.y=R.rightWing.r.y-Math.sin(u.ph*.4)*.2-wg}
  root.position.set(u.pos.x,u.pos.y+(u.hitT>0?.08:0)+hy,u.pos.z);root.rotation.y=u.yaw+tw;root.rotation.x=u.hitT>0||u.stun>0?-.18:ln;
}
/* ---------------- encounter cutscenes (DW2: fade to black, the officer you're about to fight, back to battle) ---------------- */
/* "Name@Leader": lines for an officer fighting in that leader's army, used before their usual ones */
const LINES={ /* three per officer, one picked at random; the same in every chapter and in free mode */
  'Archamus':['The Apotheosis has begun. Kneel, or be swept aside by the light!','The light does not bargain, and neither do I.','You stand before the Prime Good. Turn back now!'],
  'Apolinothanatus':['I walked in despair longer than you can imagine. Turn back, while you still can.','My brothers call me a traitor. Come, then, and see what the light can do.','The gate of the Sanctum is mine to guard. You will not pass it!'],
  'Lord Zark':['My brother\'s light ends here. Come, let me show you what lies beneath it!','Kneel to the Prime Evil, and I may let you watch the end.','Every light goes out in time. Yours goes out today!'],
  'Obsidnia':['Everything you have built will break. I will see to it myself!','I am the Vector of Destruction. You are only the next ruin.','My father trusts me alone. Let me show you why!'],
  'Primercer':['Order, light, thrones… I break them all. You\'re next!','Plans? Formations? How dull. Let\'s make a mess of it!','Chaos is not a ruler. It is what happens to rulers… and to you!'],
  'Tyromairon':['You never saw me coming. No one ever does.','Every debt is collected in the end. Yours is due.','Darkness is patient. I have waited long enough for this.'],
  'Tyronihlus':['My brother wills your end. I obey.','Order demands obedience. You have shown none.','My brother\'s will is law, and you are breaking it.'],
  'Tyrotaronus':['I take no side but balance. Today, balance demands your fall.','Good, evil… they matter little to me. Only the scales.','Do not take it personally. The balance must be kept.'],
  'Hamadalia IX':['The Hamadalian Empire does not ask. It takes.','My legions have broken a hundred worlds. Steca will be the next.','Stand aside, or be trampled under my legions.'],
  'Horpmala':['The Scourge has come. Burn with your world!','I am Horpmala, King of Demons. Kneel in the ash.','Your bones will crack in my fire, little emperor.'],
  "Gor'er'garen'dur":['Steca belongs to the Conqrix Tribes. You will leave it in pieces.','Another invader. My hammer has flattened better than you.','You have come far to die, outsider.'],
  'Josiah Richards':['I reset reality once. I can do it again.','My sons have had their wars. Now you answer to me.','You stand before the Prime Secretary. Kneel.'],
  'Taredesiba I':['By the light of Archamus, I will not fall to you!','My people remember whose light saved them. So do I!','The Taredesiban Empire bows to no darkness!'],
  'Alenia':['The Conqrix Empire has an Empress. You will learn her name.','This staff has broken stronger foes than you. Kneel.','The crystal sees your fear. So do I.'],
  "Alenia@Gor'er'garen'dur":['Steca is ours. You will not take it while I stand.','The crystal remembers every invader. You will not be the last.','Turn back, invader. This world has an Empress.'],
  'Librae':['My husband\'s enemies are mine. You chose badly.','For Tyromairon, I will cut you down.','Tyromairon sees everything. So do I.'],
  'Archamostra':['I am Obsidnia\'s son. Everything you have built will break, as he promised!','My father taught me destruction. Let me show you what I learned!','Steca is my home. Leave it, or leave it in pieces!'],
  'Lord Sevirrus':['I did not wait sixty years for my throne. I will not wait for you.','Kneel to the King of Aridaxx.','Lord Zark showed me how to take what I want. I want you gone.'],
  'Thomas Hawthorne':['I survived the Third World War. I will survive you.','Darius would have offered you a treaty. I am not Darius.','Gods, demons, Vectors… Kneel to Terra Imperia, or be the first world it burns.'],
  'Grekitan':['The gardens are his, and the Grek keep them. Turn back.','We have never seen his face. We do not need to.','No one walks in Archiostal without leave. You have none.'],
  'Librae@Archamus':['I fight for Archamus today. Not even my husband will stop me.','Tyromairon stands with his father. I stand here.','The Sanctum will not fall while I guard it.']};
const DEFEAT_LINES={ /* last words, three per officer */
  'Archamus':['The light… dims… but it will rise again.','Brother… you have not won… not truly.','The Apotheosis… left unfinished…'],
  'Apolinothanatus':['So the light fails me… as despair once did.','Forgive me, Archamus… I could not hold the gate.','Even now… I do not regret turning.'],
  'Lord Zark':['Impossible… the Prime Evil does not fall!','This is not the end… evil never truly dies.','Laugh while you can… I will return.'],
  'Obsidnia':['Destroyed… by the likes of you?','Father… forgive me…','Even in ruin… I am the Vector of Destruction.'],
  'Primercer':['Ha… now that\'s what I call chaos…','Fine… someone else can break things for a while.','Didn\'t see that coming… how delightful.'],
  'Tyromairon':['The darkness… was not deep enough.','Every debt comes due… even mine.','You will regret… that I am gone.'],
  'Tyronihlus':['Brother… I have failed you.','Order… broken…','My orders… were to win…'],
  'Tyrotaronus':['So the scales… tip against me.','Balance… restored, I suppose.','It matters little… now.'],
  'Hamadalia IX':['The Empire… will avenge me…','My legions… forgive me…','An emperor… falls…'],
  'Horpmala':['The fire… goes out…','The Scourge… is not… finished…','Impossible… a king of demons…'],
  "Gor'er'garen'dur":['The Tribes… will remember…','Brother… hold Steca…','Steca… was ours…'],
  'Josiah Richards':['Impossible… I set the rules of this reality…','My sons… finish what I started…','Even fallen… the chains remain.'],
  'Taredesiba I':['Archamus… I go to your light.','My people… will remember…','My Empire… carry on without me…'],
  'Alenia':['The crystal… goes dark…','I was… an Empress…','My light… fading…'],
  "Alenia@Gor'er'garen'dur":['The crystal… goes dark…','Steca… forgive me…','Gor\'er\'garen\'dur… hold them…'],
  'Archamostra':['Father… I wasn\'t strong enough…','Tell my father… I did not run…','So this… is what ruin feels like…'],
  'Librae':['Tyromairon… I\'m sorry…','So this… is where I fall…','Husband… remember me…'],
  /* his father, not Lord Zark */
  'Lord Sevirrus':['Father, I\'m sorry.'],
  'Thomas Hawthorne':['Not here… not like this… There are older powers than mine… I see that now…','I am the Grand Imperarch… I am… Terra Imperia…','Sol… was mine…'],
  'Grekitan':['The gardens… will grow over me…','Archamus… the Grek… kept faith…','Tend them… without me…']};
const RETREAT_LINES={ /* falling back, three per officer */
  'Archamus':['I must withdraw… the Apotheosis must not fail!','Fall back! Guard the Sanctum!','This is not over. The light will return.'],
  'Apolinothanatus':['I must fall back… the gate will hold without me.','This is not over. The light will return.','Retreat… for now.'],
  'Lord Zark':['Hmph. Let them think they have won… for now.','Fall back! I will deal with you later!','This is merely a delay.'],
  'Obsidnia':['Tch… I will break you another day!','Fall back! This ruin can wait.','Remember my face. I will return for you.'],
  'Primercer':['Running away? Why not, it\'s chaotic!','Bored now. Bye!','Catch me if you can!'],
  'Tyromairon':['A wise man knows when to step into the shadows.','I will collect on this debt later.','Withdraw. Darkness can wait.'],
  'Tyronihlus':['Brother, I must withdraw. Forgive me.','Falling back, as ordered.','Retreat is also a kind of order.'],
  'Tyrotaronus':['The balance does not require my death today.','I will step aside. For now.','Neither victory nor defeat. I simply leave.'],
  'Hamadalia IX':['Legions, withdraw in order! We will return!','Sound the retreat. This world can wait.','The Empire will remember this insult.'],
  'Horpmala':['Back to the fire! I will return with more!','You have not seen the last of the Scourge!','Enough! The Scourge will feast another day!'],
  "Gor'er'garen'dur":['Fall back to the red rivers! We are not finished!','The Tribes will gather again. Steca is not yours.','Enough! We go, but we will return!'],
  'Josiah Richards':['This reality can wait. I have all the time there is.','I will withdraw. For now.','Every chain can be forged again.'],
  'Taredesiba I':['I must regroup! By Archamus\'s light, I will return!','Fall back! The Empire must survive!','This is not the end of the Taredesibans!'],
  'Alenia':['I must withdraw… the crystal needs time.','Fall back! The Empire still needs its Empress.','You have not seen the last of me.'],
  'Librae':['I must fall back… this is not over.','Not today. I withdraw.','You fight well. I will remember it.'],
  'Archamostra':['I fall back, Father! This isn\'t over!','Not yet… I will be stronger next time!','Retreat! I will return for you!'],
  'Lord Sevirrus':['Everyone kneels. Some of them just need help.','A king withdraws. He does not run.','Aridaxx will see me again, and so will you.'],
  'Thomas Hawthorne':['Enough… Enough! This changes nothing.','This field was never the prize. Get me out of here!','Terra Imperia does not retreat. It regroups. And it remembers.'],
  'Grekitan':['Wardens, fall back to the Spire!','The gardens are not lost while one Grek stands.','I withdraw. The light will not.'],
  'Librae@Tyromairon':['Tyromairon, I fall back to you!','Husband, I must withdraw!','Not today. I withdraw to my husband\'s side.']};
const pick=(T,u,d)=>{const l=T[u.name+'@'+u.army]||T[u.name]||[d];return l[Math.floor(Math.random()*l.length)]};
const CUT={fadeIn:.45,hold:.35,show:4.2,fadeOut:.4,back:.3},SHOW={meet:4.2,defeat:4.3,retreat:4.6,defect:4.8};
/* officer cutscenes: meeting them (meet), falling back when beaten in the campaign (retreat) and their defeat in free mode (defeat). One at a time; others wait their turn */
function startCut(u,kind='meet',src=null){
  u.met=true;
  if(B.cut){if(kind!=='meet')(B.cutQ=B.cutQ||[]).push([u,kind,src]);return null}
  const show=SHOW[kind];
  B.cut={u,kind,src,show,t:0,ph:0,len:CUT.fadeIn+CUT.hold+show+CUT.fadeOut+CUT.back,padPrev:{}};
  $('#bCut').classList.add('on');$('#bCB').style.opacity=0;['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));
  C.blip(220,90,.45,'sawtooth',.07);
  return B.cut;
}
/* a cutscene for this officer (leaders included) only when you beat them yourself; an ally beating them plays none */
const cutFor=(u,src)=>hostile(u)&&u.kind==='officer'&&u.model&&!u.sub&&!B.over&&alive(B.P)&&src===B.P;
function nextCut(){const q=B.cutQ;while(q&&q.length&&!B.cut){const [u,kind,src,after]=q.shift();if(B.over&&kind==='retreat')continue;const c=startCut(u,kind,src);if(c&&after)c.after=after}
  if(!B.cut&&B.winPend!=null&&!(q&&q.length)){const w=B.winPend;B.winPend=null;startWinCut(w||undefined)}}
/* an officer leaves the field: it counts as a defeat for morale */
function retreatOfficer(u,src){
  if(u.dead)return;dropItem(u,u.cmd||u===u.force?.lead);u.dead=true;u.gone=true;u.root.visible=false;u.retreated=true;u.hp=0;
  const f=u.force,g=src&&src.force;f.mor=Math.max(0,stars(f)-1);if(g&&g.side!==f.side)g.mor=Math.min(8,stars(g)+1);
  say(`${nm(u)} has retreated!!`);if(src===B.P)B.offKills++;
  B.units.forEach(v=>{if(v.leader===u&&alive(v))v.hp=Math.min(v.hp,12)});
}
function skipCut(){const c=B.cut;if(!c)return;const scr=c.kind==='bridge'||c.kind==='fire'||c.kind==='win',out=scr?c.out:CUT.fadeIn+CUT.hold+c.show,fin=scr?.45:CUT.fadeIn;
  if(scr){if(c.t<fin)c.t=out+c.t/fin*.45;else if(c.t<out)c.t=out;else return;C.sfx.move();return}
  /* jump to the fade back to battle, at the same darkness the screen has now */
  if(c.t<CUT.fadeIn)c.t=out+c.t/CUT.fadeIn*CUT.fadeOut;else if(c.t<out)c.t=out;else return;C.sfx.move()}
/* the defeated officer staggers, drops to a knee for their last words, then falls; the retreating one reels, then turns and runs */
function officerPose(u,c,s,dt){
  const R=u.rig,set=(n,x)=>{const q=R[n];if(q)q.o.rotation.x=q.r.x+x},root=u.root,H=R.head;
  root.rotation.order='YXZ';
  if(c.kind==='defeat'){
    const kneel=clamp((s-.9)/.4),fall=clamp((s-2.9)/.55),sway=Math.sin(s*5)*.06*(1-kneel);
    root.position.set(u.pos.x,u.pos.y-.42*kneel*(1-fall)+.12*fall,u.pos.z);root.rotation.set(lerp(-.12+sway,.22,kneel)*(1-fall)-fall*Math.PI/2,c.yaw0,0);
    set('leftArm',lerp(-.25,-.6,kneel));set('rightArm',lerp(-.15,.1,kneel));
    /* rigs with knees kneel properly; one-piece legs lunge so the body still drops */
    /* as they fall the legs straighten out, so they lie flat instead of with a foot in the air */
    const kl=kneel*(1-fall),st=1-fall;
    if(R.leftKnee){set('leftLeg',-1.4*kl);set('leftKnee',1.5*kl);set('rightLeg',.1*kl);set('rightKnee',1.55*kl)}
    else{set('leftLeg',lerp(.1,-1.45,kneel)*st);set('rightLeg',lerp(-.1,.95,kneel)*st)}
    if(H)H.o.rotation.x=H.r.x+lerp(-.15,.45,kneel);
    if(s<.05)spark(u.pos,true);
  }else{
    const turn=clamp((s-2.4)/.45),run=Math.max(0,s-2.75),away=c.yaw0+Math.PI;
    u.yaw=c.yaw0+angD(away,c.yaw0)*turn;
    const sp=7.5,dx=Math.sin(away)*sp*run,dz=Math.cos(away)*sp*run;u.pos.set(c.home.x+dx,c.home.y,c.home.z+dz);
    const sw=run>0?Math.sin(s*11)*.8:0,hunch=1-turn;
    root.position.set(u.pos.x,u.pos.y,u.pos.z);root.rotation.set(.18*hunch+(run>0?.12:0),u.yaw,0);
    set('leftLeg',sw);set('rightLeg',-sw);set('leftArm',run>0?-sw*.6:-.9*hunch);set('rightArm',run>0?sw*.6:-.2);
    if(H)H.o.rotation.x=H.r.x+.3*hunch;
  }
}
function cutFrame(dt){
  const c=B.cut,u=c.u,P=B.P;c.t+=dt;
  /* gamepad: A, X or Start skips */
  try{const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const b=p.buttons||[],now=!!(b[0]?.pressed||b[2]?.pressed||b[9]?.pressed);if(now&&!c.padPrev.s)skipCut();c.padPrev.s=now}}catch(e){}
  const t1=CUT.fadeIn,t2=t1+CUT.hold,t3=t2+c.show,t4=t3+CUT.fadeOut,t5=t4+CUT.back,t=c.t,K=c.kind,MT=K==='meet'||K==='defect'; /* MT: a standing shot (meeting them, or changing sides) */
  let blk;
  if(t<t1)blk=t/t1;
  else if(t<t2)blk=1;
  else if(t<t3)blk=1-clamp((t-t2)/.35);
  else if(t<t4)blk=(t-t3)/CUT.fadeOut;
  else blk=1-clamp((t-t4)/CUT.back);
  $('#bCB').style.opacity=blk;
  const inShot=t>=t1+CUT.hold*.5&&t<t4;
  if(inShot&&c.ph===0){
    c.ph=1;$('#s-battle').classList.add('cutting');
    {const f=u===P?c.src:P;if(f&&f!==u)u.yaw=Math.atan2(f.pos.x-u.pos.x,f.pos.z-u.pos.z)}u.atkT=0;u.kb.set(0,0);
    const col=u.force.col;const cl=$('#bCL');cl.innerHTML=esc(u.army);cl.style.color=col;cl.classList.toggle('dk',C.isDark(col));
    const line=K==='defect'?pick(DEFECT_LINES,u,'I fight for someone else now!'):K==='defeat'?pick(DEFEAT_LINES,u,'Defeated…'):K==='retreat'?pick(RETREAT_LINES,u,'Fall back!'):(B.st.lines?.[u.name]?(l=>l[Math.floor(Math.random()*l.length)])(B.st.lines[u.name]):pick(LINES,u,'You will go no further!'));
    $('#bCN').textContent=u.name;$('#bCQ').textContent=C.S.subs==='Off'?'':'"'+line+'"';
    for(const v of B.units)if(!v.gone)v.root.visible=v.pos.distanceTo(u.pos)<120;
    u.root.visible=true;c.home=u.pos.clone();c.yaw0=u.yaw;
  }
  if(c.ph===1&&t>=t2+.45){c.ph=2;$('#bCL').classList.add('on');$('#bCN').classList.add('on');if(MT){C.sfx.ok();spark(u.pos,true);if(K==='defect')C.blip(520,80,.7,'sawtooth',.07)}else C.blip(K==='defeat'?180:300,K==='defeat'?60:160,.5,'triangle',.07)}
  if(c.ph===2&&t>=t2+1.1){c.ph=3;$('#bCQ').classList.add('on')}
  if(c.ph<9&&t>=t4){c.ph=9;const H=u.rig.head;if(H)H.o.rotation.x=H.r.x;$('#s-battle').classList.remove('cutting');['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));B.snap=true;
    if(K==='defeat'){u.deadT=Math.max(u.deadT,.6);u.root.rotation.x=-Math.PI/2}
    if(K==='retreat'){if(c.home)u.pos.copy(c.home);retreatOfficer(u,c.src)}
    if(c.after)c.after()}
  if(t>=t5){B.cut=null;$('#bCut').classList.remove('on');$('#bCB').style.opacity=0;nextCut();C.renderer.render(scene,cam);return}
  if(c.ph>=1&&c.ph<9){
    /* the shot: low and in front of the officer, slowly closing in and swinging round as they strike a pose */
    /* swing the shot round to an angle where no wall or rock is in the way */
    if(c.aOff===undefined){const O=K==='retreat'?c.home:u.pos,Y0=MT?u.yaw:c.yaw0,path=MT?[[-.55,4.6],[.35,3.3],[-.1,4]]:[[.4,5.2],[-.1,4.4],[.15,4.8]];
      const clear=(px,pz)=>!B.boxes.some(b=>Math.abs(px-b.x)<b.hw+1.2&&Math.abs(pz-b.z)<b.hd+1.2)&&!B.near(px,pz).some(q=>Math.hypot(px-q.x,pz-q.z)<q.r+1);
      c.aOff=[0,.7,-.7,1.4,-1.4,2.2,-2.2,Math.PI].find(o=>path.every(([an,d])=>{const y=Y0+o+an;return [1,.5].every(m=>clear(O.x+Math.sin(y)*d*m,O.z+Math.cos(y)*d*m))}))??0}
    const k=clamp((t-t2)/c.show),Y=(MT?u.yaw:c.yaw0)+c.aOff,f=[Math.sin(Y),Math.cos(Y)],sd=[f[1],-f[0]],a=MT?lerp(-.55,.35,k):lerp(.4,-.1,k),dist=MT?lerp(4.6,3.3,k):lerp(5.2,4.4,k);
    const H0=K==='retreat'?c.home:u.pos,cx=H0.x+(f[0]*Math.cos(a)+sd[0]*Math.sin(a))*dist,cz=H0.z+(f[1]*Math.cos(a)+sd[1]*Math.sin(a))*dist;
    cam.position.set(cx,u.pos.y+(MT?lerp(.7,1.15,k):lerp(1.3,1.7,k)),cz);
    /* frame the officer right of centre, leaving the left for their name */
    {const dx=H0.x-cx,dz=H0.z-cz,l=Math.hypot(dx,dz)||1,rx=-dz/l,rz=dx/l,o=.95;cam.lookAt(H0.x-rx*o,u.pos.y+(K==='defeat'?lerp(1.3,.8,clamp((t-t2-2.6)/1)):MT?lerp(1.55,1.4,k):1.3),H0.z-rz*o);
      /* nobody stands between the camera and the officer */
      for(const v of B.units){if(v===u||v.gone)continue;const px=v.pos.x-cx,pz=v.pos.z-cz,along=(px*dx+pz*dz)/l,side=Math.abs(px*dz-pz*dx)/l;
        v.root.visible=v.pos.distanceTo(u.pos)<120&&!(along>-1.5&&along<l+.6&&side<1.6)&&Math.hypot(px,pz)>2.2}}
    const R=u.rig,set=(n,x)=>{const q=R[n];if(q)q.o.rotation.x=q.r.x+x};
    if(!MT){officerPose(u,c,t-t2,dt);for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const sc=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2);k.s.scale.setScalar(.2+sc);if(k.t<=0)k.s.visible=false}C.renderer.render(scene,cam);return}
    const raise=clamp((t-t2)/.5),strike=clamp((t-t2-.5)/.25);
    set('rightArm',lerp(lerp(0,-2.8,raise),-1.45,strike));set('leftArm',lerp(0,-.5,raise));set('leftLeg',-.18*raise);set('rightLeg',.22*raise);
    if(R.head)R.head.o.rotation.x=R.head.r.x-.12*raise;
    if(R.tail)R.tail.o.rotation.y=R.tail.r.y+Math.sin(t*2.4)*.25;
    if(R.leftWing){R.leftWing.o.rotation.y=R.leftWing.r.y+Math.sin(t*1.6)*.25;R.rightWing.o.rotation.y=R.rightWing.r.y-Math.sin(t*1.6)*.25}
    u.root.position.set(u.pos.x,u.pos.y,u.pos.z);u.root.rotation.set(0,u.yaw,0);
  }
  for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const sc=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2);k.s.scale.setScalar(.2+sc);if(k.t<=0)k.s.visible=false}
  C.renderer.render(scene,cam);
}
/* ---------------- a chapter's closing scene (winCut: {line}) ----------------
   Both his sons beaten, the Prime Secretary stands alone. A wide shot from behind him, looking out over the field to where
   they were; then close on his face, head bowed, as he says the line to himself (in italics, no name). Then VICTORY */
function startWinCut(why){
  const wc=B.st.winCut,sp=wc.who&&B.units.find(u=>u.name===wc.who&&alive(u)),P=sp||B.P,others=[B.camps[1],B.camps[2],B.camps[3]].filter(Boolean);
  const tx=others.reduce((a,c)=>a+c.x,0)/Math.max(1,others.length)||0,tz=others.reduce((a,c)=>a+c.z,0)/Math.max(1,others.length)||0;
  /* look towards where his sons were, turning aside if a wall, the Spire or a rock fills the view */
  const y0=Math.atan2(tx-P.pos.x,tz-P.pos.z),open=(px,pz)=>!B.boxes.some(b=>Math.abs(px-b.x)<b.hw+2&&Math.abs(pz-b.z)<b.hd+2)&&!B.near(px,pz).some(q=>q.r>2.5&&Math.hypot(px-q.x,pz-q.z)<q.r+2);
  /* someone else speaking at the gate of light turns his back to it, so it shines behind him */
  const yaw=sp&&B.esc?Math.atan2(P.pos.x-B.esc.x,P.pos.z-B.esc.z):y0+([0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,Math.PI].find(o=>[6,12,18,26,-6,-11].every(d=>open(P.pos.x+Math.sin(y0+o)*d,P.pos.z+Math.cos(y0+o)*d)))??0);
  if(sp){sp.atkT=0;sp.chargeT=0}
  B.cut={kind:'win',t:0,ph:0,why,line:wc.line,yaw,sp:P,aloud:!!sp,out:8.1,len:8.6,padPrev:{}};
  $('#bCut').classList.add('on');$('#bCB').style.opacity=0;['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));
  C.blip(196,180,1.8,'sine',.05);
}
function winFrame(dt){
  const c=B.cut,P=c.sp||B.P;c.t+=dt;
  try{const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const b=p.buttons||[],now=!!(b[0]?.pressed||b[2]?.pressed||b[9]?.pressed);if(now&&!c.padPrev.s)skipCut();c.padPrev.s=now}}catch(e){}
  const t=c.t,t1=.45,t2=.75,t3=3.3,t4=c.out,t5=t4+.45;
  let blk;if(t<t1)blk=t/t1;else if(t<t2)blk=1;else if(t<t3-.25)blk=1-clamp((t-t2)/.5);else if(t<t3)blk=clamp((t-(t3-.25))/.25);else if(t<t3+.25)blk=1-clamp((t-t3)/.25);else if(t<t4)blk=0;else blk=clamp((t-t4)/.45);
  $('#bCB').style.opacity=blk;
  if(c.ph===0&&t>=t1){c.ph=1;$('#s-battle').classList.add('cutting');P.yaw=c.yaw;P.atkT=0;P.chargeT=0}
  if(c.ph===1&&t>=t3+.7){c.ph=2;const q=$('#bCQ');q.textContent=C.S.subs==='Off'?'':c.aloud?'"'+c.line+'"':c.line;if(!c.aloud)q.classList.add('self');q.classList.add('on');C.blip(147,140,2.2,'sine',.035)}
  if(c.ph===2&&t>=t4-.5){c.ph=3;$('#bCQ').classList.remove('on')}
  if(t>=t5){B.cut=null;$('#bCut').classList.remove('on');$('#bCB').style.opacity=0;$('#bCQ').classList.remove('self','on');$('#s-battle').classList.remove('cutting');B.snap=true;
    const H=P.rig.head;if(H)H.o.rotation.x=H.r.x;
    /* the one who spoke at the gate steps through it */
    if(c.aloud&&B.esc){P.root.visible=false;P.leaving=true;P.hp=Math.max(P.hp,1);P.pos.set(B.esc.x,P.pos.y,B.esc.z)}
    end(true,c.why);C.renderer.render(scene,cam);return}
  if(c.ph<1){C.renderer.render(scene,cam);return}
  /* he stands still, arms at his sides; in the close shot his head drops */
  const R=P.rig,set=(n,x)=>{const q=R[n];if(q)q.o.rotation.x=q.r.x+x};
  ['leftArm','rightArm','leftLeg','rightLeg','leftKnee','rightKnee'].forEach(n=>set(n,0));
  const bow=t>t3?clamp((t-t3-.3)/1.2)*(c.aloud?.1:.32):0;if(R.head)R.head.o.rotation.x=R.head.r.x+bow;
  P.root.visible=true;P.root.position.set(P.pos.x,P.pos.y,P.pos.z);P.root.rotation.set(0,P.yaw,0);
  const f=[Math.sin(c.yaw),Math.cos(c.yaw)],sd=[f[1],-f[0]];
  let cx,cy,cz,lx,ly,lz;
  if(t<t3){/* wide, from behind him, looking out to where his sons were */
    const k=clamp((t-t2)/(t3-t2)),d=lerp(11,9,k);cx=P.pos.x-f[0]*d+sd[0]*3;cz=P.pos.z-f[1]*d+sd[1]*3;cy=P.pos.y+lerp(4.6,4,k);
    lx=P.pos.x+f[0]*30;ly=P.pos.y+2.5;lz=P.pos.z+f[1]*30}
  else{/* close on his face, a little to one side, pushing in */
    const k=clamp((t-t3)/(t4-t3)),d=lerp(3.4,2.6,k);cx=P.pos.x+f[0]*d+sd[0]*.9;cz=P.pos.z+f[1]*d+sd[1]*.9;cy=P.pos.y+1.75;
    lx=P.pos.x;ly=P.pos.y+lerp(1.85,1.78,k);lz=P.pos.z}
  cam.position.set(cx,cy,cz);cam.lookAt(lx,ly,lz);
  /* nobody else stands between the camera and him */
  for(const v of B.units){if(v===P||v.gone)continue;const px=v.pos.x-cx,pz=v.pos.z-cz,dx=P.pos.x-cx,dz=P.pos.z-cz,l=Math.hypot(dx,dz)||1,along=(px*dx+pz*dz)/l,side=Math.abs(px*dz-pz*dx)/l;
    v.root.visible=v.pos.distanceTo(P.pos)<160&&!(along>-1.5&&along<l+1&&side<2)&&!(t>=t3&&v.pos.distanceTo(P.pos)<6)}
  C.renderer.render(scene,cam);
}
/* ---------------- Chapter 1: Archamus destroys the bridge ----------------
   bridgeCut on a stage: true for Archamus's golden light, or {line, fire:true} for the enemy commander's own words and a
   column of hellfire instead (Lord Zark in An Unauthorised Apotheosis) */
const BRIDGE_LINE='None of you will set foot in the Sanctum!';
function startBridgeCut(i){
  B.bridgeDone=true;const bc=typeof B.st.bridgeCut==='object'?B.st.bridgeCut:{},FIRE=!!bc.fire;
  const [x,z,a]=B.bridges[i],bp=B.bridgeParts[i],P=B.P,ax=Math.sin(a),az=Math.cos(a);
  /* the end of the bridge on the player's side, and the camera on that bank */
  const sgn=(P.pos.x-x)*ax+(P.pos.z-z)*az>0?1:-1,sx=az,sz=-ax;
  /* stand off to whichever side (and at whichever distance) has no tree or rock between the camera and the bridge */
  const seen=(cx,cz)=>{for(let k=1;k<10;k++){const px=cx+(x-cx)*k/10,pz=cz+(z-cz)*k/10;if(B.near(px,pz).some(q=>Math.hypot(px-q.x,pz-q.z)<q.r+3.5))return false}return true};
  const [d0,s0]=[[46,16],[46,-16],[38,22],[38,-22],[54,10],[54,-10],[46,0]].find(([d,o])=>seen(x+ax*sgn*d+sx*o,z+az*sgn*d+sz*o))||[46,16];
  const shotB={pos:new THREE.Vector3(x+ax*sgn*d0+sx*s0,bp.y+13,z+az*sgn*d0+sz*s0),look:new THREE.Vector3(x,bp.y+1,z)};
  /* the beam of light and the glow around Archamus's hands */
  const gold=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,1,16,1,true),gold(FIRE?0xff4a00:0xffd860));beam.geometry.translate(0,.5,0);beam.userData.own=true;world.add(beam);
  const core=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,1,12,1,true),gold(FIRE?0xff9020:0xfffbe0));core.geometry.translate(0,.5,0);core.userData.own=true;world.add(core);
  const orb=new THREE.Sprite(new THREE.SpriteMaterial({map:sparkMat.map,color:FIRE?0xff5020:0xffe080,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:0}));world.add(orb);
  const light=new THREE.PointLight(FIRE?0xff4818:0xffd070,0,60,1.2);world.add(light);
  B.cut={kind:'bridge',i,x,z,a,bp,shotB,beam,core,orb,light,t:0,ph:0,debris:[],padPrev:{},out:7.15,len:7.9,line:bc.line||BRIDGE_LINE,fire:FIRE};
  $('#bCut').classList.add('on');$('#bCB').style.opacity=0;['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));
  C.blip(160,60,.6,'sawtooth',.07);
}
function hideBridge(c){if(c.hidden)return;c.hidden=true;const bp=c.bp;
  bp.deck.visible=false;bp.rails.forEach(r=>r.visible=false);
  const zero=new THREE.Matrix4().makeScale(0,0,0);for(let k=bp.p0;k<bp.p1;k++)bp.posts.setMatrixAt(k,zero);bp.posts.instanceMatrix.needsUpdate=true}
function shatterBridge(c){
  const {bp,x,z,a}=c,M=new THREE.MeshLambertMaterial({color:c.fire?0x3a1c10:0x8a6238,emissive:c.fire?0x7a2008:0}),R=new THREE.MeshLambertMaterial({color:c.fire?0x2a120a:0x6a4628,emissive:c.fire?0x5a1806:0});c.mats=[M,R];
  hideBridge(c);c.painted=true;B.paintGap(x,z,a);
  for(let k=0;k<22;k++){const d=(Math.random()-.5)*34,w=(Math.random()-.5)*10,rail=k>17,m=new THREE.Mesh(rail?new THREE.BoxGeometry(.25,.25,4+Math.random()*4):new THREE.BoxGeometry(2+Math.random()*3,.45,1.2+Math.random()*2.5),rail?R:M);
    m.position.set(x+Math.sin(a)*d+Math.cos(a)*w,bp.y+.3,z+Math.cos(a)*d-Math.sin(a)*w);m.rotation.y=a;m.userData.own=true;world.add(m);
    const out=Math.max(.2,1-Math.abs(d)/20);c.debris.push({m,v:new THREE.Vector3((Math.random()-.5)*10,14+Math.random()*16*out,(Math.random()-.5)*10),s:new THREE.Vector3(Math.random()*8-4,Math.random()*8-4,Math.random()*8-4)})}
  for(let k=0;k<8;k++){const p=new THREE.Vector3(x+(Math.random()-.5)*12,bp.y,z+(Math.random()-.5)*26);const sp=sparks[sparkI++%sparks.length];sp.s.position.set(p.x,p.y+1+Math.random()*3,p.z);sp.t=.5+Math.random()*.3;sp.big=true;sp.s.visible=true}
  const f=$('#bFlash');f.style.background=c.fire?'#ff7030':'';f.style.transition='none';f.style.opacity=.9;requestAnimationFrame(()=>{f.style.transition='opacity .7s';f.style.opacity=0;setTimeout(()=>f.style.background='',800)});
  C.blip(90,30,.8,'square',.1);C.blip(400,40,.5,'sawtooth',.06);
  /* hellfire: flames left burning on what is left of each end */
  if(c.fire){const L=new THREE.PointLight(0xff5a20,5,50,1.4);L.position.set(x,bp.y+3,z);world.add(L);c.flames=[L];
    for(const e of[-1,1])for(let k=0;k<4;k++){const fl=new THREE.Sprite(flameMat);const d=e*(15+Math.random()*4),w=(Math.random()-.5)*8;fl.position.set(x+Math.sin(a)*d+Math.cos(a)*w,bp.y+2.5,z+Math.cos(a)*d-Math.sin(a)*w);fl.scale.set(4+Math.random()*2,6+Math.random()*3,1);world.add(fl);c.flames.push(fl)}}
}
function endBridge(c){
  if(c.done)return;c.done=true;
  hideBridge(c);
  c.debris.forEach(d=>{world.remove(d.m);d.m.geometry.dispose()});c.debris.length=0;(c.mats||[]).forEach(m=>m.dispose());
  [c.beam,c.core].forEach(m=>{world.remove(m);m.geometry.dispose();m.material.dispose()});world.remove(c.orb);c.orb.material.dispose();world.remove(c.light);
  if(!c.painted)B.paintGap(c.x,c.z,c.a);
  const i=B.bridges.findIndex(b=>b[0]===c.x&&b[1]===c.z);if(i>=0){B.bridges.splice(i,1);B.bridgeParts.splice(i,1)}
}
function bridgeFrame(dt){
  const c=B.cut,A=B.enemyCmd,P=B.P;c.t+=dt;
  try{const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const b=p.buttons||[],now=!!(b[0]?.pressed||b[2]?.pressed||b[9]?.pressed);if(now&&!c.padPrev.s)skipCut();c.padPrev.s=now}}catch(e){}
  const t=c.t,t1=.45,t2=.75,t3=3.55,t4=c.out,t5=t4+.45,t6=c.len;
  let blk;if(t<t1)blk=t/t1;else if(t<t2)blk=1;else if(t<t4)blk=1-clamp((t-t2)/.35);else if(t<t5)blk=(t-t4)/.45;else blk=1-clamp((t-t5)/.3);
  $('#bCB').style.opacity=blk;
  if(c.ph===0&&t>=t1+.15){c.ph=1;$('#s-battle').classList.add('cutting');A.atkT=0;
    /* he faces out of the Sanctum, so the camera stands in the open with the spire behind him */
    {const S=B.plaza,dx=A.pos.x-S.x,dz=A.pos.z-S.z;A.yaw=Math.hypot(dx,dz)>1&&Math.hypot(dx,dz)<40?Math.atan2(dx,dz):Math.atan2(c.x-A.pos.x,c.z-A.pos.z)}
    $('#bCQ').textContent=C.S.subs==='Off'?'':'"'+c.line+'"'}
  /* no name caption here: that is for meeting an officer in battle */
  if(c.ph===1&&t>=t2+.4){c.ph=2;C.blip(200,900,1.4,'triangle',.05)}
  if(c.ph===2&&t>=t2+1){c.ph=3;$('#bCQ').classList.add('on')}
  if(c.ph>=1&&c.ph<4&&t>=t3){c.ph=4;['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'))}
  if(c.ph===4&&t>=t3+.95){c.ph=5;shatterBridge(c)}
  if(c.ph<9&&t>=t4+.45){c.ph=9;$('#s-battle').classList.remove('cutting');['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));endBridge(c);B.snap=true;
    const H=A.rig.head;if(H)H.o.rotation.x=H.r.x}
  if(t>=t6){B.cut=null;$('#bCut').classList.remove('on');$('#bCB').style.opacity=0;say(`${nm(A)} has destroyed the bridge!!`);nextCut();C.renderer.render(scene,cam);return}
  const R=A.rig,set=(n,x)=>{const q=R[n];if(q)q.o.rotation.x=q.r.x+x};
  if(c.ph>=1&&c.ph<4){
    /* shot A: Archamus calls down the light */
    /* pick an angle round him where no wall or rock is in the way */
    if(c.aOff===undefined){const clear=(px,pz)=>!B.boxes.some(b=>Math.abs(px-b.x)<b.hw+1.2&&Math.abs(pz-b.z)<b.hd+1.2)&&!B.near(px,pz).some(q=>Math.hypot(px-q.x,pz-q.z)<q.r+1);
      c.aOff=[0,.7,-.7,1.4,-1.4,2.2,-2.2,Math.PI].find(o=>[[.5,5.8],[-.2,4.9],[.15,5.3]].every(([an,d])=>{const y=A.yaw+o+an;return clear(A.pos.x+Math.sin(y)*d,A.pos.z+Math.cos(y)*d)&&clear(A.pos.x+Math.sin(y)*d*.5,A.pos.z+Math.cos(y)*d*.5)}))??0}
    const yw=A.yaw+c.aOff,k=clamp((t-t2)/(t3-t2)),f=[Math.sin(yw),Math.cos(yw)],sd=[f[1],-f[0]],an=lerp(.5,-.2,k),dist=lerp(5.8,4.9,k);
    const cx=A.pos.x+(f[0]*Math.cos(an)+sd[0]*Math.sin(an))*dist,cz=A.pos.z+(f[1]*Math.cos(an)+sd[1]*Math.sin(an))*dist;
    cam.position.set(cx,A.pos.y+lerp(1.1,1.3,k),cz);
    {const dx=A.pos.x-cx,dz=A.pos.z-cz,l=Math.hypot(dx,dz)||1;cam.lookAt(A.pos.x+dz/l*1.2,A.pos.y+lerp(1.5,1.6,k),A.pos.z-dx/l*1.2);
      for(const v of B.units){if(v===A||v.gone)continue;const px=v.pos.x-cx,pz=v.pos.z-cz,along=(px*dx+pz*dz)/l,side=Math.abs(px*dz-pz*dx)/l;v.root.visible=v.pos.distanceTo(A.pos)<120&&!(along>-1.5&&along<l+.6&&side<1.6)&&Math.hypot(px,pz)>2.2}}
    const up=clamp((t-t2)/.7);set('leftArm',-2.9*up);set('rightArm',-2.9*up);set('leftLeg',0);set('rightLeg',0);if(R.head)R.head.o.rotation.x=R.head.r.x-.3*up;
    A.root.visible=true;A.root.position.set(A.pos.x,A.pos.y,A.pos.z);A.root.rotation.set(0,A.yaw,0);
    const g=clamp((t-t2-.5)/1.2),pulse=1+Math.sin(t*14)*.08;c.orb.position.set(A.pos.x,A.pos.y+2.9,A.pos.z);c.orb.scale.setScalar((.6+g*1.3)*pulse);c.orb.material.opacity=g*.85;
    c.light.position.set(A.pos.x,A.pos.y+3,A.pos.z);c.light.intensity=g*6;
    /* the light rises from his hands into the sky */
    const rise=clamp((t-t2-1.4)/.8);c.core.position.set(A.pos.x,A.pos.y+3,A.pos.z);c.core.scale.set(.5,1+rise*160,.5);c.core.material.opacity=rise*.8;
  }else if(c.ph>=4&&c.ph<9){
    /* shot B: the light falls on the bridge */
    c.orb.material.opacity=0;c.light.position.set(c.x,c.bp.y+6,c.z);
    const s=c.shotB,k=t-t3,hit=.95,shake=k>hit?Math.max(0,1-(k-hit)/1.2)*.9:0;
    cam.position.set(s.pos.x+(Math.random()-.5)*shake,s.pos.y+(Math.random()-.5)*shake,s.pos.z+(Math.random()-.5)*shake);cam.lookAt(s.look);
    for(const v of B.units)if(!v.gone)v.root.visible=v.pos.distanceTo(s.look)<150;
    const fall=clamp(k/hit),top=c.bp.y+170*(1-fall*fall);
    const fade=k<hit?1:Math.max(0,1-(k-hit)/1.6),w=k<hit?1:1+(k-hit)*2.5;
    c.beam.position.set(c.x,top,c.z);c.beam.scale.set(w,c.bp.y+200-top,w);c.beam.material.opacity=.55*fade;
    c.core.position.set(c.x,top,c.z);c.core.scale.set(w,c.bp.y+200-top,w);c.core.material.opacity=.9*fade;
    c.light.intensity=(k<hit?fall:fade)*9;
    for(const d of c.debris){d.v.y-=32*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.s.x*dt;d.m.rotation.y+=d.s.y*dt;d.m.rotation.z+=d.s.z*dt;if(d.m.position.y<c.bp.y-3)d.m.visible=false}
  }
  for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const sc=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2)*(c.ph>=4?3:1);k.s.scale.setScalar(.2+sc);if(k.t<=0)k.s.visible=false}
  C.renderer.render(scene,cam);
}
/* ---------------- Chapter 5, the Battle of Timpur: Taredesiba I burns his own camp ----------------
   Once, in a chapter with tareFire: when you enter his camp, or after FIRE_T seconds of battle. He raises his gauntlet
   and the camp goes up in flames; then four duplicates of him appear around him, and all five scatter across the
   field, each leading troops of his own. They look and fight alike, and only one is real: beating a duplicate makes
   it vanish, and beating the real Taredesiba I wins as usual. The camp burns for the rest of the battle. Its fire
   hurts anyone not on his side who stands in it, but never takes their last scrap of life */
const FIRE_T=300,FIRE_LINES=['You want my camp? Then take it in ashes!','Now… which of us will you fight?'];
/* tareFire:'ally' is the same battle from his side (his campaign's Chapter 1): you are Taredesiba I. He burns his camp
   when a Conqrix officer breaks into it (or after FIRE_T), the fire hurts only his enemies, and the four duplicates
   fight beside you, each with troops of his own, while you stay where you are */
const tareSide=()=>B.st.tareFire==='ally'?'ally':'enemy',tareU=()=>tareSide()==='ally'?B.allyCmd||B.P:B.enemyCmd;
const fireTex=(()=>{const [c,g]=C.cvs(32,64),rg=g.createRadialGradient(16,46,1,16,40,24);rg.addColorStop(0,'rgba(255,250,210,1)');rg.addColorStop(.3,'rgba(255,190,60,.95)');rg.addColorStop(.65,'rgba(235,70,10,.55)');rg.addColorStop(1,'rgba(120,10,0,0)');g.fillStyle=rg;g.fillRect(0,0,32,64);return C.tex(c)})();
const smokeTex=(()=>{const [c,g]=C.cvs(32,32),rg=g.createRadialGradient(16,16,0,16,16,16);rg.addColorStop(0,'rgba(40,34,34,.75)');rg.addColorStop(1,'rgba(40,34,34,0)');g.fillStyle=rg;g.fillRect(0,0,32,32);return C.tex(c)})();
const flameMat=new THREE.SpriteMaterial({map:fireTex,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}),smokeMat=new THREE.SpriteMaterial({map:smokeTex,transparent:true,depthWrite:false});
/* the camp catches fire: flames along its walls and through it, smoke rising, an orange light. now: no growing in */
function igniteCamp(now){
  if(B.fire)return;const c=B.camps[tareSide()==='ally'?0:1],t0=performance.now()/1000-(now?99:0),fl=[],sm=[],r=Math.random;
  for(let i=0;i<54;i++){let x,z;if(i<30){const e=i%4,k=r()*2-1;x=c.x+(e<2?k*c.hw:(e===2?-1:1)*c.hw);z=c.z+(e<2?(e?1:-1)*c.hd:k*c.hd)}else{/* inside, but clear of the middle where he stands */do{x=c.x+(r()*2-1)*(c.hw-8);z=c.z+(r()*2-1)*(c.hd-8)}while(Math.hypot(x-c.x,z-c.z)<26)}
    const s=new THREE.Sprite(flameMat);s.renderOrder=2;world.add(s);fl.push({s,x,z,y:B.hB(x,z),w:5+r()*5,h:8+r()*9,ph:r()*7,at:i<30?(i/30)*1.3:.4+r()*1.6})}
  for(let i=0;i<16;i++){const x=c.x+(r()*2-1)*c.hw*.8,z=c.z+(r()*2-1)*c.hd*.8,s=new THREE.Sprite(smokeMat);world.add(s);sm.push({s,x,z,y:B.hB(x,z),ph:r()*6,at:.8+r()*1.5})}
  const light=new THREE.PointLight(0xff7a28,0,260,1.1);light.position.set(c.x,B.hB(c.x,c.z)+20,c.z);world.add(light);
  B.fire={c,t0,fl,sm,light,warned:false,side:tareSide()};
  const anim=()=>{const f=B.fire;if(!f)return;const T=performance.now()/1000-f.t0;
    for(const o of f.fl){const g=clamp((T-o.at)/.7),fl=1+Math.sin(T*9+o.ph)*.12+Math.sin(T*23+o.ph*2)*.06;o.s.visible=g>0;o.s.scale.set(o.w*g*fl,o.h*g*(2-fl),1);o.s.position.set(o.x,o.y+o.h*g*.42,o.z)}
    for(const o of f.sm){const g=clamp((T-o.at)/1.5),k=((T*.16+o.ph)%1);o.s.visible=g>0;o.s.position.set(o.x+k*6,o.y+10+k*46,o.z);o.s.scale.setScalar((8+k*26)*g);o.s.material.opacity=1}
    f.light.intensity=clamp(T/1.2)*(2+Math.sin(T*11)*.35)};
  B.fire.anim=anim;B.fx.push(anim);anim();
}
/* the burning camp: anyone not on Taredesiba I's side loses life while they stand in it, down to 1 */
function burnFrame(dt){const c=B.fire.c;
  for(const u of B.units){if(!alive(u)||u.faction===B.fire.side||u.leaving)continue;if(Math.abs(u.pos.x-c.x)>c.hw-3||Math.abs(u.pos.z-c.z)>c.hd-3)continue;
    u.hp=Math.max(Math.min(u.hp,1),u.hp-(u===B.P?u.max*.035:u.kind==='grunt'?3:u.max*.02)*dt);
    if(u===B.P&&!B.fire.warned){B.fire.warned=true;say('The camp is ablaze! Get out of the fire!!')}}}
/* the four duplicates' armies: Taredesiba I's name, banner, colour and morale */
function tareForces(){if(B.dupeF)return B.dupeF;const f0=tareU().force;
  B.dupeF=[0,1,2,3].map(()=>{const f={side:f0.side,name:f0.name,fac:f0.fac,col:f0.col,mor:f0.mor};B.forces.push(f);return f});return B.dupeF}
function spawnDupe(f,x,z){const T=tareU(),al=f.side==='ally',vis=modelUnit(T.model);vis.root.rotation.order='YXZ';world.add(vis.root);
  const u={faction:f.side,force:f,kind:'officer',name:T.name,army:f.name,col:f.col,model:T.model,dupe:true,met:true,pos:new THREE.Vector3(x,B.hB(x,z),z),yaw:T.yaw,kb:new THREE.Vector2(),cd:1,atkT:0,atkD:.42,ph:Math.random()*6,think:0,dead:false,deadT:0,moving:0,
    home:new THREE.Vector2(x,z),off:new THREE.Vector2(0,0),hp:al?440:T.max,max:al?440:T.max,dmg:al?8.5:T.dmg,speed:al?5.8:T.speed,reach:al?2.4:T.reach,rad:T.rad,root:vis.root,rig:vis.rig};
  /* yours fight as allied officers do (your own life and reach are a player's, not an officer's) */
  vis.root.position.copy(u.pos);vis.root.rotation.y=u.yaw;f.lead=u;B.units.push(u);return u}
/* a beaten duplicate: a flash of light and it is gone. Its army fights on without it */
function vanishDupe(u,src){u.dead=true;u.gone=true;u.hp=0;u.root.visible=false;
  for(let i=0;i<4;i++){const k=sparks[sparkI++%sparks.length];k.s.position.set(u.pos.x+(Math.random()-.5)*2,u.pos.y+.6+Math.random()*2.4,u.pos.z+(Math.random()-.5)*2);k.t=.32;k.big=true;k.s.visible=true}
  u.force.mor=Math.max(0,stars(u.force)-2);if(src===B.P&&u.faction!=='ally')B.offKills++;
  C.blip(1200,200,.5,'triangle',.07);say(u.faction==='ally'?`One of your duplicates has vanished!!`:`That ${nm(u)} was only a duplicate!!`)}
/* five places round the camp, fanned out towards the middle of the field, clear of the river, walls and rocks */
function scatterSpots(c){const out=[],a0=Math.atan2(-c.z,-c.x);
  const ok=(x,z)=>{const h=riverHit(x,z);return !(h&&h[2]<RIVER_HW+6)&&!B.boxes.some(b=>Math.abs(x-b.x)<b.hw+3&&Math.abs(z-b.z)<b.hd+3)&&B.near(x,z).every(q=>Math.hypot(x-q.x,z-q.z)>q.r+2)};
  for(let i=0;i<5;i++){let p=null;for(let k=0;k<16&&!p;k++){const a=a0+(i-2)*.6+(k?(Math.random()-.5)*.5:0),r=Math.max(c.hw,c.hd)+30+Math.random()*40+k*5;
      const x=clamp(c.x+Math.cos(a)*r,-W+20,W-20),z=clamp(c.z+Math.sin(a)*r,-D+20,D-20);if(ok(x,z))p=[x,z]}out.push(p||[c.x,c.z])}
  return out}
function startFireCut(){
  B.fireDone=true;
  B.cut={kind:'fire',t:0,ph:0,padPrev:{},out:9.4,len:10.15,dupes:[]};
  $('#bCut').classList.add('on');$('#bCB').style.opacity=0;['#bCL','#bCN','#bCQ'].forEach(s=>$(s).classList.remove('on'));
  C.blip(140,50,.6,'sawtooth',.07);
}
/* a shot on him from an angle with no wall or rock in the way, hiding whatever stands between */
function heroShot(A,c,yOff,dist,h,lookY,front){
  if(c.aOff===undefined){const clear=(px,pz)=>!B.boxes.some(b=>Math.abs(px-b.x)<b.hw+1.2&&Math.abs(pz-b.z)<b.hd+1.2)&&!B.near(px,pz).some(q=>Math.hypot(px-q.x,pz-q.z)<q.r+1);
    c.aOff=[0,.7,-.7,1.4,-1.4,2.2,-2.2,Math.PI].find(o=>[[.3,9],[0,6],[.2,13]].every(([an,d])=>{const y=A.yaw+o+an;return clear(A.pos.x+Math.sin(y)*d,A.pos.z+Math.cos(y)*d)&&clear(A.pos.x+Math.sin(y)*d*.5,A.pos.z+Math.cos(y)*d*.5)}))??0}
  const yw=A.yaw+c.aOff+yOff,cx=A.pos.x+Math.sin(yw)*dist,cz=A.pos.z+Math.cos(yw)*dist;
  cam.position.set(cx,A.pos.y+h,cz);cam.lookAt(A.pos.x,A.pos.y+lookY,A.pos.z);
  const dx=A.pos.x-cx,dz=A.pos.z-cz,l=Math.hypot(dx,dz)||1;
  for(const v of B.units){if(v===A||v.gone||c.dupes.includes(v))continue;const px=v.pos.x-cx,pz=v.pos.z-cz,along=(px*dx+pz*dz)/l,side=Math.abs(px*dz-pz*dx)/l;v.root.visible=v.pos.distanceTo(A.pos)<120&&!(along>-1.5&&along<l+.6&&side<1.6)&&Math.hypot(px,pz)>2.2&&!(front&&along<l-3)}}
function fireFrame(dt){
  const c=B.cut,A=tareU(),al=tareSide()==='ally';c.t+=dt;
  try{const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const b=p.buttons||[],now=!!(b[0]?.pressed||b[2]?.pressed||b[9]?.pressed);if(now&&!c.padPrev.s)skipCut();c.padPrev.s=now}}catch(e){}
  const t=c.t,t1=.45,t2=.75,t3=3.7,t4=6.1,t5=c.out,t6=c.len;
  let blk;if(t<t1)blk=t/t1;else if(t<t2)blk=1;else if(t<t5)blk=1-clamp((t-t2)/.35);else if(t<t5+.45)blk=(t-t5)/.45;else blk=1-clamp((t-t5-.45)/.3);
  $('#bCB').style.opacity=blk;
  const cap=(on,txt)=>{const q=$('#bCQ');if(txt!==undefined)q.textContent=C.S.subs==='Off'?'':'"'+txt+'"';q.classList.toggle('on',on)};
  if(c.ph===0&&t>=t1+.15){c.ph=1;$('#s-battle').classList.add('cutting');A.atkT=0;A.kb.set(0,0);
    {/* he turns to whoever he is burning it against: you, or (on his side) the nearest Conqrix officer */
      let P=B.P;if(al){P=B.enemyCmd;let bd=1e9;for(const v of B.units)if(v.faction!=='ally'&&v.kind!=='grunt'&&alive(v)){const d=v.pos.distanceTo(A.pos);if(d<bd){bd=d;P=v}}}
      if(P&&P!==A)A.yaw=Math.atan2(P.pos.x-A.pos.x,P.pos.z-A.pos.z)}cap(false,FIRE_LINES[0])}
  if(c.ph===1&&t>=t2+.7){c.ph=2;cap(true)}
  if(c.ph===2&&t>=t3){c.ph=3;cap(false);igniteCamp(false);C.blip(90,30,1,'sawtooth',.09);C.blip(300,60,.8,'square',.05)}
  if(c.ph===3&&t>=t4){c.ph=4;c.aOff=undefined;if(c.fog){scene.fog.near=c.fog[0];scene.fog.far=c.fog[1];c.fog=null}
    /* four duplicates in a ring round him, each appearing in a flash */
    const fs=tareForces();for(let i=0;i<4;i++){const a=A.yaw+Math.PI*.5+i*Math.PI*2/5+Math.PI*.2,x=A.pos.x+Math.sin(a)*5.5,z=A.pos.z+Math.cos(a)*5.5;
      const u=spawnDupe(fs[i],x,z);u.yaw=A.yaw;u.root.visible=false;u.at=t4+.45+i*.32;c.dupes.push(u)}
    cap(false,FIRE_LINES[1])}
  if(c.ph===4&&t>=t4+1.9){c.ph=5;cap(true)}
  /* behind the black, the five change places and scatter, each with troops of his own */
  if(c.ph<9&&t>=t5+.45){c.ph=9;cap(false);$('#s-battle').classList.remove('cutting');if(c.fog){scene.fog.near=c.fog[0];scene.fog.far=c.fog[1];c.fog=null}
    igniteCamp(false);
    if(!c.dupes.length){const fs=tareForces();for(let i=0;i<4;i++){const a=i*Math.PI/2,u=spawnDupe(fs[i],A.pos.x+Math.sin(a)*5.5,A.pos.z+Math.cos(a)*5.5);c.dupes.push(u)}}
    const all=[A,...c.dupes],spots=scatterSpots(B.fire.c),order=all.map(()=>Math.random());
    /* on his side you stay where you are; only the duplicates go out to their places */
    if(al)c.dupes.forEach((u,i)=>{u.root.visible=true;u.home.set(spots[i+1][0],spots[i+1][1])});
    else{const ps=all.map(u=>u.pos.clone());all.forEach((u,i)=>{const j=all.map((_,k)=>k).sort((a,b)=>order[a]-order[b])[i];u.pos.copy(ps[j]);u.root.visible=true;u.home.set(spots[i][0],spots[i][1])})}
    for(const u of c.dupes)for(let i=0;i<6;i++){const a=Math.random()*Math.PI*2;spawnGrunt(u.force,u,u.pos.x+Math.cos(a)*4,u.pos.z+Math.sin(a)*4)}
    const H=A.rig.head;if(H)H.o.rotation.x=H.r.x;B.snap=true}
  if(t>=t6){B.cut=null;$('#bCut').classList.remove('on');$('#bCB').style.opacity=0;
    say(`${nm(A)} has set his camp on fire!!`);say(al?`Four duplicates of ${nm(A)} have taken the field!!`:`Five ${nm(A)} now lead the Taredesibans. Find the real one!!`);nextCut();C.renderer.render(scene,cam);return}
  const R=A.rig,set=(n,x)=>{const q=R[n];if(q)q.o.rotation.x=q.r.x+x};
  const place=u=>{u.root.position.set(u.pos.x,u.pos.y,u.pos.z);u.root.rotation.set(0,u.yaw,0)};
  if(c.ph>=1&&c.ph<3){
    /* shot A: he raises his gauntlet, then brings it down */
    const k=clamp((t-t2)/(t3-t2)),up=clamp((t-t2-.3)/.6),down=clamp((t-t3+.75)/.25);
    heroShot(A,c,lerp(.35,.15,k),lerp(6.2,5.2,k),lerp(1.2,1.4,k),1.5);
    set('rightArm',lerp(-2.9*up,-1.2,down));set('leftArm',-.55);set('leftLeg',0);set('rightLeg',0);if(R.head)R.head.o.rotation.x=R.head.r.x-.2*up;
    A.root.visible=true;place(A);
    if(down>0&&!c.flash){c.flash=1;const f=$('#bFlash');f.style.transition='none';f.style.opacity=.7;requestAnimationFrame(()=>{f.style.transition='opacity .6s';f.style.opacity=0});spark(A.pos,true)}
  }else if(c.ph>=3&&c.ph<4){
    /* shot B: the camp goes up in flames */
    /* the fog is pushed back for this one wide shot, so the whole camp shows */
    if(!c.fog){c.fog=[scene.fog.near,scene.fog.far];scene.fog.near=140;scene.fog.far=460}
    const F=B.fire.c,k=t-t3,toC=Math.atan2(-F.z,-F.x),r=Math.max(F.hw,F.hd)+lerp(46,32,clamp(k/2.4)),sh=Math.max(0,1-k/1.4)*.7;
    cam.position.set(F.x+Math.cos(toC)*r+(Math.random()-.5)*sh,B.hB(F.x,F.z)+lerp(44,36,clamp(k/2.4))+(Math.random()-.5)*sh,F.z+Math.sin(toC)*r);cam.lookAt(F.x,B.hB(F.x,F.z)+2,F.z);
    for(const v of B.units)if(!v.gone)v.root.visible=Math.hypot(v.pos.x-F.x,v.pos.z-F.z)<220;
  }else if(c.ph>=4&&c.ph<9){
    /* shot C: the duplicates appear round him */
    const k=clamp((t-t4)/(t5-t4));heroShot(A,c,lerp(.2,.05,k),lerp(15,13.5,k),lerp(4.2,3.6,k),1.4,true);
    set('rightArm',-.55);set('leftArm',-.55);if(R.head)R.head.o.rotation.x=R.head.r.x;A.root.visible=true;place(A);
    for(const u of c.dupes){if(!u.root.visible&&t>=u.at){u.root.visible=true;spark(u.pos,true);C.blip(700,1400,.25,'triangle',.05)}place(u);const r=u.rig;for(const n of ['rightArm','leftArm'])if(r[n])r[n].o.rotation.x=r[n].r.x-.55}
  }
  for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const sc=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2);k.s.scale.setScalar(.2+sc);if(k.t<=0)k.s.visible=false}
  /* the flames, flags and the horizon's mountain ring (which follows the camera) keep moving through the cutscene */
  for(const f of B.fx)f(B.t);
  C.renderer.render(scene,cam);
}
/* ---------------- The Defense of Obra-Spira: the castle ----------------
   A chapter with castle:'Leader' gives that leader's HQ high walls, towers and a keep. The other side's troops head
   for it, through its gates, and every attacker inside its walls wears it down (officers more than troopers, their
   leader most of all, who joins the assault after CASTLE_CMD_T seconds). It does not mend. If it falls, its
   defenders lose; hold it until time runs out (timeWin) and they win */
const CASTLE_CMD_T=150,CASTLE_MSG=['The castle is under siege!!','The castle walls are cracking!!','The castle is about to fall!!'];
const castleLv=hp=>hp<25?3:hp<50?2:hp<75?1:0;
function castleGoal(u){const c=B.castle.c,dx=u.pos.x-c.x,dz=u.pos.z-c.z;
  if(Math.abs(dx)<c.hw-3&&Math.abs(dz)<c.hd-3)return [c.x+u.off.x*4,c.z+u.off.y*4];
  /* outside: to the gate on this side, then through it */
  const sx=Math.abs(dx)/c.hw>Math.abs(dz)/c.hd,sg=Math.sign(sx?dx:dz)||1,ox=sx?c.x+sg*(c.hw+9):c.x,oz=sx?c.z:c.z+sg*(c.hd+9);
  if(Math.hypot(u.pos.x-ox,u.pos.z-oz)<7||(sx?Math.abs(dz)<6&&Math.abs(dx)<c.hw+10:Math.abs(dx)<6&&Math.abs(dz)<c.hd+10))return [sx?c.x+sg*(c.hw-14):c.x,sx?c.z:c.z+sg*(c.hd-14)];
  return [ox,oz]}
function castleFrame(dt){const K=B.castle,c=K.c;if(K.hp<=0||B.over)return;let d=0;
  for(const u of B.units){if(!alive(u)||u.faction!==K.atk||u.leaving)continue;if(Math.abs(u.pos.x-c.x)>c.hw-2||Math.abs(u.pos.z-c.z)>c.hd-2)continue;
    d+=u.kind==='grunt'?.04:u.cmd?.6:.25}
  if(!d)return;K.hp=Math.max(0,K.hp-d*dt*(K.atk==='enemy'?B.dm:1)/(K.def==='enemy'?B.st.tough||1:1));
  const lv=castleLv(K.hp);if(lv>K.lv&&K.hp>0){K.lv=lv;say(CASTLE_MSG[lv-1])}
  if(K.hp<=0){C.blip(110,40,1.2,'sawtooth',.1);if(K.def==='ally')end(false,'The castle has fallen…');else if(K.def==='enemy')end(true,'The castle has fallen!!');else say('The castle has fallen!!')}}
/* ---------------- The Disciple of Archamus: Primercer changes sides ----------------
   In a chapter with defect, after DEFECT_T seconds, or as soon as Apolinothanatus is beaten, the officer named goes
   over to the side of defectTo with his whole army, in a cutscene of his own. He keeps leading it, from where he
   stands. If he falls before then, he never changes sides */
const DEFECT_T=200,DEFECT_LINES={'Primercer':['Tyromairon, you are so dull! Archamus, take me as your disciple!','Sorry, brother. Chaos goes wherever it\'s most fun… and today that\'s Archamus!','Surprise! I serve Archamus now. Didn\'t see that coming, did you?']};
function applyDefect(quiet){const u=B.defU,f=u.force,to=B.defA.faction;B.defected=true;f.side=to;
  for(const v of B.units)if(v.force===f){v.faction=to;v.target=null;if(v.kind!=='grunt')v.home.set(v.pos.x,v.pos.z)}
  for(const v of B.units)if(v.target&&v.target.faction===v.faction)v.target=null;
  if(B.lastHit?.faction==='ally')B.lastHit=null;
  if(!quiet){say(`${nm(u)} has gone over to ${nm(B.defA)}!!`);say(to==='ally'?`${nm(u)}'s forces now fight on your side!!`:`${nm(u)}'s forces have turned against you!!`)}}
function frame(dt,t){
  if(!B)return;
  if(B.paused){C.renderer.render(scene,cam);return}
  if(B.cut){B.cut.kind==='bridge'?bridgeFrame(dt):B.cut.kind==='fire'?fireFrame(dt):B.cut.kind==='win'?winFrame(dt):cutFrame(dt);return}
  B.t+=dt;
  if(!B.over){B.time-=dt;if(B.time<=0){B.time=0;B.st.timeWin?end(true,typeof B.st.timeWin==='string'?B.st.timeWin:'The Apotheosis is complete!!'):end(false,'Time is up…')}}
  const m=Math.floor(B.time/60),s=Math.floor(B.time%60);$('#bT').textContent=`${m}:${String(s).padStart(2,'0')}`;
  B.helpT+=dt;if(B.helpT>7)$('#bHelp').style.opacity=0;
  for(const u of B.units)u.moving=0;
  if(alive(B.P)&&!B.over)player(dt);
  itemsFrame(dt);
  for(const u of B.units)if(u!==B.P&&alive(u)&&!B.over&&!u.leaving)ai(u,dt);
  /* reinforcements while the enemy commander stands */
  B.spawnT-=dt;
  if(B.spawnT<=0&&!B.over&&alive(B.enemyCmd)&&B.alone!=='enemy'){const TF=B.st.tough||1;B.spawnT=22/TF;const n=B.units.filter(u=>u.faction==='enemy'&&u.kind==='grunt'&&alive(u)).length;
    /* waves of ten round the commander, while the enemy has lost more than a tenth of the troopers it started with */
    if(n<Math.max(46*TF,(B.eG0||0)*.9)){const ec=B.fireDone&&tareSide()==='enemy'?(l=>l[Math.floor(Math.random()*l.length)])([B.enemyCmd,...B.units.filter(u=>u.dupe&&alive(u))]):B.enemyCmd;for(let i=0;i<10;i++){const a=Math.random()*Math.PI*2;spawnGrunt(ec.force,ec,ec.pos.x+Math.cos(a)*7,ec.pos.z+Math.sin(a)*7)}
      say(`<span class="e">Order of Archamus</span> reinforcements have arrived!!`.replace('Order of Archamus',esc(B.st.enemy.join(' '))))}}
  if(B.fire)burnFrame(dt);
  if(B.castle)castleFrame(dt);
  /* when the battle turns against the enemy, its commander marches on your camp */
  if(B.esc&&!B.over&&alive(B.fleeU)&&!B.fleeU.leaving)fleeFrame();
  if(!B.over&&!B.march&&!B.esc&&alive(B.enemyCmd)&&!B.enemyCmd.leaving&&B.t>40&&!(B.castle&&B.castle.atk==='enemy')){B.marchChk=(B.marchChk||0)-dt;if(B.marchChk<=0){B.marchChk=1;if(losing())startMarch()}}
  if(B.march&&!B.over)marchFrame(dt);
  /* physics: knockback, separation, bounds, blockers */
  const us=B.units;
  for(const u of us){if(u.dead)continue;
    if(u.kb.x||u.kb.y){u.pos.x+=u.kb.x*dt*3;u.pos.z+=u.kb.y*dt*3;u.kb.multiplyScalar(Math.max(0,1-dt*7));if(u.kb.lengthSq()<.01)u.kb.set(0,0)}
    u.hitT=(u.hitT||0)-dt;}
  for(let i=0;i<us.length;i++){const a=us[i];if(a.dead)continue;for(let j=i+1;j<us.length;j++){const b=us[j];if(b.dead)continue;
    const dx=b.pos.x-a.pos.x,dz=b.pos.z-a.pos.z,r=a.rad+b.rad;if(Math.abs(dx)>r||Math.abs(dz)>r)continue;const d=Math.hypot(dx,dz)||.01;if(d<r){const p=(r-d)/2/d;
      const wa=a===B.P?.25:1,wb=b===B.P?.25:1;a.pos.x-=dx*p*wa;a.pos.z-=dz*p*wa;b.pos.x+=dx*p*wb;b.pos.z+=dz*p*wb}}}
  for(const u of us){if(u.dead)continue;u.pos.x=clamp(u.pos.x,-W,W);u.pos.z=clamp(u.pos.z,-D,D);
    for(const k of B.near(u.pos.x,u.pos.z)){const dx=u.pos.x-k.x,dz=u.pos.z-k.z;if(Math.abs(dx)>k.r||Math.abs(dz)>k.r)continue;const d=Math.hypot(dx,dz);if(d<k.r){const nx=d>1e-3?dx/d:1,nz=d>1e-3?dz/d:0;u.pos.x=k.x+nx*k.r;u.pos.z=k.z+nz*k.r;
      /* walk round big obstacles instead of sticking to them */
      if(k.r>3&&u.mv&&u!==B.P){let tx=-nz,tz=nx;if(tx*u.mv[0]+tz*u.mv[1]<0){tx=-tx;tz=-tz}u.pos.x+=tx*u.speed*dt*.9;u.pos.z+=tz*u.speed*dt*.9}}}
    for(const b of B.boxes){const r=u.rad,dx=u.pos.x-b.x,dz=u.pos.z-b.z,px=b.hw+r-Math.abs(dx),pz=b.hd+r-Math.abs(dz);if(px>0&&pz>0){if(px<pz)u.pos.x+=Math.sign(dx||1)*px;else u.pos.z+=Math.sign(dz||1)*pz}}
    {const h=riverHit(u.pos.x,u.pos.z),r=RIVER_HW+u.rad;if(h&&h[2]<r&&!onBridge(u.pos.x,u.pos.z)){const nx=(u.pos.x-h[0])/(h[2]||1),nz=(u.pos.z-h[1])/(h[2]||1);u.pos.x=h[0]+nx*r;u.pos.z=h[1]+nz*r}}
    u.pos.y=B.hB(u.pos.x,u.pos.z);}
  /* units past the fog aren't drawn */
  const cx=cam.position.x,cz=cam.position.z;
  const GR=scene.fog.far-30;for(const u of us){if(u.gone)continue;const dx=u.pos.x-cx,dz=u.pos.z-cz,far=u.kind==='grunt'?dx*dx+dz*dz>GR*GR:Math.abs(dx)>250||Math.abs(dz)>250;u.root.visible=!far;if(far){if(u.dead)u.gone=true}else anim(u,dt)}
  if(B.units.length>B.n0+150){B.units=B.units.filter((u,i)=>i<B.n0||!(u.gone&&(world.remove(u.root),true)))}
  /* sparks */
  for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const s=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2);k.s.scale.setScalar(.2+s);if(k.t<=0)k.s.visible=false}
  /* Chapter 1 on Zark's side: the first bridge you come near, Archamus brings down */
  if(B.st.bridgeCut&&!B.bridgeDone&&!B.over&&alive(B.P)&&alive(B.enemyCmd)&&B.t>2.5&&B.P.faction==='ally'){
    for(let i=0;i<B.bridges.length;i++){const [bx,bz]=B.bridges[i];if(Math.hypot(B.P.pos.x-bx,B.P.pos.z-bz)<44){startBridgeCut(i);break}}}
  /* the Battle of Timpur: once you enter Taredesiba I's camp, or once the battle has gone on long enough, he sets it on fire */
  /* on his side (tareFire:'ally'): once a Conqrix officer breaks into your camp, or as long into the battle, you set it on fire */
  if(B.st.tareFire&&!B.fireDone&&!B.cut&&!B.over&&alive(B.P)&&alive(B.enemyCmd)&&alive(tareU())&&B.t>2.5&&B.P.faction==='ally'){const al=tareSide()==='ally',c=B.camps[al?0:1],inC=u=>Math.abs(u.pos.x-c.x)<c.hw&&Math.abs(u.pos.z-c.z)<c.hd;
    if(B.t>=FIRE_T||(al?B.units.some(u=>u.faction!=='ally'&&u.kind==='officer'&&alive(u)&&inC(u)):inC(B.P)))startFireCut()}
  /* the Disciple of Archamus: Primercer goes over to Archamus */
  if(B.defU&&!B.defected&&!B.cut&&!B.over&&alive(B.P)&&B.t>2.5){const u=B.defU;
    if(!alive(u)||u.leaving)B.defU=null;else if(B.t>=DEFECT_T||(B.defAp&&!alive(B.defAp))){const c=startCut(u,'defect');if(c)c.after=()=>applyDefect()}}
  if(B.cut){C.renderer.render(scene,cam);return}
  /* the first time you come up against a playable enemy officer, cut to them */
  if(!B.over&&alive(B.P)&&B.t>2.5)for(const u of us)if(hostile(u)&&u.kind==='officer'&&u.model&&!u.sub&&!u.met&&alive(u)&&u.pos.distanceTo(B.P.pos)<24){startCut(u);break}
  /* camera */
  const P=B.P,fx=Math.sin(B.cy),fz=Math.cos(B.cy);
  const cp=new THREE.Vector3(P.pos.x-fx*8.6,P.pos.y+3.7,P.pos.z-fz*8.6);
  cam.position.lerp(cp,B.t<.1||B.snap?1:1-Math.exp(-dt*8));B.snap=false;cam.lookAt(P.pos.x+fx*2.5,P.pos.y+1.4,P.pos.z+fz*2.5);
  for(const f of B.fx)f(B.t);
  hud(dt);
  C.renderer.render(scene,cam);
}
function hud(dt){
  const P=B.P,lf=$('#bLife');lf.firstChild.style.width=Math.max(0,P.hp/P.max*100)+'%';lf.classList.toggle('low',P.hp/P.max<.3);
  const v=$('#bVec');v.firstChild.style.width=(B.vecT>0?B.vecT/2.6*100:B.vec)+'%';v.classList.toggle('full',B.vec>=100);
  {let a=0,e=0;for(const f of B.forces)f.side==='ally'?a+=f.mor:e+=f.mor;$('#bMor').style.width=(a+e>0?a/(a+e)*100:50)+'%'}
  if(B.castle){const e=$('#bCst');e.lastChild.firstChild.style.width=B.castle.hp+'%';e.classList.toggle('low',B.castle.hp<25)}
  const pk=stars(P.force);if(B.plK!==pk){B.plK=pk;$('#bPLd').innerHTML=`${esc(B.P.army)}<i>${starTxt(P.force)}</i>`}
  B.lastHitT-=dt;
  let tg=B.lastHit&&B.lastHitT>0&&B.lastHit.pos.distanceTo(P.pos)<30?B.lastHit:null;
  if(!tg){let bd=16;for(const u of B.units)if(hostile(u)&&u.kind==='officer'&&alive(u)){const d=u.pos.distanceTo(P.pos);if(d<bd){bd=d;tg=u}}}
  /* DW style: the army's leader on top, then who you are fighting (the leader again, an officer, or Trooper) */
  const tl=$('#bTL'),tn=$('#bTN'),th=$('#bTH');
  if(tg){
    const tk=tg.name+stars(tg.force);if(B.tg!==tk){B.tg=tk;tl.innerHTML=`${esc(tg.army)}<i>${starTxt(tg.force)}</i>`;tl.style.color=tg.col;tl.classList.toggle('dk',C.isDark(tg.col));tn.textContent=tg.name}
    tl.style.opacity=tn.style.opacity=th.style.opacity=1;th.firstChild.style.width=Math.max(0,tg.hp/tg.max*100)+'%'}
  else{B.tg=null;tl.style.opacity=tn.style.opacity=th.style.opacity=0}
  let dirty=false;for(const m of B.msgs){const was=m.t>3.4;m.t+=dt;if(was!==(m.t>3.4))dirty=true}if(dirty)renderMsgs();
  B.radarT-=dt;if(B.radarT<=0){B.radarT=.1;if(B.map==='wide')drawMap($('#wmap').getContext('2d'),416,312,false);else drawRadar()}
}
function drawRadar(){
  const P=B.P,g=rg,c=64,k=58/100;
  g.clearRect(0,0,128,128);
  g.save();g.beginPath();g.arc(c,c,60,0,7);g.clip();
  g.fillStyle='rgba(60,50,30,.35)';g.fillRect(0,0,128,128);
  g.fillStyle='rgba(255,240,180,.18)';
  for(const b of B.blockers){if(b.r<1.4||Math.abs(b.x-P.pos.x)>110||Math.abs(b.z-P.pos.z)>110)continue;const x=c+(b.x-P.pos.x)*k,y=c+(b.z-P.pos.z)*k;g.beginPath();g.arc(x,y,Math.max(1,b.r*k),0,7);g.fill()}
  for(const b of B.boxes){const x=c+(b.x-P.pos.x)*k,y=c+(b.z-P.pos.z)*k;g.fillRect(x-b.hw*k,y-b.hd*k,Math.max(1.5,b.hw*2*k),Math.max(1.5,b.hd*2*k))}
  g.strokeStyle=B.th.map===TH0.map?'rgba(60,110,255,.7)':'rgba(230,50,50,.7)';g.lineWidth=13*k;g.lineCap='round';g.lineJoin='round';g.beginPath();B.river.forEach(([x,z],i)=>{const a=c+(x-P.pos.x)*k,b=c+(z-P.pos.z)*k;i?g.lineTo(a,b):g.moveTo(a,b)});g.stroke();
  for(const u of B.units){if(u.dead||u===P)continue;const x=c+(u.pos.x-P.pos.x)*k,y=c+(u.pos.z-P.pos.z)*k;if(x<0||x>128||y<0||y>128)continue;
    g.fillStyle=FCOL[u.faction]||'#ff2a2a';
    if(u.kind==='grunt')g.fillRect(x-2,y-2,4,4);else{if(PARTY(u.faction))tMark(g,x,y,4);else g.fillRect(x-4,y-4,8,8);g.strokeStyle=u.cmd?'#ffe040':'#fff';g.lineWidth=1.5;g.beginPath();g.arc(x,y,7,0,7);g.stroke()}}
  for(const it of B.items){const x=c+(it.x-P.pos.x)*k,y=c+(it.z-P.pos.z)*k;if(x<0||x>128||y<0||y>128)continue;g.fillStyle=it.big?'#ffd040':'#60ff90';g.beginPath();g.moveTo(x,y-3.5);g.lineTo(x+2.5,y);g.lineTo(x,y+3.5);g.lineTo(x-2.5,y);g.closePath();g.fill()}
  g.translate(c,c);g.rotate(-P.yaw+Math.PI);g.fillStyle='#40ff40';g.strokeStyle='#000';g.beginPath();g.moveTo(0,-7);g.lineTo(5,5);g.lineTo(-5,5);g.closePath();g.fill();g.stroke();
  g.restore();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.arc(c,c,60,0,7);g.stroke();
}

/* the third party's mark: a T, as on the briefing map */
function tMark(g,x,y,r){g.fillRect(x-r,y-r,2*r,r*.75);g.fillRect(x-r*.38,y-r,r*.76,2*r)}
function drawMap(g,w,h,big){
  const P=B.P,k=w/(2*W),s=w/208;
  g.clearRect(0,0,w,h);g.globalAlpha=big?1:.84;g.drawImage(B.mapBg,0,0,w,h);g.globalAlpha=1;
  const X=u=>(u.pos.x+W)*k,Y=u=>(u.pos.z+D)*k;
  for(const u of B.units){if(u.dead||u===P||u.kind!=='grunt')continue;g.fillStyle=FCOL[u.faction]||'#ff2a2a';g.fillRect(X(u)-s*.9,Y(u)-s*.9,s*1.8,s*1.8)}
  for(const u of B.units){if(u.dead||u===P||u.kind==='grunt')continue;const x=X(u),y=Y(u),r=2.6*s;
    g.fillStyle=FCOL[u.faction]||'#ff2a2a';if(PARTY(u.faction))tMark(g,x,y,r);else g.fillRect(x-r,y-r,2*r,2*r);g.strokeStyle=u.cmd?'#ffe040':'#fff';g.lineWidth=s*.8;g.strokeRect(x-r-s,y-r-s,2*r+2*s,2*r+2*s);
    if(big){g.font=`700 ${5.5*s}px 'Archivo Narrow'`;g.lineWidth=s*1.2;g.strokeStyle='#000';g.strokeText(u.name,x+r+2*s,y+2*s);g.fillStyle=FLIT[u.faction]||'#ffb0b0';g.fillText(u.name,x+r+2*s,y+2*s)}}
  for(const it of B.items){const x=(it.x+W)*k,y=(it.z+D)*k,r=(it.big?2.4:1.8)*s;g.fillStyle=it.big?'#ffd040':'#60ff90';g.strokeStyle='#000';g.lineWidth=s*.5;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.7,y);g.lineTo(x,y+r);g.lineTo(x-r*.7,y);g.closePath();g.fill();g.stroke()}
  g.save();g.translate(X(P),Y(P));g.rotate(-P.yaw+Math.PI);g.fillStyle='#40ff40';g.strokeStyle='#000';g.lineWidth=s*.8;g.beginPath();g.moveTo(0,-4.5*s);g.lineTo(3.2*s,3.2*s);g.lineTo(-3.2*s,3.2*s);g.closePath();g.fill();g.stroke();g.restore();
  g.font=`700 ${7*s}px 'Archivo Narrow'`;g.fillStyle='#f2e080';g.strokeStyle='#000';g.lineWidth=s;g.strokeText('N',w-9*s,10*s);g.fillText('N',w-9*s,10*s);
}

/* keyboard (only while in battle) */
const norm=k=>k.length===1?k.toLowerCase():k;
addEventListener('keydown',e=>{if(C.state()!=='battle')return;const k=norm(e.key);keys[k.toLowerCase()]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Backspace','Tab'].includes(e.key))e.preventDefault();if(!e.repeat)press(k)});
addEventListener('keyup',e=>{keys[norm(e.key).toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
window.addEventListener('pointerdown',e=>{if(C.state()!=='battle'||!B)return;if(B.over&&B.resShown){press('Enter');return}if(!B.paused&&e.target.closest('#gl,#ui')&&!e.target.closest('button'))press('j')});

/* touch controls: a stick and buttons outside the 640x480 frame (in the black bars in landscape, under the picture in
   portrait), shown on touch screens while a battle is being fought. Tapping the picture still attacks */
const TC={x:0,y:0,id:null,guard:false,touch:matchMedia('(pointer:coarse)').matches};
{const st=document.createElement('style');st.textContent=`
#tc{position:fixed;inset:0;pointer-events:none;z-index:6;display:none;--b:clamp(46px,14.5vmin,66px);--s:clamp(92px,29vmin,136px);font:italic 700 12px/1 'Archivo Narrow',sans-serif;color:#eef;-webkit-user-select:none;user-select:none}
#tc.on{display:block}
#tc>*{pointer-events:auto;touch-action:none;position:absolute}
.tcst{left:max(14px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));width:var(--s);height:var(--s);border-radius:50%;
  background:radial-gradient(circle,rgba(40,44,90,.55) 0 55%,rgba(20,22,50,.75) 56%);border:2px solid #555a8a;box-shadow:inset 0 0 12px #000}
.tcst i{position:absolute;left:50%;top:50%;width:44%;height:44%;margin:-22% 0 0 -22%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#c8ccff,#5a60a8 60%,#262a5a);border:2px solid #1a1c3a;box-shadow:0 2px 6px #000}
.tcb{width:var(--b);height:var(--b);border-radius:50%;display:grid;place-items:center;text-align:center;border:2px solid #555a8a;background:radial-gradient(circle at 40% 35%,rgba(70,76,150,.85),rgba(16,18,44,.85));
  box-shadow:0 2px 6px #000;text-shadow:1px 1px 0 #000;padding:0;color:inherit;font:inherit}
.tcb.dn{filter:brightness(1.7);transform:scale(.94)}
.tcb[data-tk=j]{right:max(14px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));width:calc(var(--b)*1.25);height:calc(var(--b)*1.25);border-color:#c8a040;font-size:14px}
.tcb[data-tk=k]{right:calc(max(14px,env(safe-area-inset-right)) + var(--b)*1.25 + 8px);bottom:max(16px,env(safe-area-inset-bottom))}
.tcb[data-tk=l]{right:max(14px,env(safe-area-inset-right));bottom:calc(max(16px,env(safe-area-inset-bottom)) + var(--b)*1.25 + 8px);border-color:#b070ff}
.tcb[data-tk=g]{right:calc(max(14px,env(safe-area-inset-right)) + var(--b)*1.25 + 8px);bottom:calc(max(16px,env(safe-area-inset-bottom)) + var(--b)*1.25 + 8px)}
.tcb.sm{width:calc(var(--b)*.75);height:calc(var(--b)*.75);font-size:11px;top:max(12px,env(safe-area-inset-top));bottom:auto}
.tcb[data-tk=Escape]{right:max(14px,env(safe-area-inset-right))}
.tcb[data-tk=m]{right:calc(max(14px,env(safe-area-inset-right)) + var(--b)*.75 + 8px)}
`;document.head.append(st)}
const tcEl=document.createElement('div');tcEl.id='tc';
tcEl.innerHTML=`<div class="tcst" id="tcSt"><i></i></div><button class="tcb" data-tk="j">ATTACK</button><button class="tcb" data-tk="k">CHARGE</button>
<button class="tcb" data-tk="l">VECTOR</button><button class="tcb" data-tk="g">GUARD</button><button class="tcb sm" data-tk="Escape">❚❚</button><button class="tcb sm" data-tk="m">MAP</button>`;
document.body.append(tcEl);
const tcSt=$('#tcSt'),tcKnob=tcSt.firstChild,buzz=()=>{if(C.S.vib!=='Off')try{navigator.vibrate?.(8)}catch(e){}};
function tcMove(e){const r=tcSt.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
  TC.x=Math.abs(dx)<.15?0:dx;TC.y=Math.abs(dy)<.15?0:-dy;tcKnob.style.transform=`translate(${dx*R*.62}px,${dy*R*.62}px)`}
function tcEnd(e){if(e.pointerId!==TC.id)return;TC.id=null;TC.x=TC.y=0;tcKnob.style.transform=''}
tcSt.addEventListener('pointerdown',e=>{e.preventDefault();TC.id=e.pointerId;tcSt.setPointerCapture(e.pointerId);C.audioOn();tcMove(e)});
tcSt.addEventListener('pointermove',e=>{if(e.pointerId===TC.id)tcMove(e)});
tcSt.addEventListener('pointerup',tcEnd);tcSt.addEventListener('pointercancel',tcEnd);
tcEl.querySelectorAll('.tcb').forEach(b=>{const k=b.dataset.tk;
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('dn');buzz();if(k==='g'){TC.guard=true;C.audioOn()}else press(k)});
  const up=()=>{b.classList.remove('dn');if(k==='g')TC.guard=false};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.addEventListener('contextmenu',e=>e.preventDefault())});
addEventListener('touchstart',()=>{TC.touch=true},{passive:true,capture:true});
/* shown only while the battle can be played: not when paused, in a cutscene, or over */
let tcWas=false;
function tcShow(){const on=TC.touch&&C.state()==='battle'&&!!B&&!B.paused&&!B.cut&&!B.over;if(on===tcWas)return;tcWas=on;tcEl.classList.toggle('on',on);
  if(!on){TC.id=null;TC.x=TC.y=0;TC.guard=false;tcKnob.style.transform='';tcEl.querySelectorAll('.dn').forEach(b=>b.classList.remove('dn'))}
  else $('#bHelp').textContent='Stick moves · ATTACK combo · CHARGE · VECTOR attack · hold GUARD · tap the picture to attack'}
(function tcLoop(){tcShow();requestAnimationFrame(tcLoop)})();

window.OBB={prepare,start,frame,snapshot,abort,mkGrunt:makeGrunt,dbg:()=>B,world:()=>world};
})();
