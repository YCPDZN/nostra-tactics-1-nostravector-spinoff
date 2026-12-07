/* Obsidnia — DW2-style battle (2001 look). Uses window.OBC from index.html. */
(()=>{
const C=window.OBC;if(!C)return;
const {THREE}=C;
const $=s=>document.querySelector(s);
const clamp=C.clamp,lerp=C.lerp;
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};

/* ---------------- HUD (640x480 space) ---------------- */
const css=`
#s-battle .cteal{font:italic 700 26px/1 'Archivo Narrow';letter-spacing:2px;text-transform:uppercase;background:linear-gradient(#f2ffff 0%,#a8f2ff 40%,#1b6678 53%,#5fd6ee 72%,#eaffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 2px 0 #000)}
#s-battle .cgold{font:italic 700 26px/1 'PT Serif',serif;background:linear-gradient(#fffce8,#f6e7a0 42%,#8a6a1c 54%,#e8c860 72%,#fff6d0);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(3px 3px 0 #000)}
.btime{position:absolute;left:16px;top:12px;font-size:24px}
.mor{position:absolute;right:12px;top:14px;width:214px;height:28px;border-radius:14px;background:linear-gradient(#5a5a66,#15151c 55%,#2c2c36);border:2px solid #9a9aa8;box-shadow:inset 0 1px 0 #e0e0ea,0 0 0 1px #000}
.mor b{position:absolute;left:50%;top:-10px;translate:-50% 0;padding:0 10px;border-radius:8px;background:linear-gradient(#f4f4f4,#9a9aa4);border:1px solid #333;font:italic 700 11px/15px 'Archivo Narrow';letter-spacing:3px;color:#222}
.mor .tr{position:absolute;left:9px;right:9px;top:8px;height:9px;border-radius:5px;background:linear-gradient(90deg,#ff3fb0,#ff1e2e);overflow:hidden;box-shadow:inset 0 1px 2px #000}
.mor .tr i{display:block;height:100%;width:50%;background:linear-gradient(90deg,#0e2cff,#3a90ff);transition:width .4s}
.tname{position:absolute;right:16px;top:50px;text-align:right;font-size:30px!important;white-space:nowrap;transition:opacity .25s}
.thp{position:absolute;right:18px;top:84px;width:176px;height:7px;background:#1a0a12;border:1px solid #000;transition:opacity .25s}.thp i{display:block;height:100%;background:linear-gradient(#ff9a9a,#d01818)}
#radar{position:absolute;right:12px;top:96px;width:128px;height:128px}
.comp{position:absolute;right:6px;top:232px;width:30px;height:30px;border-radius:50%;border:3px solid #d8b030;background:radial-gradient(#3a3a46,#111);display:grid;place-items:center;font:700 13px 'Archivo Narrow';color:#f2e080;box-shadow:0 0 0 1px #000}
.msgs{position:absolute;left:0;right:0;top:318px;text-align:center;font:700 24px/1.3 'Archivo Narrow';color:#d8d8d8;text-shadow:2px 2px 0 #000}
.msgs div{transition:opacity .4s}
.msgs .a{color:#78f0ff}.msgs .e{color:#ff6262}
.plate{position:absolute;left:12px;bottom:14px;width:380px;height:86px}
.port{position:absolute;left:0;bottom:0;width:76px;height:76px;border-radius:50%;border:4px solid #c8a040;box-shadow:0 0 0 2px #000,inset 0 0 0 2px #5a4010;background:#223 center/cover}
.pname{position:absolute;left:90px;top:6px;white-space:nowrap}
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
.bhelp{position:absolute;left:0;right:0;top:44px;text-align:center;font:700 14px 'Archivo Narrow';color:#fff;text-shadow:1px 1px 0 #000,0 0 4px #000;transition:opacity 1s}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.inbattle .mute{display:none!important}
.pause{position:absolute;inset:0;background:rgba(0,0,20,.55);display:none}
.pause.on{display:block}
.pause .pl{left:220px;top:190px;width:200px;padding:10px}
.pause h3{position:absolute;left:0;right:0;top:130px;text-align:center;margin:0;font-size:44px}
`;
const stEl=document.createElement('style');stEl.textContent=css;document.head.append(stEl);
const R=document.createElement('div');R.className='scr';R.id='s-battle';
R.innerHTML=`<div class="btime chrome" id="bT">60:00</div>
<div class="mor"><b>MORALE</b><div class="tr"><i id="bMor"></i></div></div>
<div class="tname cteal" id="bTN"></div><div class="thp" id="bTH"><i></i></div>
<canvas id="radar" width="128" height="128"></canvas><div class="comp">N</div>
<div class="msgs" id="bMsgs"></div>
<div class="bhelp" id="bHelp">WASD / arrows move · J attack (combo) · K charge · L or Space Vector attack · Esc pause</div>
<div class="plate"><div class="port" id="bPort"></div><div class="pname cteal" id="bPN"></div><div class="life" id="bLife"><i></i></div><div class="vec" id="bVec"><i></i></div></div>
<div class="ko"><b class="n" id="bKO">0</b><span>K.O.<em>COUNT</em></span></div>
<div class="flash" id="bFlash"></div>
<div class="big cgold" id="bBig"></div>
<div class="panel res" id="bRes"></div>
<div class="pause" id="bPause"><h3 class="chrome">PAUSE</h3><div class="panel list pl" id="bPL"></div></div>`;
$('#ui').append(R);

/* ---------------- world ---------------- */
const scene=new THREE.Scene();
{const [c,g]=C.cvs(16,256),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#4a6cc0');gr.addColorStop(.5,'#9cb4e0');gr.addColorStop(1,'#d8e0ec');g.fillStyle=gr;g.fillRect(0,0,16,256);scene.background=C.tex(c)}
scene.fog=new THREE.Fog(0xc8d2e4,30,170);
scene.add(new THREE.HemisphereLight(0xe4ecff,0x6a5434,1.5));
const sun=new THREE.DirectionalLight(0xfff0d8,2.1);sun.position.set(-60,120,40);scene.add(sun);
const cam=new THREE.PerspectiveCamera(52,4/3,.1,400);
const world=new THREE.Group();scene.add(world);
const sandTex=(()=>{const [c,g]=C.cvs(128,128),im=g.createImageData(128,128);for(let i=0;i<128*128;i++){const n=Math.random()*26-13,j=i*4;im.data[j]=176+n;im.data[j+1]=146+n;im.data[j+2]=96+n*.8;im.data[j+3]=255}g.putImageData(im,0,0);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(90,70,40,${Math.random()*.08})`;g.beginPath();g.arc(Math.random()*128,Math.random()*128,4+Math.random()*14,0,7);g.fill()}
  const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(36,28);return t})();
const W=140,D=105,SC=7;

/* shared grunt parts */
const GEO={body:new THREE.BoxGeometry(.62,.72,.38),head:new THREE.BoxGeometry(.3,.32,.3),hat:new THREE.ConeGeometry(.27,.24,4),leg:new THREE.BoxGeometry(.2,.8,.22),arm:new THREE.BoxGeometry(.16,.66,.18),shaft:new THREE.CylinderGeometry(.03,.03,2.5,4),tip:new THREE.ConeGeometry(.07,.3,4),cape:new THREE.PlaneGeometry(.7,1.1)};
GEO.leg.translate(0,-.4,0);GEO.arm.translate(0,-.33,0);GEO.cape.translate(0,-.55,0);
const L=c=>new THREE.MeshLambertMaterial({color:c});
const MAT={allyT:L(0x2a44c8),allyH:L(0x182060),enemyT:L(0xb82222),enemyH:L(0x501010),skin:L(0xc89070),pants:L(0xb89a58),dark:L(0x3a3026),metal:L(0xd0d0d8),gold:L(0xd8b040)};
MAT.capeA=new THREE.MeshLambertMaterial({color:0x1a2a90,side:THREE.DoubleSide});MAT.capeE=new THREE.MeshLambertMaterial({color:0x801818,side:THREE.DoubleSide});
const mesh=(g,m)=>new THREE.Mesh(g,m);
function makeGrunt(f,officer){
  const g=new THREE.Group(),T=MAT[f+'T'],H=MAT[f+'H'];
  const body=mesh(GEO.body,T);body.position.y=1.16;
  const head=mesh(GEO.head,MAT.skin);head.position.y=1.7;
  const hat=mesh(GEO.hat,officer?MAT.gold:H);hat.position.y=1.96;hat.rotation.y=Math.PI/4;
  const lp=new THREE.Group();lp.position.set(-.16,.8,0);lp.add(mesh(GEO.leg,MAT.pants));
  const rp=new THREE.Group();rp.position.set(.16,.8,0);rp.add(mesh(GEO.leg,MAT.pants));
  const la=new THREE.Group();la.position.set(-.41,1.48,0);la.add(mesh(GEO.arm,T));
  const ra=new THREE.Group();ra.position.set(.41,1.48,0);ra.add(mesh(GEO.arm,T));
  const sp=new THREE.Group();sp.position.set(0,-.62,.05);const sh=mesh(GEO.shaft,MAT.dark);sh.rotation.x=Math.PI/2;const tp=mesh(GEO.tip,MAT.metal);tp.rotation.x=Math.PI/2;tp.position.z=1.35;sp.add(sh,tp);ra.add(sp);
  g.add(body,head,hat,lp,rp,la,ra);
  if(officer){const cp=mesh(GEO.cape,f==='ally'?MAT.capeA:MAT.capeE);cp.position.set(0,1.5,-.22);cp.rotation.x=.12;g.add(cp);g.scale.setScalar(1.25)}
  const z=()=>new THREE.Euler();
  return {root:g,rig:{leftLeg:{o:lp,r:z()},rightLeg:{o:rp,r:z()},leftArm:{o:la,r:z()},rightArm:{o:ra,r:z()}}};
}
const FIND={leftLeg:['leftLeg','UpperLeg_L'],rightLeg:['rightLeg','UpperLeg_R'],leftArm:['leftArm','UpperArm_L'],rightArm:['rightArm','UpperArm_R'],head:['head','Head'],tail:['tail'],leftWing:['leftWing'],rightWing:['rightWing']};
function modelUnit(id){
  const m=C.MODELS[id];if(!m)return null;
  const c=C.skelClone(m.root),w=new THREE.Group();w.add(c);
  w.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c);w.scale.setScalar(2.35/Math.max(.1,b.max.y-b.min.y,(b.max.x-b.min.x)*.62));
  const rig={};for(const k in FIND)for(const n of FIND[k]){const o=c.getObjectByName(n);if(o){rig[k]={o,r:o.rotation.clone()};break}}
  return {root:w,rig};
}

/* sparks */
const sparkMat=(()=>{const [c,g]=C.cvs(32,32),rg=g.createRadialGradient(16,16,0,16,16,16);rg.addColorStop(0,'#fff');rg.addColorStop(.35,'rgba(255,230,120,.9)');rg.addColorStop(1,'rgba(255,120,0,0)');g.fillStyle=rg;g.fillRect(0,0,32,32);return new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false})})();
const sparks=Array.from({length:28},()=>{const s=new THREE.Sprite(sparkMat);s.visible=false;scene.add(s);return {s,t:0}});
let sparkI=0;
function spark(p,big){const k=sparks[sparkI++%sparks.length];k.s.position.set(p.x,p.y+1.2,p.z);k.t=big?.32:.2;k.big=big;k.s.visible=true}
const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.12,4,24),new THREE.MeshBasicMaterial({color:0xffd060,transparent:true,fog:false}));ring.rotation.x=Math.PI/2;ring.visible=false;scene.add(ring);

/* ---------------- battle state ---------------- */
let B=null;const keys={};
const DM={Easy:.5,Normal:1,Hard:1.5,Expert:2.2};
const msgsEl=$('#bMsgs'),radar=$('#radar'),rg=radar.getContext('2d');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=u=>`<span class="${u.faction==='ally'?'a':'e'}">${esc(u.name)}</span>`;
function say(html){B.msgs.push({html,t:0});if(B.msgs.length>3)B.msgs.shift();renderMsgs()}
function renderMsgs(){msgsEl.innerHTML=B.msgs.slice(-2).map(m=>`<div style="opacity:${m.t>3.4?0:1}">${m.html}</div>`).join('')}

function needed(){
  const st=C.curStage(),names=[st.allyCmd,...st.allyOff,st.enemyCmd,...st.enemyOff,C.me().n];
  return [...new Set(names.map(n=>C.ROSTER.find(r=>r.n===n)).filter(Boolean))];
}
function prepare(done){
  const list=needed();let left=list.length;if(!left)return done();
  list.forEach(r=>C.getModel(r,()=>{if(--left===0)done()}));
}
function portrait(){
  try{
    const hero=C.hero,px=hero.position.x,ry=hero.rotation.y;hero.position.x=0;hero.rotation.y=0;hero.updateMatrixWorld(true);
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
}

function start(){
  const st=C.curStage(),M=C.M(),me=C.me(),N=C.mkNoise(st.seed+5),rnd=C.mulberry(st.seed*13+3);
  portrait();
  world.clear();
  const hB=(x,z)=>(N(x/60+3,z/60+3)-.5)*3.2;
  /* ground */
  const geo=new THREE.PlaneGeometry(2*W+120,2*D+120,64,48),pa=geo.attributes.position;
  for(let i=0;i<pa.count;i++)pa.setZ(i,hB(pa.getX(i),-pa.getY(i)));geo.computeVertexNormals();
  const ground=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:sandTex}));ground.rotation.x=-Math.PI/2;world.add(ground);
  /* landmarks: towers and walls (DW2 forts on the horizon) */
  const stone=new THREE.MeshLambertMaterial({color:0x8a8478}),dark=new THREE.MeshLambertMaterial({color:0x4a4640}),glow=new THREE.MeshBasicMaterial({color:0xa060ff});
  const blockers=[];
  const tower=(x,z,r,h,band)=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r,h,10),band?dark:stone);t.position.set(x,hB(x,z)+h/2-.5,z);world.add(t);if(band){const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.87,r*.87,.6,10),glow);b.position.set(x,hB(x,z)+h*.72,z);world.add(b)}blockers.push({x,z,r:r+.6})};
  const E=M.enemies[0].pos,A=M.allies[0].pos,toE=new THREE.Vector2(E.x-A.x,E.z-A.z).normalize();
  tower(E.x*SC+toE.x*9,E.z*SC+toE.y*9,4.2,22,true);
  for(let i=0;i<14;i++){const side=i%4,x=side<2?(side?1:-1)*(W+14):(rnd()-.5)*2*W,z=side>=2?(side===2?1:-1)*(D+14):(rnd()-.5)*2*D;tower(x,z,2+rnd()*3,8+rnd()*14,false)}
  for(let i=0;i<7;i++){const x=(rnd()-.5)*W*1.7,z=(rnd()-.5)*D*1.7;if(Math.hypot(x-A.x*SC,z-A.z*SC)>18&&Math.hypot(x-E.x*SC,z-E.z*SC)>18)tower(x,z,.8,6+rnd()*5,true)}
  const wall=(x,z,w,rot)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,7,3),stone);m.position.set(x,hB(x,z)+3,z);m.rotation.y=rot;world.add(m)};
  for(let i=-3;i<=3;i++){wall(i*42,-(D+30),40,0);wall(i*42,D+30,40,0)}for(let i=-2;i<=2;i++){wall(-(W+30),i*44,42,Math.PI/2);wall(W+30,i*44,42,Math.PI/2)}
  /* units */
  B={st,hB,blockers,units:[],msgs:[],ko:0,time:st.time*60,morale:clamp((st.morale[0]-st.morale[1])/10,-1,1)*.5,vec:30,vecT:0,vecTick:0,over:false,paused:false,pSel:0,dm:DM[C.S.diff]||1,t:0,spawnT:25,resShown:false,offKills:0,radarT:0,helpT:0};
  const add=o=>{
    const vis=(o.model&&modelUnit(o.model))||makeGrunt(o.faction,o.kind!=='grunt');
    vis.root.rotation.order='YXZ';world.add(vis.root);
    const u=Object.assign({pos:new THREE.Vector3(o.x,hB(o.x,o.z),o.z),yaw:o.faction==='ally'?Math.atan2(toE.x,toE.y):Math.atan2(-toE.x,-toE.y),kb:new THREE.Vector2(),cd:Math.random()*1.5,atkT:0,atkD:.42,ph:Math.random()*6,think:Math.random()*.4,dead:false,deadT:0,moving:0,home:new THREE.Vector2(o.x,o.z),off:new THREE.Vector2((rnd()-.5)*9,(rnd()-.5)*9),met:new Set()},o,{root:vis.root,rig:vis.rig,max:o.hp});
    B.units.push(u);return u;
  };
  const rosterId=n=>{const r=C.ROSTER.find(x=>x.n===n);return r&&r.id};
  const stat=k=>(me.st.find(s=>s[0]===k)||[0,70])[1];
  const squad=(lead,n)=>{for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=2.5+rnd()*6;add({faction:lead.faction,kind:'grunt',name:lead.faction==='ally'?'Legion soldier':'Order soldier',x:lead.pos.x+Math.cos(a)*r,z:lead.pos.z+Math.sin(a)*r,hp:26,dmg:2.4,speed:4.4,reach:1.9,rad:.45,leader:lead})}};
  M.allies.forEach(mu=>{
    const x=mu.pos.x*SC,z=mu.pos.z*SC;
    if(mu.you){B.P=add({faction:'ally',kind:'player',name:me.n,x,z,hp:150+stat('Life')*2.2,dmg:10+stat('Attack')/9,speed:9+stat('Speed')/40,reach:3.3,rad:.6,model:me.id,leaderFlag:mu.rank==='Leader'})}
    else{const u=add({faction:'ally',kind:'officer',name:mu.name,x,z,hp:mu.rank==='Leader'?700:360,dmg:mu.rank==='Leader'?9:7,speed:5.4,reach:2.4,rad:.6,model:rosterId(mu.name),cmd:mu.rank==='Leader'});squad(u,mu.rank==='Leader'?7:5)}
  });
  if(B.P.leaderFlag)B.P.cmd=true;
  if(!B.P.cmd)squad(B.P,4);
  M.enemies.forEach(mu=>{
    const x=mu.pos.x*SC,z=mu.pos.z*SC,lead=mu.rank==='Leader';
    const u=add({faction:'enemy',kind:'officer',name:mu.name,x,z,hp:lead?380+mu.morale*70:260+mu.morale*30,dmg:lead?10:7,speed:5.4,reach:2.4,rad:.6,model:rosterId(mu.name),cmd:lead});
    squad(u,lead?9:8);
  });
  B.allyCmd=B.units.find(u=>u.faction==='ally'&&u.cmd);B.enemyCmd=B.units.find(u=>u.faction==='enemy'&&u.cmd);
  B.cy=B.P.yaw;
  $('#bPN').textContent=me.n;$('#bKO').textContent='0';$('#bBig').className='big cgold';$('#bRes').className='panel res';$('#bPause').className='pause';$('#bHelp').style.opacity=1;
  for(const k in keys)keys[k]=false;
  C.show('battle');document.body.classList.add('inbattle');
  say(`${nm(B.allyCmd||B.P)} has begun battle with ${nm(B.enemyCmd)}!!`);
  C.sfx.ok();
}

/* ---------------- combat ---------------- */
const alive=u=>u&&!u.dead;
function damage(u,dmg,src,kbF){
  if(!alive(u)||B.over)return;
  if(u===B.P&&(B.vecT>0||u.iframe>0))return;
  u.hp-=dmg*(src.faction==='enemy'?B.dm:1)*(u.faction==='enemy'&&src!==B.P&&u.kind==='officer'?.35:1);
  const dx=u.pos.x-src.pos.x,dz=u.pos.z-src.pos.z,l=Math.hypot(dx,dz)||1,f=kbF??(src===B.P?6:2.5);
  u.kb.x+=dx/l*f*(u.kind==='grunt'?1:.35);u.kb.y+=dz/l*f*(u.kind==='grunt'?1:.35);
  u.hitT=.12;spark(u.pos,src===B.P);
  if(u===B.P){u.iframe=.3;B.vec=Math.min(100,B.vec+4);C.blip(160,90,.1,'sawtooth',.08)}
  if(src===B.P){B.vec=Math.min(100,B.vec+1.6);C.blip(900+Math.random()*200,300,.05,'square',.05)}
  if(u.hp<=0)kill(u,src);
}
function kill(u,src){
  u.dead=true;u.deadT=0;u.hp=0;
  if(src===B.P){B.ko++;$('#bKO').textContent=B.ko}
  const sign=u.faction==='enemy'?1:-1;
  B.morale=clamp(B.morale+sign*(u.kind==='grunt'?.008:.14),-1,1);
  if(u.kind!=='grunt'){
    say(`${nm(src)} has defeated ${nm(u)}!!`);
    if(src===B.P)B.offKills++;
    if(u.faction==='enemy'&&!u.cmd)B.units.forEach(g=>{if(g.leader===u&&alive(g))g.hp=Math.min(g.hp,12)});
  }
  if(u===B.enemyCmd)end(true);
  else if(u===B.P)end(false,`${B.P.name} has fallen…`);
  else if(u===B.allyCmd)end(false,`${u.name} has fallen…`);
}
function hitArc(range,arc,dmg,kb){
  const P=B.P;let n=0;
  for(const u of B.units){if(u.faction!=='enemy'||!alive(u))continue;const dx=u.pos.x-P.pos.x,dz=u.pos.z-P.pos.z,d=Math.hypot(dx,dz);
    if(d<range+u.rad&&(arc>=Math.PI||Math.abs(angD(Math.atan2(dx,dz),P.yaw))<arc)){damage(u,dmg,P,kb);n++}}
  if(n)B.lastHit=B.units.find(u=>u.faction==='enemy'&&u.kind==='officer'&&alive(u)&&u.pos.distanceTo(P.pos)<range+2)||B.lastHit;
}
function faceNearest(r){const P=B.P;let best=null,bd=r;for(const u of B.units){if(u.faction!=='enemy'||!alive(u))continue;const d=Math.hypot(u.pos.x-P.pos.x,u.pos.z-P.pos.z);if(d<bd){bd=d;best=u}}if(best)P.yaw=Math.atan2(best.pos.x-P.pos.x,best.pos.z-P.pos.z)}
function press(k){
  if(!B)return;
  C.audioOn();
  if(B.over){if(B.resShown&&(k==='Enter'||k==='Escape'||k==='j'||k===' ')){C.sfx.back();finish()}return}
  if(B.paused){
    if(k==='ArrowUp'||k==='ArrowDown'||k==='w'||k==='s'){B.pSel=1-B.pSel;C.sfx.move();renderPause()}
    else if(k==='Enter'||k==='j'||k===' '){C.sfx.ok();B.pSel?finish():togglePause()}
    else if(k==='Escape')togglePause();
    return;
  }
  const P=B.P;
  if(k==='Escape'){togglePause();return}
  if(k==='j'||k==='Enter'){
    if(B.vecT>0)return;
    if(P.atkT<=0||(P.akind==='n'&&P.atkT<.15&&P.combo<4)){P.combo=P.atkT>0||P.comboT>0?P.combo+1:1;if(P.combo>4)P.combo=1;P.akind='n';P.atkD=P.atkT=P.combo===4?.42:.32;faceNearest(4.8);P.hitDone=false;P.comboT=.45;C.blip(300,520,.05,'triangle',.05)}
  }else if(k==='k'){
    if(P.atkT<=0&&B.vecT<=0){P.akind='c';P.atkD=P.atkT=.55;P.hitDone=false;C.blip(200,600,.12,'sawtooth',.06)}
  }else if(k==='l'||k===' '){
    if(B.vec>=100&&B.vecT<=0){B.vecT=2.6;B.vec=0;B.vecTick=0;P.atkT=0;C.sfx.ok();C.blip(110,880,.6,'sawtooth',.09);const f=$('#bFlash');f.style.transition='none';f.style.opacity=.85;requestAnimationFrame(()=>{f.style.transition='opacity .5s';f.style.opacity=0})}
  }
}
function togglePause(){B.paused=!B.paused;B.pSel=0;$('#bPause').className='pause'+(B.paused?' on':'');renderPause();C.sfx.move()}
function renderPause(){$('#bPL').innerHTML=['Resume','Retreat'].map((t,i)=>`<button class="li${i===B.pSel?' sel':''}" data-bp="${i}"><span>${t}</span></button>`).join('')}
$('#bPL').addEventListener('click',e=>{const b=e.target.closest('[data-bp]');if(!b)return;B.pSel=+b.dataset.bp;press('Enter')});
function end(win,why){
  if(B.over)return;B.over=true;B.vecT=0;ring.visible=false;
  const big=$('#bBig');big.textContent=win?'VICTORY':'DEFEAT';big.className='big cgold on';
  if(win)[523,659,784,1046].forEach((f,i)=>C.blip(f,f,.25,'square',.07,i*.16));else[392,330,262,196].forEach((f,i)=>C.blip(f,f*.98,.3,'triangle',.08,i*.2));
  if(why)say(why);
  setTimeout(()=>{if(!B||!B.over)return;const used=B.st.time*60-Math.max(0,B.time),m=Math.floor(used/60),s=Math.floor(used%60);
    $('#bRes').innerHTML=`<div><span class="gold">K.O. count</span><b>${B.ko}</b></div><div><span class="gold">Officers defeated</span><b>${B.offKills}</b></div><div><span class="gold">Time</span><b>${m}:${String(s).padStart(2,'0')}</b></div><p class="gold">PRESS START</p>`;
    $('#bRes').className='panel res on';B.resShown=true},2600);
}
function finish(){document.body.classList.remove('inbattle');B.over=true;B.paused=false;$('#bPause').className='pause';world.clear();ring.visible=false;sparks.forEach(k=>k.s.visible=false);C.toMenu()}

/* ---------------- update ---------------- */
function nearestHostile(u,r){let best=null,bd=r*r;for(const v of B.units){if(v.faction===u.faction||!alive(v))continue;const dx=v.pos.x-u.pos.x,dz=v.pos.z-u.pos.z,d=dx*dx+dz*dz;if(d<bd){bd=d;best=v}}return best}
function moveTo(u,x,z,spd,dt,stop=0){const dx=x-u.pos.x,dz=z-u.pos.z,d=Math.hypot(dx,dz);if(d<=stop)return d;const s=Math.min(spd*dt,d-stop);u.pos.x+=dx/d*s;u.pos.z+=dz/d*s;u.yaw+=angD(Math.atan2(dx,dz),u.yaw)*Math.min(1,dt*8);u.moving=spd;return d}
function ai(u,dt){
  u.think-=dt;u.cd-=dt;
  if(u.think<=0){u.think=.35+Math.random()*.3;u.target=nearestHostile(u,u.kind==='grunt'?15:24)}
  const T=alive(u.target)?u.target:null;
  if(T){
    const d=Math.hypot(T.pos.x-u.pos.x,T.pos.z-u.pos.z);
    if(u.atkT<=0)moveTo(u,T.pos.x,T.pos.z,u.speed*(u.kind==='grunt'&&T===B.P?.85:1),dt,u.reach*.85);
    else u.yaw+=angD(Math.atan2(T.pos.x-u.pos.x,T.pos.z-u.pos.z),u.yaw)*Math.min(1,dt*6);
    if(d<=u.reach&&u.cd<=0&&u.atkT<=0){u.atkD=u.atkT=.42;u.hitDone=false;u.cd=(u.kind==='grunt'?1.7:1.05)+Math.random()*(u.kind==='grunt'?1.4:.6)}
    if(u.kind==='officer'&&T.kind!=='grunt'&&d<12&&!u.met.has(T)&&!T.met.has(u)){u.met.add(T);T.met.add(u);const a=u.faction==='ally'?u:T,e=u.faction==='ally'?T:u;say(`${nm(a)} has begun battle with ${nm(e)}!!`)}
  }else if(u.kind==='grunt'){
    const l=alive(u.leader)?u.leader:null;
    if(l)moveTo(u,l.pos.x+u.off.x,l.pos.z+u.off.y,u.speed*.8,dt,1.2);
  }else if(u.faction==='ally'&&!u.cmd&&B.t>6){
    let goal=null,bd=1e9;for(const v of B.units)if(v.faction==='enemy'&&v.kind==='officer'&&alive(v)){const d=v.pos.distanceTo(u.pos);if(d<bd){bd=d;goal=v}}
    if(goal)moveTo(u,goal.pos.x,goal.pos.z,u.speed*.55,dt,8);
  }else moveTo(u,u.home.x,u.home.y,u.speed*.5,dt,2);
  if(u.atkT>0){u.atkT-=dt;if(!u.hitDone&&u.atkT<u.atkD*.5){u.hitDone=true;if(T&&Math.hypot(T.pos.x-u.pos.x,T.pos.z-u.pos.z)<u.reach+.7)damage(T,u.dmg,u)}}
}
let padPrev={};
function player(dt){
  const P=B.P;let ix=0,iz=0;
  if(keys.d||keys.arrowright)ix+=1;if(keys.a||keys.arrowleft)ix-=1;if(keys.w||keys.arrowup)iz+=1;if(keys.s||keys.arrowdown)iz-=1;
  let p=null;try{p=[...(navigator.getGamepads?.()||[])].find(Boolean)}catch(e){}
  if(p){const ax=p.axes||[],b=p.buttons||[];if(Math.abs(ax[0])>.2)ix+=ax[0];if(Math.abs(ax[1])>.2)iz-=ax[1];if(b[14]?.pressed)ix-=1;if(b[15]?.pressed)ix+=1;if(b[12]?.pressed)iz+=1;if(b[13]?.pressed)iz-=1;
    const now={j:b[2]?.pressed||b[0]?.pressed,k:b[3]?.pressed,l:b[1]?.pressed,Escape:b[9]?.pressed};
    for(const k in now)if(now[k]&&!padPrev[k])press(B.over&&k==='j'?'Enter':k);padPrev=now;}
  const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}
  P.iframe=(P.iframe||0)-dt;P.comboT=(P.comboT||0)-dt;if(P.comboT<=0&&P.atkT<=0)P.combo=0;
  const fx=Math.sin(B.cy),fz=Math.cos(B.cy),rx=-Math.cos(B.cy),rz=Math.sin(B.cy);
  if(B.vecT>0){
    B.vecT-=dt;B.vecTick-=dt;P.yaw+=dt*16;
    if(il>.1){P.pos.x+=(fx*iz+rx*ix)*P.speed*.6*dt;P.pos.z+=(fz*iz+rz*ix)*P.speed*.6*dt;P.moving=P.speed*.6}
    if(B.vecTick<=0){B.vecTick=.17;hitArc(5.6,Math.PI,P.dmg*.9,5)}
    ring.visible=true;ring.position.set(P.pos.x,P.pos.y+.6,P.pos.z);const s=5.6*(1-((B.vecT*6)%1)*.3);ring.scale.setScalar(s);ring.material.opacity=.5+.4*Math.sin(B.vecT*30);
    if(B.vecT<=0){ring.visible=false;hitArc(7,Math.PI,P.dmg*2.4,14);spark(P.pos,true)}
  }else if(il>.1){
    const mx=fx*iz+rx*ix,mz=fz*iz+rz*ix,sp=P.speed*(P.atkT>0?.18:1);
    P.pos.x+=mx*sp*dt;P.pos.z+=mz*sp*dt;P.moving=sp;
    if(P.atkT<=0||P.atkT>P.atkD*.7)P.yaw+=angD(Math.atan2(mx,mz),P.yaw)*Math.min(1,dt*14);
    if(iz>-.3)B.cy+=angD(P.yaw,B.cy)*Math.min(1,dt*1.6);
  }
  if(P.atkT>0){
    P.atkT-=dt;
    if(P.akind==='n'&&P.atkT>P.atkD*.5){P.pos.x+=Math.sin(P.yaw)*3*dt;P.pos.z+=Math.cos(P.yaw)*3*dt}
    if(!P.hitDone&&P.atkT<P.atkD*.5){P.hitDone=true;
      if(P.akind==='n')hitArc(P.reach,1.15,P.dmg*(P.combo===4?1.9:1),P.combo===4?11:5);
      else hitArc(4.4,Math.PI,P.dmg*1.5,13);}
  }
}
function anim(u,dt){
  const R=u.rig,root=u.root;
  if(u.dead){u.deadT+=dt;root.rotation.x=-Math.min(1,u.deadT*3)*Math.PI/2;if(u.deadT>1.4)root.position.y=u.pos.y-(u.deadT-1.4)*1.5;if(u.deadT>2.6)root.visible=false;return}
  u.ph+=dt*(3+u.moving*1.05);
  const sw=Math.min(1,u.moving/4)*.7*Math.sin(u.ph);
  const set=(k,x)=>{const r=R[k];if(r)r.o.rotation.x=r.r.x+x};
  set('leftLeg',sw);set('rightLeg',-sw);set('leftArm',-sw*.6);
  const vec=u===B.P&&B.vecT>0;
  if(vec){set('leftArm',-2.7);set('rightArm',-2.7)}
  else if(u.atkT>0){const p=1-u.atkT/u.atkD;set('rightArm',u.akind==='c'?-1.6:lerp(-2.7,-.3,clamp(p*1.6)));if(u.akind==='c')set('leftArm',-1.6)}
  else set('rightArm',sw*.6);
  if(R.tail)R.tail.o.rotation.y=R.tail.r.y+Math.sin(u.ph*.5)*.25;
  if(R.leftWing){R.leftWing.o.rotation.y=R.leftWing.r.y+Math.sin(u.ph*.4)*.2;R.rightWing.o.rotation.y=R.rightWing.r.y-Math.sin(u.ph*.4)*.2}
  root.position.set(u.pos.x,u.pos.y+(u.hitT>0?.08:0),u.pos.z);root.rotation.y=u.yaw;root.rotation.x=u.hitT>0?-.18:0;
}
function frame(dt,t){
  if(!B)return;
  if(B.paused){C.renderer.render(scene,cam);return}
  B.t+=dt;
  if(!B.over){B.time-=dt;if(B.time<=0){B.time=0;end(false,'Time is up…')}}
  const m=Math.floor(B.time/60),s=Math.floor(B.time%60);$('#bT').textContent=`${m}:${String(s).padStart(2,'0')}`;
  B.helpT+=dt;if(B.helpT>7)$('#bHelp').style.opacity=0;
  for(const u of B.units)u.moving=0;
  if(alive(B.P)&&!B.over)player(dt);
  for(const u of B.units)if(u!==B.P&&alive(u)&&!B.over)ai(u,dt);
  /* reinforcements while the enemy commander stands */
  B.spawnT-=dt;
  if(B.spawnT<=0&&!B.over&&alive(B.enemyCmd)){B.spawnT=28;const n=B.units.filter(u=>u.faction==='enemy'&&u.kind==='grunt'&&alive(u)).length;
    if(n<46){const ec=B.enemyCmd;for(let i=0;i<6;i++){const a=Math.random()*Math.PI*2;const vis=makeGrunt('enemy',false);vis.root.rotation.order='YXZ';world.add(vis.root);
      B.units.push({faction:'enemy',kind:'grunt',name:'Order soldier',pos:new THREE.Vector3(ec.pos.x+Math.cos(a)*6,0,ec.pos.z+Math.sin(a)*6),yaw:0,kb:new THREE.Vector2(),cd:1,atkT:0,atkD:.42,ph:0,think:0,dead:false,deadT:0,moving:0,home:new THREE.Vector2(ec.pos.x,ec.pos.z),off:new THREE.Vector2((Math.random()-.5)*9,(Math.random()-.5)*9),met:new Set(),hp:26,max:26,dmg:2.4,speed:4.4,reach:1.9,rad:.45,leader:ec,root:vis.root,rig:vis.rig})}
      say(`<span class="e">Order of Archamus</span> reinforcements have arrived!!`.replace('Order of Archamus',esc(B.st.enemy.join(' '))))}}
  /* physics: knockback, separation, bounds, blockers */
  const us=B.units;
  for(const u of us){if(u.dead)continue;
    if(u.kb.x||u.kb.y){u.pos.x+=u.kb.x*dt*3;u.pos.z+=u.kb.y*dt*3;u.kb.multiplyScalar(Math.max(0,1-dt*7));if(u.kb.lengthSq()<.01)u.kb.set(0,0)}
    u.hitT=(u.hitT||0)-dt;}
  for(let i=0;i<us.length;i++){const a=us[i];if(a.dead)continue;for(let j=i+1;j<us.length;j++){const b=us[j];if(b.dead)continue;
    const dx=b.pos.x-a.pos.x,dz=b.pos.z-a.pos.z,r=a.rad+b.rad;if(Math.abs(dx)>r||Math.abs(dz)>r)continue;const d=Math.hypot(dx,dz)||.01;if(d<r){const p=(r-d)/2/d;
      const wa=a===B.P?.25:1,wb=b===B.P?.25:1;a.pos.x-=dx*p*wa;a.pos.z-=dz*p*wa;b.pos.x+=dx*p*wb;b.pos.z+=dz*p*wb}}}
  for(const u of us){if(u.dead)continue;u.pos.x=clamp(u.pos.x,-W,W);u.pos.z=clamp(u.pos.z,-D,D);
    for(const k of B.blockers){const dx=u.pos.x-k.x,dz=u.pos.z-k.z,d=Math.hypot(dx,dz);if(d<k.r){u.pos.x=k.x+dx/(d||1)*k.r;u.pos.z=k.z+dz/(d||1)*k.r}}
    u.pos.y=B.hB(u.pos.x,u.pos.z);}
  for(const u of us)if(u.root.visible)anim(u,dt);
  if(B.units.length>260){B.units=B.units.filter(u=>!(u.dead&&!u.root.visible&&(world.remove(u.root),true)))}
  /* sparks */
  for(const k of sparks){if(!k.s.visible)continue;k.t-=dt;const s=(k.big?2.2:1.3)*Math.max(0,k.t)/(k.big?.32:.2);k.s.scale.setScalar(.2+s);if(k.t<=0)k.s.visible=false}
  /* camera */
  const P=B.P,fx=Math.sin(B.cy),fz=Math.cos(B.cy);
  const cp=new THREE.Vector3(P.pos.x-fx*8.6,P.pos.y+3.7,P.pos.z-fz*8.6);
  cam.position.lerp(cp,B.t<.1?1:1-Math.exp(-dt*8));cam.lookAt(P.pos.x+fx*2.5,P.pos.y+1.4,P.pos.z+fz*2.5);
  hud(dt);
  C.renderer.render(scene,cam);
}
function hud(dt){
  const P=B.P,lf=$('#bLife');lf.firstChild.style.width=Math.max(0,P.hp/P.max*100)+'%';lf.classList.toggle('low',P.hp/P.max<.3);
  const v=$('#bVec');v.firstChild.style.width=(B.vecT>0?B.vecT/2.6*100:B.vec)+'%';v.classList.toggle('full',B.vec>=100);
  $('#bMor').style.width=((B.morale+1)/2*100)+'%';
  let tg=alive(B.lastHit)&&B.lastHit.pos.distanceTo(P.pos)<22?B.lastHit:null;
  if(!tg){let bd=16;for(const u of B.units)if(u.faction==='enemy'&&u.kind==='officer'&&alive(u)){const d=u.pos.distanceTo(P.pos);if(d<bd){bd=d;tg=u}}}
  const tn=$('#bTN'),th=$('#bTH');
  if(tg){tn.textContent=tg.name;tn.style.opacity=1;th.style.opacity=1;th.firstChild.style.width=Math.max(0,tg.hp/tg.max*100)+'%'}else{tn.style.opacity=0;th.style.opacity=0}
  let dirty=false;for(const m of B.msgs){const was=m.t>3.4;m.t+=dt;if(was!==(m.t>3.4))dirty=true}if(dirty)renderMsgs();
  B.radarT-=dt;if(B.radarT<=0){B.radarT=.1;drawRadar()}
}
function drawRadar(){
  const P=B.P,g=rg,c=64,k=58/70;
  g.clearRect(0,0,128,128);
  g.save();g.beginPath();g.arc(c,c,60,0,7);g.clip();
  g.fillStyle='rgba(60,50,30,.35)';g.fillRect(0,0,128,128);
  g.fillStyle='rgba(255,240,180,.18)';
  for(const b of B.blockers){const x=c+(b.x-P.pos.x)*k,y=c+(b.z-P.pos.z)*k;g.fillRect(x-b.r*k,y-b.r*k,b.r*2*k,b.r*2*k)}
  for(const u of B.units){if(u.dead||u===P)continue;const x=c+(u.pos.x-P.pos.x)*k,y=c+(u.pos.z-P.pos.z)*k;if(x<0||x>128||y<0||y>128)continue;
    g.fillStyle=u.faction==='ally'?'#2a46ff':'#ff2a2a';
    if(u.kind==='grunt')g.fillRect(x-2,y-2,4,4);else{g.fillRect(x-4,y-4,8,8);g.strokeStyle=u.cmd?'#ffe040':'#fff';g.lineWidth=1.5;g.beginPath();g.arc(x,y,7,0,7);g.stroke()}}
  g.translate(c,c);g.rotate(-P.yaw+Math.PI);g.fillStyle='#40ff40';g.strokeStyle='#000';g.beginPath();g.moveTo(0,-7);g.lineTo(5,5);g.lineTo(-5,5);g.closePath();g.fill();g.stroke();
  g.restore();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.arc(c,c,60,0,7);g.stroke();
}

/* keyboard (only while in battle) */
const norm=k=>k.length===1?k.toLowerCase():k;
addEventListener('keydown',e=>{if(C.state()!=='battle')return;const k=norm(e.key);keys[k.toLowerCase()]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Backspace'].includes(e.key))e.preventDefault();if(!e.repeat)press(k)});
addEventListener('keyup',e=>{keys[norm(e.key).toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
window.addEventListener('pointerdown',e=>{if(C.state()!=='battle'||!B)return;if(B.over&&B.resShown){press('Enter');return}if(!B.paused&&e.target.closest('#gl,#ui')&&!e.target.closest('button'))press('j')});

window.OBB={prepare,start,frame,dbg:()=>B};
})();
