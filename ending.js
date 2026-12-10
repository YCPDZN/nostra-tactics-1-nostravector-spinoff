/* NOSTRA TACTICS I — the ending of Obsidnia's campaign (2001 look). Uses window.OBC from index.html.
   After Chapter 5 is won in Campaign (a chapter with ending:'obsidnia') two things play:
   1. The cutscene: the Taredesiban nightmare from NOSTRAVECTOR Remastered (?ending=tared there), shot for shot and line
      for line, rebuilt in this game's look: 12,000,000,000 BC, a world of the Conqrix Empire. Taredesiba I leads his
      host against Obsidnia, is beaten down, calls on Archamus, and the light answers; Obsidnia flees through a rift.
   2. The ending book: what became of Obsidnia afterwards, on the pages of an open book, with his head beside it.
   Enter (or A) goes to the next shot or turns the page; Esc (or B) skips the cutscene, or closes the book. */
(()=>{
const C=window.OBC;if(!C)return;
const {THREE}=C,$=s=>document.querySelector(s),clamp=C.clamp,lerp=C.lerp,V3=THREE.Vector3;
const ez=x=>{x=clamp(x);return x*x*(3-2*x)},eo=x=>{x=clamp(x);return 1-(1-x)*(1-x)*(1-x)};

/* ---------------- screen ---------------- */
const css=`
#s-ending{background:transparent}
#s-ending .lb{position:absolute;left:0;right:0;height:46px;background:#000}#s-ending .lb.t{top:0}#s-ending .lb.b{bottom:0}
.ensub{position:absolute;left:34px;right:34px;bottom:58px;text-align:center;opacity:0;transition:opacity .3s}
.ensub.on{opacity:1}
.enwho{font:italic 700 15px/1 'Archivo Narrow';letter-spacing:2px;text-transform:uppercase;margin-bottom:5px;text-shadow:2px 2px 0 #000}
.enline{font:500 18px/1.3 'Archivo Narrow';color:#fff;text-shadow:2px 2px 0 #000,0 0 6px #000}
.entitle{position:absolute;left:0;right:0;top:66px;text-align:center;opacity:0;transition:opacity 1s}
.entitle.on{opacity:1}
.entitle .gold{display:block;font:700 19px/1 'Archivo Narrow';letter-spacing:5px}
.entitle .chrome{display:block;margin:12px 0 10px;font-size:30px;letter-spacing:1px}
.entitle small{display:block;font:italic 700 15px/1 'Archivo Narrow';letter-spacing:3px;color:#c8b8f0;text-shadow:2px 2px 0 #000}
.enfl,.enbl{position:absolute;inset:0;pointer-events:none;opacity:0}.enbl{background:#000}
.enkeys{position:absolute;right:12px;top:14px;display:flex;gap:8px;z-index:3}
.enkeys button{font:700 13px/1 'Archivo Narrow';color:#8c90b8;text-shadow:1px 1px 0 #000;padding:2px 4px}
#enBook{position:absolute;inset:0;display:none}#enBook.on{display:block}
.enfade{position:absolute;left:0;bottom:0;width:260px;height:210px;background:linear-gradient(transparent,rgba(0,0,0,.95) 55%)}
.enname{position:absolute;left:14px;top:338px;width:230px;text-align:center;opacity:0;transition:opacity 1s .6s}
.enname .gold{font:italic 700 34px/1 'Archivo Narrow'}
.enname small{display:block;margin-top:5px;font:italic 700 13px/1.25 'Archivo Narrow';letter-spacing:.5px;color:#c8b8f0;text-shadow:1px 1px 0 #000}
.bk{position:absolute;left:246px;top:74px;width:380px;height:344px;perspective:1100px;opacity:0;transform:translateY(16px) scale(.96);transition:opacity .9s,transform .9s}
#enBook.show .bk,#enBook.show .enname{opacity:1;transform:none}
.bkcov{position:absolute;inset:-9px;border-radius:7px;background:radial-gradient(120% 90% at 50% 40%,#4a2050,#24102a 70%,#12060f);box-shadow:0 10px 30px rgba(0,0,0,.8),inset 0 0 0 2px #0a0308,inset 0 0 0 4px #b8902e,inset 0 0 0 5px #3a1a10}
.bkpg{position:absolute;top:4px;width:186px;height:336px;overflow:hidden}
.bkpg.l,.bkleaf .bb{background:linear-gradient(90deg,#d9c491 0%,#efe1bd 9%,#f3e8c8 55%,#e2cc98 90%,#a7874f 100%)}
.bkpg.r,.bkleaf .bf{background:linear-gradient(90deg,#a7874f 0%,#e2cc98 9%,#f3e8c8 45%,#efe1bd 91%,#d9c491 100%)}
.bkpg.l{left:4px;border-radius:3px 0 0 3px}.bkpg.r{left:190px;border-radius:0 3px 3px 0}
.bkleaf{position:absolute;left:190px;top:4px;width:186px;height:336px;transform-origin:0 50%;transform-style:preserve-3d;display:none}
.bkleaf.on{display:block}.bkleaf.turn{transition:transform .85s cubic-bezier(.45,.05,.35,1);transform:rotateY(-180deg)}
.bkleaf>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
.bkleaf .bb{transform:rotateY(180deg);border-radius:3px 0 0 3px}.bkleaf .bf{border-radius:0 3px 3px 0}
.bkgut{position:absolute;left:182px;top:4px;width:16px;height:336px;background:linear-gradient(90deg,transparent,rgba(60,30,10,.35) 50%,transparent);pointer-events:none;z-index:2}
.pt{position:absolute;inset:0;padding:18px 14px 0 15px;font:13px/1.42 'PT Serif',Georgia,serif;color:#3a2412;text-align:justify;hyphens:auto;transition:opacity .5s}
.pt p{margin:0 0 8px}
.pt .kk{font:italic 700 10px/1 'PT Serif',Georgia,serif;letter-spacing:1.5px;text-transform:uppercase;color:#7a4a1c;text-align:center;margin-bottom:8px}
.pt h3{margin:0 0 6px;font:italic 700 20px/1.15 'PT Serif',Georgia,serif;color:#4a1a5a;text-align:center}
.pt .orn{text-align:center;color:#8a5a20;font-size:13px;letter-spacing:6px;margin:4px 0 9px}
.pt .dc{text-align:left}.pt .dc::first-letter{float:left;font:700 36px/.9 'PT Serif',Georgia,serif;color:#5a1a6a;margin:3px 4px 0 0}
.pt .end{margin-top:22px;text-align:center;font:italic 700 22px/1 'PT Serif',Georgia,serif;letter-spacing:4px;color:#4a1a5a}
.pt .sig{width:34px;height:34px;margin:14px auto 8px;transform:rotate(45deg);background:#5a1a7a;box-shadow:inset 0 0 0 5px #2a0e30,0 0 0 2px #b8902e}
.pt .done{text-align:center;font:italic 12px/1.3 'PT Serif',Georgia,serif;color:#7a5a30}
.pn{position:absolute;bottom:9px;left:0;right:0;text-align:center;font:italic 11px/1 'PT Serif',Georgia,serif;color:#8a6a3a}
#enBook .hint{z-index:3}
`;
const R=document.createElement('div');
R.innerHTML=`<style>${css}</style><div class="scr" id="s-ending">
<div id="enFilm"><i class="lb t"></i><i class="lb b"></i>
 <div class="entitle" id="enTitle"><span class="gold">12,000,000,000 BC</span><span class="chrome">TAREDESIBA I AGAINST OBSIDNIA</span><small>A world of the Conqrix Empire</small></div>
 <div class="ensub" id="enSub"><div class="enwho" id="enWho"></div><div class="enline" id="enLine"></div></div>
 <div class="enkeys"><button data-key="ok">Enter · Next</button><button data-key="back">Esc · Skip</button></div></div>
<div id="enBook"><div class="enfade"></div>
 <div class="hdr chrome">ENDING</div>
 <div class="enname"><span class="gold">Obsidnia</span><small>Vector of Destruction<br>Emperor of the Conqrix Empire</small></div>
 <div class="bk"><div class="bkcov"></div><div class="bkpg l" id="bkL"></div><div class="bkpg r" id="bkR"></div>
  <div class="bkleaf" id="bkLeaf"><div class="bf" id="bkF"></div><div class="bb" id="bkB"></div></div><i class="bkgut"></i></div>
 <div class="hint"><button data-key="ok" id="bkNext">Enter · Turn the page</button><button data-key="back" id="bkEsc">Esc · Close the book</button></div></div>
<div class="enfl" id="enFl"></div><div class="enbl" id="enBl"></div></div>`;
$('#ui').append(...R.children);

/* ---------------- the script: the nightmare's, shot for shot ----------------
   shot: [camera from, camera to, look at]; 'zark' is Obsidnia's head, 'arch' Taredesiba's, 'mid' between them */
const OBS='OBSIDNIA',TAR='TAREDESIBA I';
const SHOTS=[
  {dur:6.2,act:'face',title:true,shot:[[24,7.5,10],[17.5,5.2,7],'mid']},
  {who:OBS,text:'Taredesiba. King of a few cold rocks at the edge of nothing. You have marched a very long way to die on my doorstep.',act:'face',shot:[[1.4,2.4,3.4],[1,2.5,2.9],'zark']},
  {who:TAR,text:'The Conqrix Empire ends today, Obsidnia. Every world you burned is marching behind me.',act:'face',shot:[[-1.2,1.9,4.6],[-.9,1.95,5],'arch']},
  {who:OBS,text:'Behind you? Ha! Look behind ME, little king. I have the Minotaurus and the Hamadalians on speed dial. One word, and they wipe you, your crown and your whole pitiful people off the face of the Milky Way. And I will not hesitate.',act:'face',point:true,shot:[[2.4,1.6,4.8],[1.8,2,3.8],'zark']},
  {who:TAR,text:'Then say your word. We did not come all this way to be afraid of it.',act:'face',shot:[[1.3,1.8,5.6],[1,1.85,5.9],'arch']},
  {dur:4.2,act:'thex',shot:[[-9.6,2.6,5.6],[-8.7,2.8,4.8],'mid']},
  {who:OBS,text:'Is that all your little light can do? Flicker?',act:'tkneel',shot:[[1.4,2.4,3.4],[1,2.5,2.9],'zark']},
  {dur:3.6,act:'tcharge',shot:[[10,2.4,8],[9,2.4,6],'mid']},
  {dur:3.3,act:'tbind',shot:[[4.4,1.3,9],[3.8,1.4,8.4],'mid']},
  {dur:3.6,act:'tflurry',shot:[[-4.4,2.4,6.4],[-4.2,2.2,9.8],'mid']},
  {dur:3,act:'tthrow',shot:[[6.5,2.6,8],[5.5,2.4,9.4],'arch']},
  {who:OBS,text:'Kneel, Taredesiba. Kneel, and I might let your children keep their names.',act:'tdown',shot:[[-2.3,1.3,14.2],[-2,1.4,13.8],'zark']},
  {who:TAR,text:'Archamus! Prime Good, who answers the faithful at the edge of every dark! Lend me your light!',act:'tpray',min:4,shot:[[2.9,1.6,8.3],[2.5,1.7,8.7],'arch']},
  {dur:5,act:'tbeam',shot:[[-12.5,2,9],[-11,2.4,9],[0,2.2,9]]},
  {dur:2.4,act:'tpierce',shot:[[3.6,1.6,6.2],[3.1,1.8,5.2],'zark']},
  {who:OBS,text:'You think your god saved you? Archamus is a candle, and I am the night it burns in. Keep your rocks, Taredesiba. I will come back for your children’s children.',act:'twound',shot:[[2,1.7,6.9],[1.6,1.7,6.4],'zark']},
  {dur:3.8,act:'trift',shot:[[4.2,2.4,12.2],[3.4,2.5,11.2],[0,2.4,2.6]]},
  {who:TAR,text:'Let him run. Timpur stands. And for as long as one of us wears this crown, we will remember whose light this was.',act:'tafter',shot:[[1.4,1.2,9.5],[1.2,1.25,9.8],'arch']},
  {dur:5,act:'tafter',end:true,shot:[[0,3,3],[0,6.5,-2],[0,1,11]]}
];
const WHO={[OBS]:'#c9a0ff',[TAR]:'#6ff0ff'};
const shotLen=s=>s.dur||Math.max(s.min||0,2.2+s.text.length/16.5);

/* ---------------- the ending book ---------------- */
const PAGES=[
  `<div class="kk">Obsidnia · The Ending</div><h3>The Light at the Edge of the Dark</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">Obsidnia fled through the rift, and the light of Archamus sealed it behind him. On the field before the Conqrix citadel, Taredesiba I, first king of Timpur, knelt among his host, alive, and the children of Timpur kept their names.</p>`,
  `<p>From that day on, the Taredesibans have worshipped Archamus, the Prime Good. Every king of Timpur after him has worn the same crown, and sworn by the same light.</p>
   <p>Obsidnia never came back for their children’s children. He went home to his seat near Steca, with Alenia at his side, and ruled the Conqrix Empire for more than a billion years.</p>`,
  `<p>The Minotaurus and the Hamadalians answered whenever he called. To hold it all, he built the Grob Robotic Collective: machine servants that never tired, never questioned and never stopped.</p>
   <p>Eleven billion years ago the Grob overthrew him. The Vector of Destruction was cast down by his own creations, and his empire became theirs.</p>`,
  `<p>It did not last. The Grob Robotic Collective was itself destroyed long ago, and Obsidnia has never said whether he had anything to do with that.</p>
   <p>He serves Lord Zark still.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Obsidnia’s campaign is complete.</div>`];
/* each ending's book: the name and titles beside it, the head shown, its glow, and its pages (the Tyro brothers' are
   further down, with their films) */
const BOOKS={obsidnia:{id:'obsidnia',name:'Obsidnia',sub:'Vector of Destruction<br>Emperor of the Conqrix Empire',glow:['#5a2a9a','#2a1050'],rim:[0xa050ff,0x7a3ad6],emb:'rgba(220,150,255,.9)',pages:PAGES}};
const page=i=>E.pages[i]?`<div class="pt">${E.pages[i]}</div><div class="pn">${i+1}</div>`:'';

/* ---------------- poses ----------------
   ra/la: sword arm and off arm, raised forward (negative) or back; raz/laz: out to the side; rl/ll: thighs forward
   (negative); rk/lk: knees (rigs that have them); lean: the whole body, forward positive; head: bowed positive; y: lowered */
const Z0={ra:0,la:0,raz:0,laz:0,rl:0,ll:0,rk:0,lk:0,lean:0,y:0,head:0};
const P=o=>Object.assign({},Z0,o),mix=(a,b,t)=>{const o={};for(const k in Z0)o[k]=lerp(a[k],b[k],t);return o};
const STAND=P({ra:-.3,la:-.08,raz:.12,laz:.14}),GUARD=P({ra:-1.15,la:-.45,laz:.25,rl:-.28,ll:.2,lean:.08}),POINT=P({ra:-1.5,la:-.12,laz:.22,head:-.05}),
  CAST=P({la:-1.62,laz:-.08,ra:-.45,raz:.3,lean:.06,rl:-.22,ll:.16}),OVER=P({ra:-2.95,raz:.1,la:-.7,laz:.3,lean:-.14,rl:-.32,ll:.26}),
  SLASH=P({ra:-.42,la:-.15,laz:.45,lean:.34,rl:-.6,ll:.42,y:-.08}),BIND=P({ra:-1.3,la:-1.05,lean:.3,rl:-.62,ll:.45}),
  BLOCK=P({ra:-2.3,raz:-.55,la:-1.35,laz:.1,lean:-.08,rl:-.32,ll:.26}),RECOIL=P({ra:.35,la:.45,raz:.6,laz:.6,lean:-.38,head:-.25,rl:-.42,ll:.32}),
  CROUCH=P({rl:-.75,ll:.35,rk:.95,lk:.95,y:-.25,lean:.28,ra:-.95,la:-.6}),
  KA=P({ll:-1.45,lk:1.55,rl:.15,rk:1.6,y:-.42,lean:.1,head:.15,ra:-.55,la:-.35,laz:.15,raz:.15}),/* Taredesiba on one knee */
  KZ=P({ll:-1.45,rl:.95,y:-.62,lean:.22,head:.35,ra:-.25,la:-.6,laz:.2}),/* Obsidnia (no knees): the lunge-kneel from his defeat */
  BACK=P({lean:-1.45,y:.14,ra:.9,la:.7,head:-.1});/* flat on his back */
const run=(p,ph,a=.8)=>{const s=Math.sin(ph);return Object.assign({},p,{rl:p.rl+s*a,ll:p.ll-s*a,rk:p.rk+Math.max(0,-s)*a*1.2,lk:p.lk+Math.max(0,s)*a*1.2,la:p.la+s*.5})};
const swing=(u,style)=>style==='over'?(u<.35?mix(GUARD,OVER,ez(u/.35)):u<.5?mix(OVER,SLASH,eo((u-.35)/.15)):mix(SLASH,GUARD,ez((u-.6)/.4)))
  :(u<.35?mix(GUARD,P({ra:-1.5,raz:1.3,la:-.5,lean:-.05,rl:-.3,ll:.2}),ez(u/.35)):u<.5?mix(P({ra:-1.5,raz:1.3,la:-.5}),P({ra:-1.35,raz:-.7,la:-.2,laz:.5,lean:.25,rl:-.55,ll:.4}),eo((u-.35)/.15)):mix(P({ra:-1.35,raz:-.7,la:-.2,laz:.5,lean:.25,rl:-.55,ll:.4}),GUARD,ez((u-.6)/.4)));
const defend=u=>{const h=Math.max(0,1-Math.abs(u-.55)/.2);return Object.assign(mix(GUARD,BLOCK,ez(u/.4)),{lean:-.08-h*.25})};

/* ---------------- figures: the officers' own models, posed joint by joint ---------------- */
const JN={ra:['rightArm','UpperArm_R','RightArm'],la:['leftArm','UpperArm_L','LeftArm'],rl:['rightLeg','UpperLeg_R','RightLeg'],ll:['leftLeg','UpperLeg_L','LeftLeg'],rk:['LowerLeg_R'],lk:['LowerLeg_L'],
  head:['head','Head'],jaw:['jaw'],tail:['tail'],lw:['leftWing'],rw:['rightWing']};
const qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),qC=new THREE.Quaternion(),vA=new V3(),AX=new V3(1,0,0),AZ=new V3(0,0,1),UP=new V3(0,1,0);
function figure(id,h,own){
  const m=C.MODELS[id];if(!m)return null;
  const model=C.skelClone(m.root),inner=new THREE.Group(),root=new THREE.Group();inner.add(model);root.add(inner);root.rotation.order='YXZ';
  const mats=[];
  if(own)model.traverse(o=>{if(!o.isMesh||o.userData.blade)return;const m=o.material=o.material.clone();Object.assign(m.userData,{e0:m.emissive?m.emissive.clone():null,t0:m.transparent,o0:m.opacity});mats.push(m)});
  root.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(model),s=h/Math.max(.1,b.max.y-b.min.y);
  inner.scale.setScalar(s);inner.position.set(-(b.min.x+b.max.x)/2*s,-b.min.y*s,-(b.min.z+b.max.z)/2*s);root.updateMatrixWorld(true);
  const find=n=>{let f=null;model.traverse(o=>{if(!f&&o.isBone&&o.name===n)f=o});return f||model.getObjectByName(n)};
  const J={};for(const k in JN)for(const n of JN[k]){const o=find(n);if(o){J[k]={o,q0:o.quaternion.clone(),s:Math.sign(inner.worldToLocal(o.getWorldPosition(new V3())).x)||1};break}}
  /* Obsidnia's jaw hangs off his body, not his head: give it to the head so it nods with it */
  if(J.jaw&&J.head&&J.jaw.o.parent!==J.head.o){J.head.o.attach(J.jaw.o);J.jaw.q0=J.jaw.o.quaternion.clone()}
  const hand=(...ns)=>{for(const n of ns){const o=find(n);if(o)return o}return null};
  return {root,inner,model,J,mats,h,hr:hand('Hand_R','Right hand','rightArm'),hl:hand('Hand_L','Left hand','leftArm'),pos:new V3(),yaw:0,fade:0,hot:0,blades:[]};
}
function bend(F,k,a,axis){const j=F.J[k];if(!j||!a)return;F.inner.getWorldQuaternion(qA);j.o.parent.getWorldQuaternion(qB);
  vA.copy(axis).applyQuaternion(qA).applyQuaternion(qB.invert()).normalize();j.o.quaternion.premultiply(qC.setFromAxisAngle(vA,a));j.o.updateMatrixWorld(true)}
function apply(F,p,jaw=0){
  for(const k in F.J)F.J[k].o.quaternion.copy(F.J[k].q0);
  F.root.position.set(F.pos.x,F.pos.y+p.y,F.pos.z);F.root.rotation.set(p.lean,F.yaw,0);F.root.updateMatrixWorld(true);
  const J=F.J;
  bend(F,'ra',p.ra,AX);bend(F,'ra',p.raz*(J.ra?.s||1),AZ);bend(F,'la',p.la,AX);bend(F,'la',p.laz*(J.la?.s||1),AZ);
  bend(F,'rl',p.rl,AX);bend(F,'rk',p.rk,AX);bend(F,'ll',p.ll,AX);bend(F,'lk',p.lk,AX);bend(F,'head',p.head,AX);bend(F,'jaw',jaw,AX);
}
/* a crown for Taredesiba I: Timpur IV's, which he wore first */
function crown(F){
  const hd=F.J.head?.o;if(!hd)return;F.root.updateMatrixWorld(true);
  let cr=null;F.model.traverse(o=>{if(!cr&&o.isMesh&&/^Cranium$/.test(o.name))cr=o});
  const b=new THREE.Box3().setFromObject(cr||hd),r=Math.max(.06,(b.max.x-b.min.x)*.43),gold=new THREE.MeshPhongMaterial({color:0xe0b040,specular:0xfff0b0,shininess:80,emissive:0x3a2604});
  const g=new THREE.Group(),band=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.04,r*.42,10,1,true),gold);band.material.side=THREE.DoubleSide;g.add(band);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/2,s=new THREE.Mesh(new THREE.ConeGeometry(r*.17,r*(i===0?.75:.5),4),gold);s.position.set(Math.cos(a)*r,r*.21+r*(i===0?.37:.25),Math.sin(a)*r);g.add(s)}
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(r*.14),new THREE.MeshBasicMaterial({color:0x6ff0ff}));gem.position.set(0,0,r*1.03);g.add(gem);
  g.position.set((b.min.x+b.max.x)/2,b.max.y-r*.12,(b.min.z+b.max.z)/2);g.rotation.x=-.12;F.root.add(g);g.updateMatrixWorld(true);hd.attach(g);
}

/* ---------------- the world: a Conqrix world under newborn stars ---------------- */
const E={built:false,phase:'',done:null};
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,4/3,.1,700);
let Z=null,A=null,hosts=[],flags=[],fx={};
function spr(stops,n=64){const [c,g]=C.cvs(n,n),r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([o,s])=>r.addColorStop(o,s));g.fillStyle=r;g.fillRect(0,0,n,n);return C.tex(c)}
const add=(o,p=S)=>{p.add(o);return o},addB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false},o));
function buildWorld(){
  const R=C.mulberry(1200);
  S.background=new THREE.Color(0x05040c);S.fog=new THREE.Fog(0x160c28,40,190);
  /* the sky: deep blue above, a violet glow along the horizon, newborn blue stars and a young galaxy */
  {const [c,g]=C.cvs(16,256),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#02030c');gr.addColorStop(.42,'#0a1030');gr.addColorStop(.5,'#2a1448');gr.addColorStop(.56,'#0c0818');gr.addColorStop(1,'#05040a');g.fillStyle=gr;g.fillRect(0,0,16,256);
    add(new THREE.Mesh(new THREE.SphereGeometry(320,48,64),new THREE.MeshBasicMaterial({map:C.tex(c),side:THREE.BackSide,fog:false,depthWrite:false})))}
  {const N=1600,pos=new Float32Array(N*3),col=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R()*Math.PI*2,u=.05+Math.pow(R(),.8)*.95,q=Math.sqrt(1-u*u);pos.set([Math.cos(a)*q*300,u*300,Math.sin(a)*q*300],i*3);
      const cc=new THREE.Color().setHSL(.58+R()*.08,.7,.6+R()*.4);col.set([cc.r,cc.g,cc.b],i*3)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
    add(new THREE.Points(g,new THREE.PointsMaterial({size:2,sizeAttenuation:false,vertexColors:true,fog:false,depthWrite:false})));
    const big=spr([[0,'#fff'],[.2,'rgba(170,200,255,.9)'],[1,'rgba(60,90,255,0)']],32);
    for(let i=0;i<26;i++){const s=add(new THREE.Sprite(new THREE.SpriteMaterial({map:big,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));const a=R()*Math.PI*2,u=.12+R()*.8,q=Math.sqrt(1-u*u);s.position.set(Math.cos(a)*q*290,u*290,Math.sin(a)*q*290);s.scale.setScalar(4+R()*7)}}
  {const [c,g]=C.cvs(256,256);g.translate(128,128);
    const core=g.createRadialGradient(0,0,0,0,0,40);core.addColorStop(0,'rgba(255,246,230,1)');core.addColorStop(1,'rgba(200,150,255,0)');g.fillStyle=core;g.beginPath();g.arc(0,0,40,0,7);g.fill();
    for(let i=0;i<2600;i++){const arm=i%2,t=R()*3.4,a=t*1.9+arm*Math.PI+(R()-.5)*.5,r=10+t*34+(R()-.5)*10;g.fillStyle=`rgba(${150+R()*100|0},${150+R()*90|0},255,${.08+R()*.25})`;g.fillRect(Math.cos(a)*r,Math.sin(a)*r,1.6,1.6)}
    const gal=add(new THREE.Sprite(new THREE.SpriteMaterial({map:C.tex(c),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.9})));gal.position.set(-70,120,-260);gal.scale.set(150,90,1);gal.material.rotation=.4}
  /* the ground: dark basalt split by violet fire */
  {const [c,g]=C.cvs(256,256),im=g.createImageData(256,256);for(let i=0;i<256*256;i++){const n=R()*22-11,j=i*4;im.data[j]=40+n;im.data[j+1]=36+n;im.data[j+2]=50+n;im.data[j+3]=255}g.putImageData(im,0,0);
    for(let i=0;i<60;i++){g.fillStyle=`rgba(10,6,18,${R()*.25})`;g.beginPath();g.arc(R()*256,R()*256,4+R()*20,0,7);g.fill()}
    const [e,eg]=C.cvs(256,256);eg.fillStyle='#000';eg.fillRect(0,0,256,256);eg.lineCap='round';
    const crack=(x,y,a,l,w)=>{for(let k=0;k<l;k++){const nx=x+Math.cos(a)*6,ny=y+Math.sin(a)*6;eg.lineWidth=w;eg.strokeStyle=`rgb(${150+R()*60|0},${50+R()*30|0},255)`;eg.beginPath();eg.moveTo(x,y);eg.lineTo(nx,ny);eg.stroke();g.strokeStyle='#05030a';g.lineWidth=w+1.5;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();
      x=nx;y=ny;a+=(R()-.5)*.9;w=Math.max(.6,w*.93);if(R()<.1)crack(x,y,a+(R()<.5?1:-1)*(.6+R()*.6),l*.4|0,w*.7)}};
    for(let i=0;i<9;i++)crack(R()*256,R()*256,R()*7,24+R()*20|0,2.6);
    const T=C.tex(c),M=C.tex(e);for(const t of [T,M]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,14)}
    const gm=new THREE.MeshLambertMaterial({map:T,emissive:0xffffff,emissiveMap:M,emissiveIntensity:.9});fx.groundM=gm;
    const gr=add(new THREE.Mesh(new THREE.PlaneGeometry(400,400),gm));gr.rotation.x=-Math.PI/2;
    /* bigger fissures of violet fire to either side of the duel */
    const [f,fg]=C.cvs(32,256),fgr=fg.createLinearGradient(0,0,32,0);fgr.addColorStop(0,'rgba(120,40,255,0)');fgr.addColorStop(.5,'rgba(230,170,255,1)');fgr.addColorStop(1,'rgba(120,40,255,0)');fg.fillStyle=fgr;fg.fillRect(0,0,32,256);
    const fm=addB(0xb060ff,{map:C.tex(f),opacity:.85,side:THREE.DoubleSide,fog:true});fx.fissM=fm;
    for(const [x,z,a,l] of [[-9,3,.3,16],[10,6,-.5,18],[-14,-8,1.1,22],[13,-6,.9,14],[-6,17,-.2,9],[16,20,.4,12],[-20,12,-.7,16]]){const q=add(new THREE.Mesh(new THREE.PlaneGeometry(.9,l),fm));q.rotation.set(-Math.PI/2,0,a);q.position.set(x,.03,z)}}
  /* embers rising from the cracks */
  {const N=260,pos=new Float32Array(N*3),sp=[];for(let i=0;i<N;i++){pos.set([(R()-.5)*60,R()*9,(R()-.5)*50+4],i*3);sp.push(.4+R()*1.1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    fx.embers=add(new THREE.Points(g,new THREE.PointsMaterial({map:spr([[0,'#fff'],[.3,'rgba(220,150,255,.9)'],[1,'rgba(140,40,255,0)']],32),size:.22,color:0xd8a0ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));fx.embers.userData.sp=sp}
  /* the black spires of the Conqrix citadel on the horizon, behind Obsidnia, and mountains all round */
  {const blk=new THREE.MeshLambertMaterial({color:0x0e0b16}),win=new THREE.MeshBasicMaterial({color:0xa050ff}),tipS=spr([[0,'#fff'],[.25,'rgba(200,120,255,.9)'],[1,'rgba(120,40,255,0)']],32);
    const sp=(x,z,h,w)=>{const c=add(new THREE.Mesh(new THREE.CylinderGeometry(w*.12,w,h,6),blk));c.position.set(x,h/2,z);
      for(let k=0;k<5;k++){const b=add(new THREE.Mesh(new THREE.BoxGeometry(.6,1.4,.3),win));const y=h*(.2+k*.13),ww=w*(1-(y/h)*.88);b.position.set(x+(k%2?.4:-.4)*ww,y,z+ww*.9)}
      const t=add(new THREE.Sprite(new THREE.SpriteMaterial({map:tipS,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));t.position.set(x,h+1,z);t.scale.setScalar(w*1.6)};
    for(const [x,z,h,w] of [[0,-96,70,9],[-18,-88,46,5],[19,-90,52,5.5],[-36,-100,34,4],[37,-98,38,4.2],[-9,-84,30,3.2],[10,-82,26,3],[-54,-110,28,3.6],[56,-112,24,3.2]])sp(x,z,h,w);
    const wall=add(new THREE.Mesh(new THREE.BoxGeometry(110,9,6),blk));wall.position.set(0,4.5,-86);
    const mt=new THREE.MeshLambertMaterial({color:0x221a38});for(let i=0;i<34;i++){const a=i/34*Math.PI*2,r=150+R()*35,h=8+R()*14;if(Math.abs(Math.sin(a))>.92&&Math.cos(a)<0)continue;const m=add(new THREE.Mesh(new THREE.ConeGeometry(16+R()*16,h,6),mt));m.position.set(Math.cos(a)*r,h/2-1,Math.sin(a)*r)}}
  /* light: cold starlight, violet from the ground, and a glow on each of them */
  add(new THREE.HemisphereLight(0x7080b8,0x1c0a2c,1));
  const moon=add(new THREE.DirectionalLight(0xb0c0ff,1.3));moon.position.set(-30,50,40);
  const rim=add(new THREE.DirectionalLight(0xa060ff,1.2));rim.position.set(30,20,-40);
  fx.zL=add(new THREE.PointLight(0xa050ff,3,12,1.4));fx.aL=add(new THREE.PointLight(0x90e8ff,2,9,1.4));
  fx.holyL=add(new THREE.PointLight(0xffe0a0,0,26,1.2));
}
/* the two hosts: Taredesiba's in ranks under cyan banners behind him; the Conqrix legion behind Obsidnia, his officers at its head */
function buildHosts(){
  const mk=window.OBB?.mkGrunt,R=C.mulberry(77);if(!mk)return;
  const flag=(x,z,hex,h=7)=>{const p=add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,h,5),new THREE.MeshLambertMaterial({color:0x2a1c10})));p.position.set(x,h/2,z);
    const g=new THREE.PlaneGeometry(2.4,1.5,6,1);g.translate(1.2,0,0);const f=add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:hex,side:THREE.DoubleSide})));f.position.set(x,h-.85,z);f.userData={ph:R()*6,b:g.attributes.position.array.slice()};flags.push(f)};
  const rank=(hex,z0,dz,face,n=6)=>{for(let r=0;r<n;r++)for(let c=-7;c<=7;c++){if(r===0&&Math.abs(c)<2)continue;const u=mk(hex,r===0&&(c===-2||c===2));const x=c*1.55+(R()-.5)*.3,z=z0+r*dz+(R()-.5)*.3;
      u.root.position.set(x,0,z);u.root.rotation.order='YXZ';u.root.rotation.y=face;add(u.root);hosts.push({u,x,z,face,ph:R()*6,fl:0,dl:R()*.18})}};
  rank(C.forceCol?C.forceCol('Taredesiba I',false):'#2ee8f4',15,1.75,Math.PI);rank('#5a2a96',-9.5,-1.75,0);
  for(const x of [-9,-3.5,3.5,9])flag(x,16.6,0x20b8c8);for(const x of [-10,-4.5,4.5,10])flag(x,-11.2,0x6a2aaa);
  const offs=[['horpmala',-7,-5.2,3.1],['alenia',-3.8,-4.4,2.35],['hamadalia',3.8,-4.4,2.45],['gorer',7.2,-5.4,2.9]];
  for(const [id,x,z,h] of offs){const F=figure(id,h);if(!F)continue;F.pos.set(x,0,z);F.root.position.copy(F.pos);add(F.root);hosts.push({F,x,z,face:0,ph:R()*6,fl:0,dl:R()*.12})}
}
/* effects: sparks, shockwave rings, the ward, bolts, the two beams, the shaft of light, the rift, cracks, Obsidnia's aura */
function buildFx(){
  const PN=700,pp=new Float32Array(PN*3).fill(-999),pc=new Float32Array(PN*3),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(pp,3));g.setAttribute('color',new THREE.BufferAttribute(pc,3));
  fx.P={pts:add(new THREE.Points(g,new THREE.PointsMaterial({map:spr([[0,'#fff'],[.35,'rgba(255,255,255,.7)'],[1,'rgba(255,255,255,0)']],32),size:.2,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}))),
    v:new Float32Array(PN*3),l:new Float32Array(PN),l0:new Float32Array(PN),c:new Float32Array(PN*3),i:0,N:PN};fx.P.pts.frustumCulled=false;
  fx.rings=[];const rg=new THREE.RingGeometry(.86,1,40);for(let i=0;i<8;i++){const m=add(new THREE.Mesh(rg,addB(0xffffff,{opacity:0,side:THREE.DoubleSide})));m.visible=false;fx.rings.push({m,t:9,T:.7,s:10})}
  const glow=spr([[0,'#fff'],[.3,'rgba(255,255,255,.6)'],[1,'rgba(255,255,255,0)']]);fx.glowT=glow;
  /* the ward: a bubble of light, bright at its rim */
  fx.ward=add(new THREE.Sprite(new THREE.SpriteMaterial({map:spr([[0,'rgba(255,230,160,.10)'],[.62,'rgba(255,225,150,.16)'],[.84,'rgba(255,240,190,.95)'],[.9,'rgba(255,210,120,.5)'],[1,'rgba(255,200,100,0)']],128),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:0})));
  fx.bolts=[];
  const beam=(c,r)=>{const g=new THREE.CylinderGeometry(r,r,1,8,1,true);g.translate(0,.5,0);const o=add(new THREE.Mesh(g,addB(c,{opacity:.85,side:THREE.DoubleSide})));o.visible=false;return o};
  fx.bZ=beam(0x9a40ff,.22);fx.bZc=beam(0xf0d8ff,.07);fx.bA=beam(0xffc860,.22);fx.bAc=beam(0xfffbe8,.07);
  fx.knot=add(new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xffffff,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));fx.knot.visible=false;
  {const g=new THREE.CylinderGeometry(1.2,2.4,60,16,1,true);g.translate(0,30,0);fx.holy=add(new THREE.Mesh(g,addB(0xffe6a0,{opacity:0,side:THREE.DoubleSide})))}
  fx.aura=add(new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0x8a30ff,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0})));
  fx.aGlow=add(new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xffe0a0,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0})));
  /* the rift: a tear of violet light that turns */
  {const [c,g]=C.cvs(128,128);g.translate(64,64);const r=g.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,'#000');r.addColorStop(.45,'#14002a');r.addColorStop(.7,'#9a40ff');r.addColorStop(.85,'rgba(255,140,255,.8)');r.addColorStop(1,'rgba(120,0,255,0)');
    g.fillStyle=r;g.fillRect(-64,-64,128,128);g.strokeStyle='rgba(230,180,255,.55)';g.lineWidth=2;for(let a=0;a<6;a++){g.beginPath();for(let t=0;t<1;t+=.02){const rr=10+t*50,aa=a*1.05+t*3;g.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}g.stroke()}
    const rift=add(new THREE.Group()),disc=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:C.tex(c),transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}));
    const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xa040ff,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.setScalar(2.2);rift.add(halo,disc);
    rift.position.set(0,2.6,1.4);rift.visible=false;fx.rift=rift;fx.riftL=add(new THREE.PointLight(0xa040ff,0,18,1.3));fx.riftL.position.set(0,2.4,1.9)}
  fx.cracks=[];{const [c,g]=C.cvs(16,128),gr=g.createLinearGradient(0,0,16,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'#fff');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,16,128);
    const T=C.tex(c);for(let i=0;i<5;i++){const gg=new THREE.PlaneGeometry(.35,3.2);gg.translate(0,1.6,0);const m=add(new THREE.Mesh(gg,addB(0xb060ff,{map:T,opacity:0,side:THREE.DoubleSide})));m.rotation.set(-Math.PI/2,0,i/5*Math.PI*2+.4);m.position.y=.05;fx.cracks.push(m)}}
}
function build(){if(E.built)return;
  buildWorld();buildFx();
  Z=figure('obsidnia',2.9,true);A=figure('taredesiba',2.25,true);if(A)crown(A);
  for(const F of [Z,A])if(F)add(F.root);
  buildHosts();E.built=true}

/* ---------------- effects at work ---------------- */
function burst(p,{n=60,sp=8,up=2,c1=0x9a40ff,c2=0xffd890,life=.7,g=9}={}){const Pp=fx.P,a=Pp.pts.geometry.attributes.position.array,c1c=new THREE.Color(c1),c2c=new THREE.Color(c2);
  for(let k=0;k<n;k++){const i=Pp.i++%Pp.N,u=Math.random()*2-1,th=Math.random()*Math.PI*2,q=Math.sqrt(1-u*u),s=sp*(.3+Math.random()*.7);
    a[i*3]=p.x;a[i*3+1]=p.y;a[i*3+2]=p.z;Pp.v.set([q*Math.cos(th)*s,u*s*.6+up*(.5+Math.random()),q*Math.sin(th)*s],i*3);Pp.l[i]=Pp.l0[i]=life*(.5+Math.random()*.7);
    const cc=Math.random()<.6?c1c:c2c;Pp.c.set([cc.r,cc.g,cc.b],i*3)}}
function ring(p,c,{ry=0,s=10,T=.7}={}){const r=fx.rings.find(r=>r.t>=r.T)||fx.rings[0];r.t=0;r.T=T;r.s=s;r.m.visible=true;r.m.material.color.set(c);r.m.position.set(p.x,ry||.08,p.z);
  if(ry>.3){r.m.rotation.set(0,0,0);r.m.lookAt(cam.position)}else r.m.rotation.set(-Math.PI/2,0,0)}
function flash(col,a){const f=$('#enFl');E.flA=Math.max(E.flA||0,a);f.style.background=col}
/* a hit: hit-stop, slow motion, flash, sparks, rings, shake, the hosts flinching, a sound */
function impact(p,o){if(o.stop)E.stop=Math.max(E.stop,o.stop);if(o.slow)E.slow=Math.max(E.slow,o.slow);if(o.flash)flash(o.fc||'#fff',o.flash);
  burst(p,{n:o.n||60,sp:o.sp||8,up:o.up||2,c1:o.sc||0x9a40ff,c2:o.sc2||0xffd890});if(o.ring)ring(p,o.ring,{ry:o.ry,s:o.rs||10});
  E.shake=Math.max(E.shake,o.shake||0);if(o.flinch)E.flinchQ.push(o.flinch);
  if(o.clang){C.blip(1900,950,.12,'square',.05);C.blip(2600,1300,.28,'triangle',.045,.02)}
  if(o.boom){C.blip(95,28,.8*o.boom,'sawtooth',.1);C.blip(62,22,1*o.boom,'triangle',.13)}
  if(o.thud)C.blip(120,40,.25,'triangle',.12)}
const zap=()=>{C.blip(1500,220,.34,'sawtooth',.05);C.blip(720,90,.4,'square',.03,.05)},whoosh=()=>C.blip(220,760,.2,'sawtooth',.025),
  chime=()=>[523,659,784,1046].forEach((f,i)=>C.blip(f,f,1.5,'triangle',.035,i*.13));
const wp=(o,v=new V3())=>o?o.getWorldPosition(v):v.set(0,0,0);
const chest=F=>new V3(F.pos.x,F.pos.y+F.h*.62,F.pos.z);
function beamSet(m,a,b){const d=vA.copy(b).sub(a),l=d.length();if(l<.01){m.visible=false;return}m.visible=true;m.position.copy(a);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(UP,d.normalize())}

/* ---------------- the cutscene ---------------- */
function act(s,k,dt){
  const once=(n,at)=>{if(k>=at&&!E.fired.has(n)){E.fired.add(n);return true}return false};
  let zP=STAND,aP=GUARD,zj=0;
  Z.pos.set(0,0,0);A.pos.set(0,0,7.5);Z.fade=0;E.ward=0;E.beam=0;E.holy=0;E.aura=0;E.charge=0;E.riftS=0;E.crack=Math.max(0,E.crack-dt*.6);
  switch(s.act){
  case 'face':{
    if(s.point){const u=ez((k-.4)/.8)*(1-ez((k-shotLen(s)+1.6)/.8));zP=mix(STAND,P({ra:-.35,raz:.15,la:-.75,laz:1.25,head:-.1,lean:-.04}),u)}
    aP=mix(STAND,GUARD,.6);break}
  case 'thex':{
    const ph=[.4,1.4,2.3],cy=ph.find(q=>k>=q-.35&&k<q+.4);zP=cy!=null?mix(GUARD,CAST,ez((k-(cy-.35))/.25)):GUARD;E.aura=.3+Math.sin(k*9)*.08;
    ph.forEach((q,i)=>{if(once('bolt'+i,q)){fx.bolts.push({t:0,T:.42,a:wp(Z.hl).clone(),i});zap();whoosh()}});
    const hit=(a,d)=>ez((k-a)/d),th=clamp((k-2.72)/.55);
    A.pos.z=7.5+.4*hit(.82,.25)+.9*hit(1.82,.3)+1.6*eo(th);A.pos.y=k>2.72&&k<3.27?Math.sin(th*Math.PI)*.9:0;
    E.ward=k<1.82?1:k<2.72?(Math.random()<.5?.7:.12):0;
    aP=k<2.72?mix(GUARD,Object.assign({},BLOCK,{lean:k>1.82?-.22:.04}),ez(k/.4)):k<3.27?RECOIL:mix(RECOIL,KA,ez((k-3.27)/.4));
    if(once('crack',1.82)){flash('#fff0c0',.3);C.blip(2600,300,.2,'square',.05);E.shake=Math.max(E.shake,.7)}
    if(once('through',2.72))impact(new V3(0,1.5,A.pos.z-.3),{stop:.12,slow:.6,flash:.8,fc:'#9a40ff',ring2:0x9a40ff,n:160,sp:10,up:3,shake:1.6,flinch:1,boom:1.3});
    if(once('land',3.27))impact(new V3(0,.2,A.pos.z),{ring:0x8a7a70,n:40,sp:5,sc:0xffa060,shake:.7,flinch:.5,thud:true});break}
  case 'tkneel':A.pos.z=10.4;aP=Object.assign({},KA,{head:KA.head+.35});zP=mix(STAND,POINT,ez(k/.8));break;
  case 'tcharge':{
    const one=Object.assign({},BLOCK,{la:.05,laz:0,lean:-.02});
    if(k<.6){A.pos.z=10.4;aP=mix(KA,GUARD,ez(k/.6));zP=STAND}
    else if(k<1.6){const u=k-.6;A.pos.z=lerp(10.4,2.6,u*u*(1.6-.6*u));aP=run(mix(GUARD,OVER,ez((u-.6)/.35)),k*15);zP=mix(STAND,one,ez((u-.75)/.25))}
    else if(k<2.4){A.pos.z=2.6;aP=Object.assign(mix(OVER,BIND,eo((k-1.6)/.1)),{ra:BIND.ra+Math.sin(k*41)*.04});zP=one;if(Math.random()<dt*25)burst(clashAt(),{n:4,sp:5,up:1.2})}
    else{const u=clamp((k-2.4)/.55);A.pos.z=lerp(2.6,7.2,eo(u));A.pos.y=k<2.95?Math.sin(u*Math.PI)*1.1:0;aP=k<2.95?RECOIL:mix(RECOIL,KA,ez((k-2.95)/.45));
      zP=mix(Object.assign({},one,{la:-1.6,laz:.2}),STAND,ez((k-2.6)/.8))}
    if(once('w',1.4))whoosh();
    if(once('clash',1.6))impact(clashAt(),{stop:.12,slow:.4,flash:.7,fc:'#fff2d0',ring:0xffd890,ring2:0x9a40ff,n:140,sp:10,up:3,sc:0xffe0a0,shake:1.3,flinch:.9,boom:1.1,clang:true});
    if(once('push',2.4))impact(new V3(0,1.5,1.9),{stop:.08,flash:.6,fc:'#9a40ff',ring2:0x9a40ff,n:120,sp:9,shake:1.2,flinch:.8,boom:1});
    if(once('land',2.95))impact(new V3(0,.2,7.2),{ring:0x8a7a70,n:40,sp:5,sc:0xffa060,shake:.6,flinch:.4,thud:true});break}
  case 'tbind':{
    A.pos.z=k<2.7?7.2:lerp(7.2,8.6,eo((k-2.7)/.4));Z.pos.z=k<2.7?lerp(0,5.05,ez(k/.95)):lerp(5.05,A.pos.z-2.4,ez((k-2.7)/.6));
    const sink=ez((k-1)/1.6),lockA=Object.assign({},BLOCK,{rl:-1.25,ll:.6,rk:1.4,lk:1.2,y:-.45-sink*.3,lean:-.05-sink*.2,ra:BLOCK.ra+Math.sin(k*43)*.04});
    aP=k<.9?mix(KA,lockA,ez(k/.9)):k<2.7?lockA:mix(RECOIL,CROUCH,ez((k-2.9)/.4));
    zP=k<.8?run(GUARD,k*9,.5):k<1?mix(OVER,BIND,eo((k-.8)/.2)):k<2.7?Object.assign({},BIND,{lean:.4+sink*.15,ra:BIND.ra+Math.cos(k*37)*.03}):mix(BIND,GUARD,ez((k-2.7)/.5));
    E.aura=.14;
    if(once('lock',1))impact(clashAt(),{stop:.1,flash:.5,fc:'#9a40ff',ring:0x9a40ff,n:110,sp:9,shake:1.1,flinch:.8,boom:.9,clang:true});
    if(k>1&&k<2.7){E.crack=ez((k-1)/1.4);if(Math.random()<dt*30)burst(clashAt(),{n:4,sp:5,up:1.2})}
    if(once('shove',2.7))impact(new V3(0,1.2,7),{flash:.4,fc:'#9a40ff',ring:0x9a40ff,n:70,sp:8,shake:.9,flinch:.6,boom:.7});break}
  case 'tflurry':{
    const D=.5,i=Math.min(5,Math.floor(k/D)),u=k<6*D?(k%D)/D:1;A.pos.x=Math.sin(k*.9)*.3;A.pos.z=8.6+Math.min(6,i+(k<6*D?ez((u-.5)/.4):1))*.3;Z.pos.x=-A.pos.x;Z.pos.z=A.pos.z-2.4;E.aura=.14;
    if(k<6*D){zP=swing(u,i%2?'side':'over');const d=defend(u);aP=Object.assign(d,{lean:d.lean-i*.05,y:-i*.05});if(once('s'+i,i*D+.15))whoosh();
      if(once('h'+i,i*D+.45*D))impact(clashAt(),{stop:.05,flash:.2+i*.04,fc:'#9a40ff',n:60+i*12,sp:9,up:2,shake:.5+i*.1,flinch:.3,boom:.3+i*.06,clang:true})}
    else{zP=GUARD;aP=mix(RECOIL,CROUCH,.5)}break}
  case 'tthrow':{
    Z.pos.z=lerp(8.2,8.8,ez(k));A.pos.x=0;
    zP=k<.38?mix(GUARD,OVER,ez(k/.38)):k<.46?mix(OVER,SLASH,eo((k-.38)/.08)):k<1.2?SLASH:mix(SLASH,STAND,ez((k-1.2)/.6));if(once('w',.3))whoosh();
    if(k<.46){aP=mix(mix(RECOIL,CROUCH,.5),BLOCK,ez(k/.4)*.6);A.pos.z=10.4}
    else{const u=clamp((k-.46)/.8);A.pos.z=lerp(10.4,11,eo(u));A.pos.y=Math.sin(u*Math.PI)*.7;aP=k<1.26?Object.assign({},RECOIL,{lean:-.35-u*1.1}):BACK}
    if(once('slam',.46))impact(clashAt(),{stop:.12,slow:.5,flash:.9,fc:'#9a40ff',ring:0x9a40ff,n:180,sp:11,up:3,shake:1.7,flinch:1,boom:1.4,clang:true});
    if(once('ground',1.26))impact(new V3(0,.2,11),{ring:0x8a7a70,n:60,sp:6,sc:0xffa060,shake:1,flinch:1,thud:true});break}
  case 'tdown':{A.pos.z=11;const r=ez((k-1.2)/2.5);aP=Object.assign({},BACK,{lean:-1.45+r*.55,y:.14-r*.1,ra:.9-r*.4,la:.7+r*.3,head:-.1+r*.3});
    Z.pos.z=lerp(8.8,9.3,ez(k/1.5));zP=mix(STAND,Object.assign({},POINT,{ra:-.95,head:.35}),ez(k/2));E.aura=.22;break}
  case 'tpray':{A.pos.z=11;aP=mix(Object.assign({},BACK,{lean:-.9,y:.02}),Object.assign({},KA,{ra:-2.9,raz:-.2,lean:-.12,head:-.35}),ez(k));
    Z.pos.z=9.3;zP=mix(Object.assign({},POINT,{ra:-.95,head:.35}),OVER,ez((k-.6)/1.2));E.aura=.22;E.charge=clamp((k-.8)/2)*.5;E.holy=clamp((k-.8)/2)*.25;if(once('call',1))chime();break}
  case 'tbeam':{A.pos.z=11;Z.pos.z=lerp(9.3,7,ez(k/.6));zP=mix(OVER,CAST,ez(k/.5));
    const press=ez((k-.6)/2.4),saved=k>3.1;aP=Object.assign({},KA,{ra:-1.57,la:-1.2,laz:.35,lean:saved?.1:-.1-press*.3,head:-.2,y:KA.y-(saved?0:press*.08)});
    E.beamU=!saved?lerp(.45,.88,press)+Math.sin(k*23)*.012:lerp(.88,.02,Math.pow(clamp((k-3.1)/1.4),1.8));E.beam=k>=.6?1:0;E.aura=.14;
    E.charge=saved?1:clamp((k-.1)/.5)*.3;E.holy=saved?1:.25;E.shake=Math.max(E.shake,k>.6?(saved?.6:.3+press*.3):0);
    if(k>.6&&once('hum'+Math.floor(k*4),k))C.blip(saved?220:110,saved?230:112,.3,'sawtooth',.03);
    if(once('fire',.6))impact(new V3(0,2,A.pos.z-2),{flash:.7,fc:'#9a40ff',n:60,sp:8,shake:1,flinch:.7,boom:1});
    if(once('light',3.1)){flash('#fffbe8',1);C.blip(95,28,1,'sawtooth',.1);chime();ring(A.pos,0xffd890,{s:18,T:1})}break}
  case 'tpierce':{A.pos.z=11;const u=clamp(k/.85);
    if(k<.85){Z.pos.z=lerp(7,4,eo(u));Z.pos.y=Math.sin(u*Math.PI)*.9;zP=RECOIL}else{Z.pos.z=4;zP=mix(RECOIL,KZ,ez((k-.85)/.3))}
    aP=Object.assign({},KA,{ra:-1.57+ez((k-.6)/.8)*1.1,la:-.4,head:-.1});E.beam=Math.max(0,1-k/.35);E.beamU=0;E.charge=Math.max(0,1-k);E.holy=Math.max(.3,1-k*.5);Z.hot=Math.min(.65,k*1.1);
    if(once('pierce',0))impact(new V3(0,2.2,7),{stop:.1,flash:1,fc:'#ffffff',ring:0xffd890,ring2:0x9a40ff,n:240,sp:12,up:3,sc:0xffe0a0,sc2:0x9a40ff,shake:2.2,flinch:1,boom:1.7});
    if(once('land',.85))impact(new V3(0,.7,4),{ring:0x8a7a70,n:50,sp:5,sc:0xffa060,shake:.9,flinch:.4,thud:true});break}
  case 'twound':Z.pos.z=4;A.pos.z=11;zP=Object.assign({},KZ,{head:KZ.head+.12});Z.hot=.5+Math.sin(k*5)*.1;E.holy=.3*(1-ez(k/3));aP=Object.assign({},KA,{ra:-.5,la:-.3,lean:.3,head:.3});break;
  case 'trift':{A.pos.z=11;const o=ez(k/.8),cl=ez((k-2.8)/.3);E.riftS=o*(1-cl);
    if(once('open',.1)){C.blip(90,30,.6,'sawtooth',.08);flash('#a040ff',.3)}
    zP=k<.6?KZ:k<1.2?mix(KZ,STAND,ez((k-.6)/.6)):run(STAND,-k*6,.4);
    Z.pos.z=k>1.2?lerp(4,fx.rift.position.z+.1,ez((k-1.2)/1.3)):4;Z.fade=ez((k-2.05)/.6);Z.hot=Math.max(0,.5-k*.2);
    const reach=ez((k-1.4)/.8),slump=ez((k-2.6)/.6);aP=Object.assign({},KA,{ra:-.5-reach*1.1*(1-slump),la:-.3-reach*.9*(1-slump),lean:.3-reach*.2+slump*.25,head:.3-reach*.5+slump*.5});
    if(once('close',2.8))impact(new V3(0,3.2,fx.rift.position.z),{flash:.9,fc:'#b060ff',ring:0xa040ff,ry:.7,n:190,sp:10,up:2,sc:0xa040ff,sc2:0xff3a8a,shake:1.4,flinch:1,boom:1.4});break}
  case 'tafter':{A.pos.z=11;Z.fade=1;const u=s.text?ez(k/2.5):1;aP=Object.assign({},KA,{ra:-.5,la:-.3,lean:.3-u*.15,head:.3-u*.4});break}
  }
  /* each faces the other */
  Z.yaw=Math.atan2(A.pos.x-Z.pos.x,A.pos.z-Z.pos.z);
  const want=Math.atan2(Z.pos.x-A.pos.x,Z.pos.z-A.pos.z);
  A.yaw=want;
  /* Obsidnia's jaw moves with his lines */
  if(s.who===OBS&&k>.2&&k<shotLen(s)-.5)zj=Math.max(0,Math.sin(k*13)*Math.sin(k*4.1+1))*.32;
  if(s.act!=='tpierce'&&s.act!=='twound'&&s.act!=='trift')Z.hot=Math.max(0,Z.hot-dt*.3);
  return {zP,aP,zj};
}
/* where the blades meet: between his sword hand and Taredesiba's */
function clashAt(){const a=wp(Z.hr,new V3()),b=wp(A.hr,new V3());return a.lerp(b,.55).setY(Math.max(1,(a.y+b.y)/2))}

function film(dt){
  let rdt=dt;if(E.stop>0){E.stop-=dt;rdt=0}else if(E.slow>0){E.slow-=dt;rdt=dt*.35}
  const s=SHOTS[E.i],L=shotLen(s);E.k+=rdt;
  if(E.k>=L){if(E.i+1<SHOTS.length){next();return film(0)}else{toBook();return}}
  const k=E.k,first=E.first;E.first=false;
  const {zP,aP,zj}=act(s,k,rdt);
  apply(Z,zP,zj);apply(A,aP);
  /* Obsidnia: burned by the light, then gone through the rift */
  for(const m of Z.mats){if(m.userData.e0)m.emissive.copy(m.userData.e0).lerp(new THREE.Color(0xffa040),Z.hot*.55);m.transparent=Z.fade>0||m.userData.t0;m.opacity=m.userData.o0*(1-Z.fade);m.depthWrite=Z.fade<.5}
  Z.root.visible=Z.fade<.99;Z.model.traverse(o=>{if(o.userData.blade)o.visible=Z.fade<.4});
  fx.zL.position.set(Z.pos.x,3.6,Z.pos.z-1.2);fx.zL.intensity=(1-Z.fade)*(3+Z.hot*24);fx.aL.position.set(A.pos.x,2.6,A.pos.z+1);fx.aL.intensity=1.6+E.charge*16;
  fx.aura.position.set(Z.pos.x,Z.pos.y+1.6,Z.pos.z);fx.aura.scale.setScalar(5.5);fx.aura.material.opacity+=((E.aura||0)*(1-Z.fade)-fx.aura.material.opacity)*Math.min(1,dt*6);
  fx.aGlow.position.set(A.pos.x,A.pos.y+1.2,A.pos.z);fx.aGlow.scale.setScalar(3+E.charge*3);fx.aGlow.material.opacity=.15+E.charge*.5;
  /* the ward of light around Taredesiba */
  E.wardF=Math.max(0,(E.wardF||0)-rdt*2.2);const wo=E.ward;fx.ward.position.copy(chest(A));fx.ward.scale.setScalar(3.3*(1+E.wardF*.12+Math.sin(E.t*7)*.015));
  fx.ward.material.opacity=Math.min(1,wo*.75+E.wardF*.6);fx.ward.visible=wo>0||E.wardF>0;
  /* bolts: out of his off hand, along an arc, broken on the ward (the third goes through) */
  for(const B of fx.bolts){B.t+=rdt;if(!B.m){B.m=add(new THREE.Sprite(new THREE.SpriteMaterial({map:fx.glowT,color:0xb060ff,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})));B.m.scale.setScalar(1.1)}
    const u=clamp(B.t/B.T),to=chest(A).add(new V3(0,0,-.9)),p=B.a.clone().lerp(to,u);p.y+=Math.sin(u*Math.PI)*.6;p.x+=Math.sin(u*Math.PI)*(B.i-1)*.6;B.m.position.copy(p);
    if(Math.random()<.8)burst(p,{n:1,sp:.6,up:.2,c1:0x9a40ff,c2:0xd090ff,life:.35,g:0});
    if(u>=1){S.remove(B.m);B.done=true;if(B.i<2){E.wardF=1;impact(to,{stop:.06,flash:.45,fc:'#9a40ff',ring2:0xffd890,n:90,sp:9,up:2,shake:.8,flinch:.5,boom:.6})}}}
  fx.bolts=fx.bolts.filter(b=>!b.done);
  /* the beams: dark from his hand, light from Taredesiba's, pushing at a knot between them */
  if(E.beam>0){const a=wp(Z.hl,new V3()),b=wp(A.hr,new V3()).add(new V3(0,.3,-.4)),kn=a.clone().lerp(b,E.beamU),w=E.beam*(1+Math.sin(E.t*40)*.12);
    beamSet(fx.bZ,a,kn);beamSet(fx.bZc,a,kn);beamSet(fx.bA,b,kn);beamSet(fx.bAc,b,kn);for(const m of [fx.bZ,fx.bZc,fx.bA,fx.bAc])m.scale.x=m.scale.z=w;
    fx.knot.visible=true;fx.knot.position.copy(kn);fx.knot.scale.setScalar(2.4+Math.sin(E.t*31)*.5);fx.knot.material.color.setHSL(E.beamU>.6?.78:.13,.8,.75);if(Math.random()<.7)burst(kn,{n:3,sp:6,up:1,c1:0x9a40ff,c2:0xffd890,life:.4})}
  else{for(const m of [fx.bZ,fx.bZc,fx.bA,fx.bAc])m.visible=false;fx.knot.visible=false}
  /* the shaft of light that answers him */
  fx.holy.position.set(A.pos.x,0,A.pos.z);fx.holy.material.opacity+=(E.holy*.28-fx.holy.material.opacity)*Math.min(1,dt*5);fx.holy.visible=fx.holy.material.opacity>.005;
  fx.holyL.position.set(A.pos.x,9,A.pos.z);fx.holyL.intensity=E.holy*26;
  /* the rift */
  {const R=fx.rift,sc=E.riftS;R.visible=sc>.002;R.scale.set(Math.max(.001,sc*3.2*(1+Math.sin(E.t*9)*.03)),Math.max(.001,sc*5),1);R.children[1].rotation.z+=dt*1.6;R.children[0].material.opacity=sc;fx.riftL.intensity=sc*30}
  /* cracks under the bind */
  fx.cracks.forEach((c,i)=>{c.position.x=A.pos.x;c.position.z=7.2;c.scale.y=Math.max(.001,clamp(E.crack*1.1-i*.05));c.material.opacity=.85*E.crack;c.visible=E.crack>.01});
  /* sparks, rings, embers, flags */
  {const Pp=fx.P,a=Pp.pts.geometry.attributes.position.array,cl=Pp.pts.geometry.attributes.color.array;
    for(let i=0;i<Pp.N;i++){if(Pp.l[i]<=0)continue;Pp.l[i]-=dt;if(Pp.l[i]<=0){a[i*3+1]=-999;continue}const d=rdt;Pp.v[i*3+1]-=9*d;a[i*3]+=Pp.v[i*3]*d;a[i*3+1]=Math.max(.05,a[i*3+1]+Pp.v[i*3+1]*d);a[i*3+2]+=Pp.v[i*3+2]*d;
      const f=Pp.l[i]/Pp.l0[i];cl[i*3]=Pp.c[i*3]*f;cl[i*3+1]=Pp.c[i*3+1]*f;cl[i*3+2]=Pp.c[i*3+2]*f}
    Pp.pts.geometry.attributes.position.needsUpdate=Pp.pts.geometry.attributes.color.needsUpdate=true}
  for(const r of fx.rings){if(r.t>=r.T){r.m.visible=false;continue}r.t+=rdt;const u=r.t/r.T;r.m.scale.setScalar(.3+eo(u)*r.s);r.m.material.opacity=.8*(1-u)}
  {const p=fx.embers,a=p.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+dt*p.userData.sp[i];if(y>9)y=0;a.setY(i,y)}a.needsUpdate=true}
  for(const f of flags){const a=f.geometry.attributes.position,b=f.userData.b;for(let i=0;i<a.count;i++){const x=b[i*3];a.setZ(i,Math.sin(x*1.6-E.t*3+f.userData.ph)*.18*x/2.4)}a.needsUpdate=true}
  fx.groundM.emissiveIntensity=.8+Math.sin(E.t*1.7)*.12;fx.fissM.opacity=.7+Math.sin(E.t*2.3)*.15;
  /* the hosts watch the fight, and flinch from the blows */
  {const fl=E.flinchQ.length?Math.max(...E.flinchQ):0;E.flinchQ.length=0;const cx=(Z.pos.x+A.pos.x)/2,cz=(Z.pos.z+A.pos.z)/2;
    for(const h of hosts){if(fl)h.fl=Math.max(h.fl,fl*(.6+Math.random()*.4));h.fl=Math.max(0,h.fl-dt*1.6);
      const yaw=Math.atan2(cx-h.x,cz-h.z),o=h.u?h.u.root:h.F.root;o.rotation.y+=(yaw-o.rotation.y)*Math.min(1,dt*2);o.rotation.x=-h.fl*.35+Math.sin(E.t*1.3+h.ph)*.02;
      if(h.u){const r=h.u.rig;r.leftArm.o.rotation.x=-h.fl*.9;r.rightArm.o.rotation.x=-.2-h.fl*.4}
      else if(h.F.J.tail)h.F.J.tail.o.rotation.y=h.F.J.tail.q0.y+Math.sin(E.t*1.2+h.ph)*.25}}
  /* the camera */
  {const [p0,p1,tg]=s.shot,u=ez(k/L),p=new V3(...p0).lerp(new V3(...p1),u);
    const T=Array.isArray(tg)?new V3(...tg):tg==='zark'?wp(Z.J.head?.o,new V3()).add(new V3(0,.18,0)):tg==='arch'?wp(A.J.head?.o,new V3()).add(new V3(0,.08,0)):new V3((Z.pos.x+A.pos.x)/2,2.2,(Z.pos.z+A.pos.z)/2);
    if(first)E.look.copy(T);else E.look.lerp(T,1-Math.exp(-dt*5));
    E.shake=Math.max(0,E.shake-dt*2.2);const sh=E.shake*.07;cam.position.set(p.x+(Math.random()-.5)*sh,p.y+(Math.random()-.5)*sh,p.z);cam.lookAt(E.look)}
  /* the words, and the fades */
  {const sub=$('#enSub'),on=!!s.text&&k>.25&&k<L-.3;if(on&&E.lineFor!==E.i){E.lineFor=E.i;$('#enWho').textContent=s.who;$('#enWho').style.color=WHO[s.who]||'#fff';$('#enLine').textContent=s.text}sub.classList.toggle('on',on);
    $('#enTitle').classList.toggle('on',!!s.title&&k>.9&&k<L-1.1)}
  E.flA=Math.max(0,(E.flA||0)-dt*2.6);$('#enFl').style.opacity=E.flA;
  const bl=E.i===0&&k<1.2?1-k/1.2:s.end&&k>L-1.4?(k-(L-1.4))/1.4:0;$('#enBl').style.opacity=bl;
  C.renderer.render(S,cam);
}
function next(){E.i++;E.k=0;E.first=true;E.fired=new Set();fx.bolts.forEach(b=>b.m&&S.remove(b.m));fx.bolts=[];E.stop=E.slow=0}

/* ---------------- the ending book, with Obsidnia's head beside it ---------------- */
const HS=new THREE.Scene(),hcam=new THREE.PerspectiveCamera(30,4/3,.05,60);let H=null;
function buildBook(){const K=BOOKS[E.kind]||BOOKS.obsidnia;if(H&&H.kind===K.id)return;
  if(H){HS.clear();H=null}
  {const [c,g]=C.cvs(320,240);g.fillStyle='#000';g.fillRect(0,0,320,240);let r=g.createRadialGradient(64,104,4,64,110,170);r.addColorStop(0,K.glow[0]);r.addColorStop(.35,K.glow[1]);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,320,240);
    r=g.createRadialGradient(220,130,10,220,130,180);r.addColorStop(0,'rgba(90,50,30,.45)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,320,240);HS.background?.dispose?.();HS.background=C.tex(c)}
  HS.add(new THREE.HemisphereLight(0x8070b0,0x100818,1));
  const key=new THREE.DirectionalLight(0xffe8d0,2.2);key.position.set(5,3,6);HS.add(key);
  const rimA=new THREE.DirectionalLight(K.rim[0],3);rimA.position.set(-5,2,-4);HS.add(rimA);const rimB=new THREE.DirectionalLight(K.rim[1],2);rimB.position.set(4,4,-5);HS.add(rimB);
  H=figure(K.id,4.4);if(!H)return;H.kind=K.id;H.root.position.set(0,0,0);H.yaw=.5;HS.add(H.root);
  H.model.traverse(o=>{if(o.userData.blade)o.visible=false});
  const R=C.mulberry(5),N=90,pos=new Float32Array(N*3),sp=[];for(let i=0;i<N;i++){pos.set([(R()-.5)*5,R()*5,(R()-.5)*3-1],i*3);sp.push(.15+R()*.4)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  H.emb=new THREE.Points(g,new THREE.PointsMaterial({map:spr([[0,'#fff'],[.3,K.emb],[1,'rgba(0,0,0,0)']],32),size:.06,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));H.emb.userData.sp=sp;HS.add(H.emb);
}
function bookFrame(dt){
  if(!H){C.renderer.setClearColor(0,1);C.renderer.clear();return}
  const t=E.t,lk=E.look2+=((E.spread*.25)-E.look2)*Math.min(1,dt*1.5);
  apply(H,P({head:-.05+Math.sin(t*.9)*.03,ra:-.1,la:-.1}),Math.max(0,Math.sin(t*.6))*.05);
  H.root.rotation.y=.55+Math.sin(t*.3)*.06+lk;H.root.position.y=Math.sin(t*1.2)*.02;H.root.updateMatrixWorld(true);
  const hp=wp(H.J.head?.o,new V3());
  hcam.position.set(hp.x+1.3,hp.y+.55,hp.z+6.4);hcam.lookAt(hp.x+1.3,hp.y+.35,hp.z);
  {const a=H.emb.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+dt*H.emb.userData.sp[i];if(y>5)y=0;a.setY(i,y)}a.needsUpdate=true;H.emb.position.set(hp.x,hp.y-2.6,hp.z)}
  C.renderer.render(HS,hcam);
  if(E.out>0){E.out+=dt;$('#enBl').style.opacity=clamp(E.out/1.2);if(E.out>1.3){end();return}}
  else $('#enBl').style.opacity=1-clamp(E.bt/1.2);
  E.bt+=dt;
}
function showSpread(){$('#bkL').innerHTML=page(E.spread*2);$('#bkR').innerHTML=page(E.spread*2+1);
  const last=E.spread*2+2>=E.pages.length;$('#bkNext').textContent=last?'Enter · Close the book':'Enter · Turn the page';$('#bkEsc').hidden=last}
function turn(){
  if(E.turning)return;
  if(E.spread*2+2>=E.pages.length){C.sfx.ok();E.out=.001;return}
  E.turning=true;const n=E.spread+1,leaf=$('#bkLeaf');
  $('#bkF').innerHTML=page(E.spread*2+1);$('#bkB').innerHTML=page(n*2);$('#bkR').innerHTML=page(n*2+1);
  leaf.className='bkleaf on';void leaf.offsetWidth;leaf.classList.add('turn');C.blip(240,520,.25,'triangle',.03);C.blip(180,90,.3,'sawtooth',.012,.1);
  setTimeout(()=>{E.spread=n;showSpread();leaf.className='bkleaf';E.turning=false},860)}
function toBook(){
  const K=BOOKS[E.kind]||BOOKS.obsidnia;E.pages=K.pages;$('#enBook .enname').innerHTML=`<span class="gold">${K.name}</span><small>${K.sub}</small>`;
  E.phase='book';E.bt=0;E.out=0;E.spread=0;E.look2=0;E.turning=false;buildBook();showSpread();
  $('#enFilm').style.display='none';$('#enSub').classList.remove('on');$('#enTitle').classList.remove('on');$('#enFl').style.opacity=0;
  const b=$('#enBook');b.className='on';requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('show')));
  C.blip(196,392,1.2,'triangle',.05);
}
function end(){if(E.phase==='done')return;E.phase='done';$('#enBook').className='';$('#enBl').style.opacity=0;const d=E.done;E.done=null;if(d)d()}

/* ---------------- the Tyro brothers' endings ----------------
   Each brother who finishes his campaign gets a film of his own (FILMS: its stages, its cast and its shots), then the
   book, with his head beside it (BOOKS). They play on their own scene, apart from Obsidnia's.
   - Tyromairon: The Fall of Obra-Spira, the Oilkoumene nightmare from NOSTRAVECTOR Remastered (?ending=oilkoumene
     there), line for line, rebuilt in this game's look: the throne of the Oilkoumene Empire, the night it was lost.
     It stops before the nightmare's last shot, which speaks to that game's dreamer.
   - Tyrotaronus: he leaves his brothers, rules the Andromeda Galaxy, holding his arms out over it, then sits
     in exile on Tamez, in the Milky Way, until an astronaut (NOSTRAVECTOR's) climbs up to him in 2127 AD.
   - Tyronihlus: in battle against the Order of Archamus, he cuts down its troopers and one of its acolytes, and swears
     to find Archamus and kill him. */
const TYM='TYROMAIRON',TYN='TYRONIHLUS',TYT='TYROTARONUS',HEL='HELIODOR';
Object.assign(WHO,{[TYM]:'#ff6a78',[TYN]:'#2affe0',[TYT]:'#d8f4ff',[HEL]:'#ffb060'});
const F2={D:null,i:-1,k:0,set:null,fired:new Set(),look:new V3(),P:null};
let GLOW2=null;const glowT=()=>GLOW2||(GLOW2=spr([[0,'#fff'],[.3,'rgba(255,255,255,.6)'],[1,'rgba(255,255,255,0)']]));
const glowS=(c,s,o=.8)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT(),color:c,blending:THREE.AdditiveBlending,depthWrite:false,opacity:o}));m.scale.setScalar(s);return m};
const PH=(c,o={})=>new THREE.MeshPhongMaterial(Object.assign({color:c},o)),LB=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c},o));
function starsP(n,r,seed,size=1.6,col=0xd8d0ff){const R=C.mulberry(seed),pos=new Float32Array(n*3);for(let i=0;i<n;i++){const u=R()*.96+.04,th=R()*6.283,q=Math.sqrt(1-u*u);pos.set([Math.cos(th)*q*r,u*r,Math.sin(th)*q*r],i*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));return new THREE.Points(g,new THREE.PointsMaterial({size,sizeAttenuation:false,color:col,fog:false,transparent:true,depthWrite:false}))}
/* a spiral galaxy, as a texture: a bright core and two arms */
function galaxyTex(seed,core='rgba(255,240,220,1)',arm=[200,170,255]){const R=C.mulberry(seed),[c,g]=C.cvs(256,256),w=256;
  const r=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);r.addColorStop(0,core);r.addColorStop(.12,`rgba(${arm},.8)`);r.addColorStop(.5,`rgba(${arm.map(v=>v*.5|0)},.22)`);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,w,w);
  g.globalCompositeOperation='lighter';for(let a=0;a<2;a++)for(let i=0;i<1400;i++){const t=i/1400,an=a*Math.PI+t*9,rr=8+t*w*.44,x=w/2+Math.cos(an)*rr+(R()-.5)*16*t,y=w/2+Math.sin(an)*rr+(R()-.5)*16*t;
    g.fillStyle=`rgba(${arm[0]+R()*40|0},${arm[1]+R()*40|0},255,${.55*(1-t)})`;g.fillRect(x,y,2,2)}return C.tex(c)}
function skyTex(stops){const [c,g]=C.cvs(16,256),gr=g.createLinearGradient(0,0,0,256);stops.forEach(([o,col])=>gr.addColorStop(o,col));g.fillStyle=gr;g.fillRect(0,0,16,256);return C.tex(c)}
const skyDome=(t,r=300)=>new THREE.Mesh(new THREE.SphereGeometry(r,32,24),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));
function grainTex(rgb,seed,n=22,rep=30){const R=C.mulberry(seed),[c,g]=C.cvs(128,128),im=g.createImageData(128,128);for(let i=0;i<128*128;i++){const v=R()*n-n/2,j=i*4;im.data[j]=rgb[0]+v;im.data[j+1]=rgb[1]+v;im.data[j+2]=rgb[2]+v;im.data[j+3]=255}g.putImageData(im,0,0);
  const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
/* sparks for these films: the same as Obsidnia's, on each film's own scene */
function mkP(S){const N=500,pp=new Float32Array(N*3).fill(-999),pc=new Float32Array(N*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pp,3));g.setAttribute('color',new THREE.BufferAttribute(pc,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({map:spr([[0,'#fff'],[.35,'rgba(255,255,255,.7)'],[1,'rgba(255,255,255,0)']],32),size:.2,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));pts.frustumCulled=false;S.add(pts);
  return {pts,v:new Float32Array(N*3),l:new Float32Array(N),l0:new Float32Array(N),c:new Float32Array(N*3),i:0,N}}
function stepP(Pp,dt){const a=Pp.pts.geometry.attributes.position.array,cl=Pp.pts.geometry.attributes.color.array;
  for(let i=0;i<Pp.N;i++){if(Pp.l[i]<=0)continue;Pp.l[i]-=dt;if(Pp.l[i]<=0){a[i*3+1]=-999;continue}Pp.v[i*3+1]-=9*dt;a[i*3]+=Pp.v[i*3]*dt;a[i*3+1]=Math.max(.05,a[i*3+1]+Pp.v[i*3+1]*dt);a[i*3+2]+=Pp.v[i*3+2]*dt;
    const f=Pp.l[i]/Pp.l0[i];cl[i*3]=Pp.c[i*3]*f;cl[i*3+1]=Pp.c[i*3+1]*f;cl[i*3+2]=Pp.c[i*3+2]*f}
  Pp.pts.geometry.attributes.position.needsUpdate=Pp.pts.geometry.attributes.color.needsUpdate=true}
const spark2=(p,o={})=>{const k=fx.P;fx.P=F2.P;burst(p,o);fx.P=k};
/* poses for these films */
const SIT=P({rl:-1.45,ll:-1.4,lean:.22,head:.42,ra:-.75,la:-.7,raz:-.1,laz:-.1}),
  SPREAD=P({ra:-1.25,la:-1.25,raz:.55,laz:.55,lean:.18,head:.25}),
  RAISE=P({ra:-2.95,raz:.05,la:-.35,laz:.2,head:-.18,rl:-.15,ll:.1});
const kneelOf=F=>F.J.rk?KA:KZ;
/* put an actor in the shot this frame: where, facing which way (or towards [x,z]), in what pose */
function put(F,x,y,z,face,p,jaw=0,sc=1){if(!F)return;F.root.visible=true;F.pos.set(x,y,z);F.yaw=Array.isArray(face)?Math.atan2(face[0]-x,face[1]-z):face;F.root.scale.setScalar(sc);apply(F,p||STAND,jaw)}
const talk=(s,who,k)=>s.who===who&&k>.2&&k<shotLen2(s)-.5?Math.max(0,Math.sin(k*13)*Math.sin(k*4.1+1))*.3:0;
/* a trooper of this game, for the films: run, strike, fall */
function grunt2(D,hex,officer){const u=window.OBB?.mkGrunt?.(hex,officer);if(!u)return null;u.root.rotation.order='YXZ';D.S.add(u.root);return u}
function gruntPose(u,x,z,face,{run=0,ph=0,strike=0,fall=0,y=0}={}){if(!u)return;u.root.visible=true;u.root.position.set(x,y+(fall>0?-.05*fall:0),z);u.root.rotation.set(-fall*1.5,face,0);
  const s=Math.sin(ph)*run,r=u.rig;r.leftLeg.o.rotation.x=s*.9;r.rightLeg.o.rotation.x=-s*.9;r.leftArm.o.rotation.x=-s*.6;r.rightArm.o.rotation.x=lerp(s*.6-.2,-1.6,strike)}
/* the astronaut who finds Tyrotaronus: NOSTRAVECTOR's own astronaut (models/astronaut.js, its human_astronaut.glb).
   Its parts are loose, as in NOSTRAVECTOR, which hangs the arms and legs on pivots at the shoulders and hips: so here */
function astronaut(){const m=C.MODELS.astronaut;if(!m)return null;
  const g=new THREE.Group(),md=m.root.clone(true),k=1.85/4.4;md.scale.multiplyScalar(k);md.position.multiplyScalar(k);g.add(md);g.updateMatrixWorld(true);
  const nodes=[...md.children],piv=(x,y,z)=>{const p=new THREE.Group();p.position.set(x,y,z);md.add(p);return p};
  const L={ra:piv(-.27,1.34,0),la:piv(.27,1.34,0),rl:piv(-.12,.84,0),ll:piv(.12,.84,0)};g.updateMatrixWorld(true);
  const ARM=/(upper arm|forearm|sleeve fold|elbow pad|wrist seal|mitten|thumb|glove seam)/,LEG=/(thigh|shin|leg fold|knee|boot|ankle)/;
  for(const o of nodes){const n=(o.name||'').replace(/_/g,' ').toLowerCase(),side=n.startsWith('right')?'r':n.startsWith('left')?'l':null;
    if(/^wrist (computer|screen|indicator)/.test(n))L.ra.attach(o);else if(side&&ARM.test(n))(side==='r'?L.ra:L.la).attach(o);else if(side&&LEG.test(n))(side==='r'?L.rl:L.ll).attach(o)}
  return {root:g,L}}
/* ---- the films ---- */
const FILMS={};
/* Tyromairon: The Fall of Obra-Spira */
FILMS.tyromairon={need:['tyromairon','tyronihlus','tyrotaronus'],
  build(D){const S=D.S;D.sets={};D.looks={};
    for(const fall of [false,true]){const G=new THREE.Group(),n=fall?'spiraFall':'spira';D.sets[n]=G;S.add(G);
      const L=fall?{fog:0x2a0c14,dens:.022,bg:0x12040a,ground:0x1a0c12,hemi:0x8a3a5a,rim:0xff5a3a,key:0xffc0a0,gl:0xff6a3a}:{fog:0x120a26,dens:.02,bg:0x05030e,ground:0x15122a,hemi:0x5a4aa0,rim:0x6fffb8,key:0xd8d0ff,gl:0x6fffb8};
      D.looks[n]={bg:new THREE.Color(L.bg),fog:new THREE.FogExp2(L.fog,L.dens)};
      G.add(new THREE.HemisphereLight(L.hemi,L.ground,1.1));const key=new THREE.DirectionalLight(L.key,1.6);key.position.set(6,12,8);G.add(key);const rim=new THREE.DirectionalLight(L.rim,1.4);rim.position.set(-6,6,-14);G.add(rim);
      const gl=new THREE.PointLight(L.gl,2.4,26,1.3);gl.position.set(0,4,-14);G.add(gl);
      const glass=PH(0x0c0a16,{specular:0x6a6a9a,shininess:90}),silver=PH(0xa8b8bd,{specular:0xffffff,shininess:60}),glow=new THREE.MeshBasicMaterial({color:L.gl});
      const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,220),LB(L.ground));gr.rotation.x=-Math.PI/2;G.add(gr);
      /* Cyrannus, filling the sky, and the stars */
      const sky=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshBasicMaterial({map:galaxyTex(29),transparent:true,fog:false,depthWrite:false,blending:THREE.AdditiveBlending,opacity:fall?.45:1}));sky.position.set(10,55,-95);sky.rotation.z=.4;G.add(sky);
      G.add(starsP(900,200,31,1.4));
      /* the black glass spires, twisting as they climb; on the night it falls some of them lean, broken */
      for(let i=0;i<18;i++){const a=i/18*Math.PI*2+.2,r=22+(i%3)*9,hh=16+(i*37%5)*7,g=new THREE.CylinderGeometry(.2,2.2,hh,5,6),v=g.attributes.position;
        for(let k=0;k<v.count;k++){const y=v.getY(k)/hh+.5,tw=y*2.4,x=v.getX(k),z=v.getZ(k);v.setXYZ(k,x*Math.cos(tw)-z*Math.sin(tw),v.getY(k),x*Math.sin(tw)+z*Math.cos(tw))}g.computeVertexNormals();
        const sp=new THREE.Mesh(g,glass);sp.position.set(Math.cos(a)*r,hh/2,Math.sin(a)*r-10);const br=fall&&i%3===0;if(br){sp.rotation.z=(i%2?1:-1)*.5;sp.position.y-=hh*.15}G.add(sp);
        const tip=glowS(L.gl,3,.7);tip.position.set(sp.position.x,hh+(br?-hh*.3:0),sp.position.z);G.add(tip)}
      /* the processional, and the throne: a silver dais under a crown of horns */
      const bx=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);G.add(o);return o};
      bx(3.6,.05,26,PH(0x1a1630,{specular:0x5a5a8a,shininess:70}),0,.03,-3);for(const sd of[-1,1])bx(.1,.06,26,glow,sd*1.9,.05,-3);
      for(let k=0;k<3;k++)bx(7-k*1.4,.4,4.6-k*.9,silver,0,.2+k*.4,-14.4-k*.25);
      bx(2.4,4.2,1.2,glass,0,3.2,-15.6);for(let k=-4;k<=4;k++){const hn=new THREE.Mesh(new THREE.ConeGeometry(.18,2.2-Math.abs(k)*.18,6),silver);hn.position.set(k*.32,6.1-Math.abs(k)*.12,-15.7);hn.rotation.z=-k*.16;G.add(hn)}
      const core=glowS(L.gl,2.2,.9);core.position.set(0,3.4,-15);G.add(core);
      for(let z=-12;z<=6;z+=4.5)for(const sd of[-1,1]){const ob=new THREE.Mesh(new THREE.OctahedronGeometry(.55),glass);ob.scale.y=3.2;ob.position.set(sd*4.6,1.8,z);G.add(ob);const g2=glowS(L.gl,1.6,.7);g2.position.set(sd*4.6,.4,z);G.add(g2)}
      /* the night it falls: a world of the empire burning in its sky, and embers */
      if(fall){const pl=new THREE.Mesh(new THREE.SphereGeometry(10,32,24),PH(0x2a0a0a,{emissive:0xff3a0a,emissiveIntensity:.7}));pl.position.set(-30,22,-70);G.add(pl);D.burn=pl;
        const N=260,pos=new Float32Array(N*3);for(let i=0;i<N;i++)pos.set([(Math.random()-.5)*40,Math.random()*16,-Math.random()*30+4],i*3);
        const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.BufferAttribute(pos,3));D.emb=new THREE.Points(eg,new THREE.PointsMaterial({size:.16,color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));G.add(D.emb)}}
    /* the cast: the three brothers and three of their people, kneeling */
    D.A={mair:figure('tyromairon',3.05,true),nihl:figure('tyronihlus',3),taro:figure('tyrotaronus',2.95)};
    for(let i=1;i<=3;i++){const F=figure('tyrotaronus',2.3,true);if(!F)continue;F.mats.forEach(m=>m.color.multiplyScalar(.62));F.model.traverse(o=>{if(o.userData.blade)o.visible=false});D.A['k'+i]=F}
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt){if(D.emb){const a=D.emb.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+dt*1.2;if(y>16)y=0;a.setY(i,y)}a.needsUpdate=true}if(D.burn)D.burn.rotation.y+=dt*.05},
  shots:(()=>{const b1=[[0,4.2,9],[0,3,3],[0,2.6,-12]],b2=[[3.6,1.6,-1.5],[2.8,1.9,-3],[0,1.8,-5.6]],b3=[[-4.2,2.2,-3],[-3.4,2.4,-5.5],[0,2.4,-10]],b4=[[0,1.6,-2],[0,2.4,-4.5],[0,2.6,-9]];
    const seg=(b,i,n)=>[new V3(...b[0]).lerp(new V3(...b[1]),i/n).toArray(),new V3(...b[0]).lerp(new V3(...b[1]),(i+1)/n).toArray(),b[2]];
    return [
    {set:'spira',b:1,dur:6.5,card:{g:'The Cyrannus Galaxy',t:'THE FALL OF OBRA-SPIRA',s:'Obra-Spira · the throne of the Oilkoumene Empire'},cam:[[0,9,26],[0,5.5,13],[0,3,-12]]},
    {set:'spira',b:1,who:TYM,text:'Obra-Spira. The first world we ever took, and the last one anyone will take from us.',cam:seg(b1,0,3)},
    {set:'spira',b:1,who:TYN,text:'The worlds of the Rim have stopped paying, brother. Eleven of them. They say the empire is a debt they no longer owe.',cam:seg(b1,1,3)},
    {set:'spira',b:1,who:TYM,text:'Then remind them. Gently, the first time.',cam:seg(b1,2,3)},
    {set:'spira',b:2,who:TYN,text:'By the law of the Oilkoumene, and the will of its Emperor.',min:4.2,cam:seg(b2,0,2)},
    {set:'spira',b:2,who:TYN,text:'Order is kept.',min:3,cam:seg(b2,1,2)},
    ...['Tyrotaronus. You came all the way from Andromeda to watch?','I came to tell you the scales are tipping, brother. Half of Cyrannus is arming against you.','Then stand with me, and they will tip back.',
      'I do not stand with anyone. Not with you. Not with them. Not with Father.','He forgets which side of the throne he was born on.','I remember exactly. That is why I am leaving.']
      .map((text,i)=>({set:'spira',b:3,bi:i,who:[TYM,TYT,TYM,TYT,TYN,TYT][i],text,min:i===5?4.6:0,cam:seg(b3,i,6),fout:i===5})),
    ...['The Rim is burning, brother. The fleets will be here before morning.','Let it burn, then. An empire is only a promise, and I have broken better ones.','And us? Where do we go?','Into the dark. Empires come and go, Tyronihlus. Debts are forever.']
      .map((text,i)=>({set:'spiraFall',b:4,who:[TYN,TYM,TYN,TYM][i],text,fin:i===0,cam:seg(b4,i,4)})),
    {set:'spiraFall',b:4,dur:5,end:true,cam:[[0,2.4,-4.5],[0,9,6],[0,4,-12]]}]})(),
  act(D,s,k,dt,once){const A=D.A,mz=-13.4;
    if(s.b<=3){/* on the dais and beside it */put(A.mair,0,1.2,mz,0,mix(STAND,P({la:-.4,laz:.3,head:.06}),.6),talk(s,TYM,k))}
    if(s.b===1){put(A.nihl,-2.4,0,-10.6,.5,GUARD);for(const [n,x,z] of [['k1',-1.8,-4.5],['k2',0,-4],['k3',1.8,-4.5]])if(A[n])put(A[n],x,0,z,Math.PI,Object.assign({},kneelOf(A[n]),{head:.5}))}
    if(s.b===2){/* Tyronihlus strikes one of them down */
      const T=s.text==='Order is kept.'?9:k,sw=clamp((T-.4)/.5),fall=clamp((T-.9)/.6);
      put(A.nihl,0,0,-6.4,0,T<.9?mix(STAND,OVER,ez(sw)):T<1.2?mix(OVER,SLASH,eo((T-.9)/.3)):mix(SLASH,STAND,ez((T-1.6)/1)));
      if(once('hit',.9)){spark2(new V3(0,1.6,-4.6),{n:90,sp:8,up:2,c1:0x2affe0,c2:0xffffff});C.blip(1900,950,.12,'square',.05);C.blip(110,40,.3,'triangle',.1);E.shake=1}
      for(const [n,x,z] of [['k1',-1.8,-4.5],['k2',0,-4],['k3',1.8,-4.5]]){if(!A[n])continue;const kn=Object.assign({},kneelOf(A[n]),{head:.5});
        if(n==='k2')put(A[n],x,0,z+fall*.6,Math.PI,fall>0?mix(kn,BACK,ez(fall)):kn);else put(A[n],x,0,z,Math.PI,Object.assign({},kn,{head:.7}))}}
    if(s.b===3){put(A.nihl,-2.4,0,-10.6,.5,GUARD,talk(s,TYN,k));
      /* Tyrotaronus walks up the processional, and away again on his last line */
      const back=s.bi===5,u=back?clamp((k-1)/3.2):clamp(k/3.6),z=back?lerp(-8,3,ez(u)):s.bi===0?lerp(2,-8,ez(u)):-8,moving=back?u>0&&u<1:s.bi===0&&u<1;
      put(A.taro,0,0,z,back&&k>1?0:Math.PI,moving?run(STAND,k*7,.45):STAND,talk(s,TYT,k))}
    if(s.b===4){put(A.mair,0,0,-9,0,mix(STAND,P({head:.12,la:-.3}),.5),talk(s,TYM,k));put(A.nihl,-1.6,0,-8.4,-.25,STAND,talk(s,TYN,k))}
    /* the faces in this staging look back along the processional: the brothers face +z */
    for(const n of ['mair','nihl'])if(A[n]&&A[n].root.visible&&s.b!==3)A[n].root.rotation.y=A[n].yaw;
  }};
/* Tyrotaronus: the parting, Andromeda, Tamez. Nothing in it follows from Chapter 5, the War with the Conqrix Empire:
   that battle is hypothetical and never happened (it is there so that every campaign has five chapters), so no ending speaks of it */
FILMS.tyrotaronus={need:['tyromairon','tyronihlus','tyrotaronus','astronaut'],
  build(D){const S=D.S;D.sets={};D.looks={};const mk=n=>{const G=new THREE.Group();S.add(G);D.sets[n]=G;return G};
    /* the parting, on a world of Cyrannus: dark violet ground under a dusk sky */
    {const G=mk('parting');D.looks.parting={bg:new THREE.Color(0x2a1850),fog:new THREE.Fog(0x8a5a9c,30,160)};
      G.add(skyDome(skyTex([[0,'#140a30'],[.38,'#3a2060'],[.5,'#8a4a8c'],[.56,'#e0a0a8'],[1,'#2a1850']])));
      G.add(new THREE.HemisphereLight(0xb0a0ff,0x203060,1.2));const k=new THREE.DirectionalLight(0xffd0e0,1.6);k.position.set(-8,10,6);G.add(k);const r=new THREE.DirectionalLight(0xff6070,1);r.position.set(6,4,-10);G.add(r);
      const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),LB(0xffffff,{map:grainTex([62,52,86],3)}));gr.rotation.x=-Math.PI/2;G.add(gr);
      const R=C.mulberry(8);for(let i=0;i<26;i++){const a=R()*6.28,d=60+R()*80,h=10+R()*26,m=new THREE.Mesh(new THREE.ConeGeometry(8+R()*10,h,6),LB(i%2?0x9a86c8:0x7a68a8));m.position.set(Math.cos(a)*d,h/2-1,Math.sin(a)*d);G.add(m)}
      for(let i=0;i<14;i++){const x=(R()-.5)*50,z=-8-R()*30;if(Math.abs(x)<6)continue;const t=new THREE.Mesh(new THREE.ConeGeometry(1.2,6,6),LB(0x2a2244));t.position.set(x,3,z);G.add(t)}}
    /* Andromeda: the galaxy below him, the dark all round */
    {const G=mk('andromeda');D.looks.andromeda={bg:new THREE.Color(0x020208),fog:null};
      G.add(starsP(1400,280,41,1.6,0xe0e8ff));
      const gx=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshBasicMaterial({map:galaxyTex(53,'rgba(255,250,235,1)',[170,190,255]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));gx.rotation.x=-Math.PI/2;gx.position.y=-6;G.add(gx);D.gal=gx;
      const gc=glowS(0xfff0d8,28,.6);gc.position.set(0,-5,0);G.add(gc);
      G.add(new THREE.HemisphereLight(0xc0d0ff,0x404880,1.3));const k=new THREE.DirectionalLight(0xfff4e0,1.4);k.position.set(0,-10,6);G.add(k);const r=new THREE.DirectionalLight(0x8ab8ff,1.6);r.position.set(-8,8,-10);G.add(r);
      D.halo=glowS(0xd8f4ff,40,.18);G.add(D.halo)}
    /* Tamez: silver grass and black glass peaks; its days and nights go by while he sits */
    {const G=mk('tamez');D.looks.tamez={bg:new THREE.Color(0xc8c0dc),fog:new THREE.Fog(0xc8c0dc,30,190)};
      D.tz={hemi:new THREE.HemisphereLight(0xe8e4ff,0x6a6a88,1.3),sun:new THREE.DirectionalLight(0xfff4e8,1.6),stars:starsP(900,250,61,1.5)};D.tz.sun.position.set(-10,14,8);G.add(D.tz.hemi,D.tz.sun,D.tz.stars);
      const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),LB(0xffffff,{map:grainTex([140,140,160],5,30)}));gr.rotation.x=-Math.PI/2;G.add(gr);
      const R=C.mulberry(12),glass=PH(0x0c0a16,{specular:0x9a9ac0,shininess:100});
      for(let i=0;i<22;i++){const a=R()*6.28,d=40+R()*90,h=14+R()*36,m=new THREE.Mesh(new THREE.ConeGeometry(3+R()*7,h,5),glass);m.position.set(Math.cos(a)*d,h/2-1,Math.sin(a)*d);m.rotation.y=R()*3;G.add(m)}
      /* silver grass */
      {const N=2200,g=new THREE.ConeGeometry(.06,.7,3);g.translate(0,.35,0);const im=new THREE.InstancedMesh(g,LB(0xd8dcee),N),o=new THREE.Object3D();
        for(let i=0;i<N;i++){const x=(R()-.5)*60,z=(R()-.5)*60;o.position.set(x,0,z);o.rotation.set((R()-.5)*.4,R()*3,(R()-.5)*.4);o.scale.setScalar(.6+R()*.8);o.updateMatrix();im.setMatrixAt(i,o.matrix)}G.add(im)}
      const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.9,0),PH(0x14121e,{specular:0x6a6a8a,shininess:80}));rock.scale.set(1.2,.62,1.1);rock.position.set(0,.4,0);G.add(rock);
      D.sunS=glowS(0xfff4d0,26,.9);G.add(D.sunS);D.fall=glowS(0xd8f4ff,6,0);G.add(D.fall);
      D.astro=astronaut();if(D.astro)G.add(D.astro.root)}
    D.A={mair:figure('tyromairon',3.05),nihl:figure('tyronihlus',3),taro:figure('tyrotaronus',2.95,true)};for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt,s,k){if(s.set==='andromeda'&&D.gal)D.gal.rotation.z+=dt*.04;
    if(s.set==='tamez'){/* day, or night: in the long wait they go by */
      const n=s.nights?(1-Math.cos(clamp(k/shotLen2(s))*s.nights*Math.PI*2))/2:0,day=new THREE.Color(0xc8c0dc),night=new THREE.Color(0x0a0818),c=day.clone().lerp(night,n);
      D.S.background=c;D.S.fog.color.copy(c);D.tz.hemi.intensity=lerp(1.3,.35,n);D.tz.sun.intensity=lerp(1.6,.1,n);D.tz.stars.material.opacity=n;
      const a=s.nights?clamp(k/shotLen2(s))*s.nights*Math.PI*2:0;D.sunS.position.set(-60*Math.cos(a),60*Math.cos(a)+10,-120);D.sunS.material.opacity=.9*(1-n)}},
  shots:[
    {set:'parting',dur:6,card:{g:'The Cyrannus Galaxy',t:'THE EXILE OF TYROTARONUS',s:''},cam:[[10,5,16],[7,3.6,11],[0,1.8,0]]},
    {set:'parting',who:TYM,text:'Stay, brother. With the three of us, Cyrannus is ours.',cam:[[1.6,2.7,5.6],[1.3,2.7,5],'mair']},
    {set:'parting',who:TYT,text:'Yours, Tyromairon. I have kept your scales level for long enough.',cam:[[1.5,2.6,-5.8],[1.2,2.6,-5.2],'taro']},
    {set:'parting',who:TYN,text:'You would turn your back on your own blood?',cam:[[.4,2.5,5.2],[.1,2.5,4.6],'nihl']},
    {set:'parting',who:TYT,text:'I turn my back on no one. I simply leave.',cam:[[-1.6,2.5,-5.6],[-1.3,2.6,-5],'taro']},
    {set:'parting',dur:5.4,fout:true,cam:[[2.4,4.2,-8],[2,4.6,-9],[0,1.6,8]]},
    {set:'andromeda',dur:6.5,fin:true,card:{g:'The Andromeda Galaxy',t:'',s:'Neither light nor dark'},cam:[[50,34,50],[38,26,38],[0,4,0]]},
    {set:'andromeda',who:TYT,text:'No light. No dark. Here, there will only be balance.',min:5,fout:true,cam:[[0,30,44],[0,25,34],[0,11,0]]},
    {set:'tamez',dur:5.5,fin:true,card:{g:'Tamez',t:'',s:'The Milky Way'},cam:[[6,2.2,9],[4.5,1.9,7],[0,1.4,0]]},
    {set:'tamez',dur:8,nights:3,cam:[[3.4,1.6,4.6],[2.6,1.5,3.6],[0,1.1,0]]},
    {set:'tamez',dur:8.5,card:{g:'2127 AD',t:'',s:'Tamez'},end:true,cam:[[-4.6,2.4,-4.2],[-3.7,2.2,-3.3],[.6,1.3,5]]}],
  act(D,s,k,dt,once){const A=D.A;
    if(s.set==='parting'){const leave=s.dur===5.4,u=leave?clamp((k-.4)/4.6):0;
      put(A.mair,0,0,-2.2,0,mix(STAND,P({la:-.35,laz:.3}),.5),talk(s,TYM,k));put(A.nihl,-1.9,0,-1.6,.2,GUARD,talk(s,TYN,k));
      put(A.taro,0,0,lerp(2.4,16,u),leave&&k>.4?0:Math.PI,leave&&u>0&&u<1?run(STAND,k*7,.45):STAND,talk(s,TYT,k))}
    if(A.taro)A.taro.model.traverse(o=>{if(o.userData.blade)o.visible=s.set!=='andromeda'});
    if(s.set==='andromeda'){const sw=Math.sin(E.t*.6)*.03;put(A.taro,0,6,0,s.who?0:Math.PI/4,Object.assign({},SPREAD,{lean:SPREAD.lean+sw}),talk(s,TYT,k),6);D.halo.position.set(0,14,0)}
    if(s.set==='tamez'){
      if(s.card&&s.card.g==='Tamez'){/* he comes down out of the sky as a streak of light */const u=clamp(k/1.6);D.fall.position.set(0,lerp(60,1.4,eo(u)),0);D.fall.material.opacity=u<1?.9:Math.max(0,.9-(k-1.6)*1.2);D.fall.scale.set(3,u<1?18:6,1);
        if(once('land',1.6)){spark2(new V3(0,.4,0),{n:120,sp:7,up:2,c1:0xd8f4ff,c2:0xffffff});E.flA=.8;$('#enFl').style.background='#e8f8ff';C.blip(90,30,.8,'sawtooth',.08)}
        if(k>1.5)put(A.taro,0,0,0,Math.PI*.15,mix(kneelOf(A.taro),STAND,ez((k-1.8)/1.4)))}
      else{D.fall.material.opacity=0;const st=s.nights?SIT:Object.assign({},SIT,{head:SIT.head-.48*ez((k-6)/1.4)});put(A.taro,0,-.95,.05,Math.PI*.15,st)}
      /* the astronaut climbs up to him */
      const as=D.astro;if(as){as.root.visible=s.card&&s.card.g==='2127 AD';if(as.root.visible){const u=clamp(k/6.2),z=lerp(16,2.6,ez(u)),w=u<1?Math.sin(k*6):0;as.root.position.set(lerp(3,.4,u),0,z);as.root.rotation.y=Math.PI+Math.atan2(lerp(3,.4,u),z)*.2;
        as.L.ll.rotation.x=w*.6;as.L.rl.rotation.x=-w*.6;as.L.la.rotation.x=-w*.4;as.L.ra.rotation.x=u<1?w*.4:-.6*ez((k-6.6)/.8)}}}}};
/* Tyronihlus: in battle with the Order of Archamus; his oath */
FILMS.tyronihlus={need:['tyronihlus','tyrotaronus'],
  build(D){const S=D.S;D.sets={};D.looks={field:{bg:new THREE.Color(0x2a0e10),fog:new THREE.Fog(0x4a2018,24,120)}};const G=new THREE.Group();S.add(G);D.sets.field=G;
    G.add(skyDome(skyTex([[0,'#0e0614'],[.36,'#3a1022'],[.48,'#a8401a'],[.53,'#ffb060'],[.56,'#4a1a14'],[1,'#140608']])));
    G.add(new THREE.HemisphereLight(0xff9a70,0x2a1010,1.1));const k=new THREE.DirectionalLight(0xffb070,1.8);k.position.set(-10,6,-14);G.add(k);const r=new THREE.DirectionalLight(0x2affe0,.9);r.position.set(8,6,10);G.add(r);
    const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),LB(0xffffff,{map:grainTex([70,52,40],9)}));gr.rotation.x=-Math.PI/2;G.add(gr);
    /* fires across the field, broken golden obelisks, the Order's banners */
    D.fires=[];const R=C.mulberry(19);for(let i=0;i<22;i++){const a=R()*6.28,d=8+R()*40,f=glowS(0xff7a2a,3+R()*4,.85);f.position.set(Math.cos(a)*d,1.4,Math.sin(a)*d);G.add(f);D.fires.push({f,ph:R()*6,s:f.scale.x})}
    const gold=PH(0xe0b438,{emissive:0x3a2600}),marb=PH(0xeee6d2);
    for(let i=0;i<9;i++){const a=R()*6.28,d=12+R()*30,ob=new THREE.Mesh(new THREE.CylinderGeometry(.6,1,4+R()*5,4),marb);ob.position.set(Math.cos(a)*d,2,Math.sin(a)*d);ob.rotation.z=(R()-.5)*.8;G.add(ob)}
    for(let i=0;i<7;i++){const x=-12+i*4,z=18+R()*3,p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,7,5),LB(0x2a1c10));p.position.set(x,3.5,z);p.rotation.z=(R()-.5)*(i%3===0?1.2:.2);G.add(p);
      const f=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.4),new THREE.MeshLambertMaterial({color:0xf4d630,side:THREE.DoubleSide}));f.position.set(1.1,2.6,0);p.add(f)}
    D.ord=[];for(let i=0;i<5;i++)D.ord.push(grunt2(D,'#f4d630',i===0));
    D.A={nihl:figure('tyronihlus',3),hel:figure('tyrotaronus',2.6,true)};if(D.A.hel)D.A.hel.mats.forEach(m=>m.color.lerp(new THREE.Color('#ff9a30'),.45));
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt){for(const o of D.fires){const s=o.s*(1+Math.sin(E.t*11+o.ph)*.1);o.f.scale.set(s*.8,s*1.3,1)}},
  shots:[
    {set:'field',dur:6,card:{g:'A world of the Order of Archamus',t:'THE OATH OF TYRONIHLUS',s:''},cam:[[10,4.4,-9],[7.5,3.4,-6.5],[0,1.6,6]]},
    {set:'field',dur:3.6,ph:'charge',cam:[[-7.4,2.1,-.4],[-6.2,1.9,.8],[0,1.4,2.6]]},
    {set:'field',dur:3.8,ph:'flurry',cam:[[5.6,2.8,3],[3.2,2.3,6.4],'nihl']},
    {set:'field',who:HEL,text:'You are a long way from your brother, Tyronihlus. The Order will not let you go further.',ph:'acolyte',cam:[[-1.8,2.3,-2.8],[-1.5,2.3,-2.2],'hel']},
    {set:'field',dur:3.4,ph:'duel',cam:[[4.2,1.8,3.6],[3.6,2,2.8],[0,1.6,2.4]]},
    {set:'field',who:TYN,text:'Where is he? Where does Archamus hide?',ph:'down',cam:[[-1.9,1.8,1.8],[-1.6,1.9,1.5],'nihl']},
    {set:'field',who:HEL,text:'Where your kind will never reach him. In the light.',ph:'down',cam:[[1.9,1.8,-1.2],[1.7,1.9,-.9],'hel']},
    {set:'field',dur:2.4,ph:'end',cam:[[4.4,2,1],[4,2.2,1.6],[0,1.4,2.6]]},
    {set:'field',who:TYN,text:'Hear me, Archamus, wherever your light is hiding. I will find you. And I will kill you.',ph:'oath',min:5.2,cam:[[0,1.6,3.4],[0,1.9,2.6],'nihl']},
    {set:'field',dur:5,ph:'oath2',end:true,cam:[[0,2.4,4],[0,7,12],[0,1.6,0]]}],
  act(D,s,k,dt,once){const A=D.A,N=A.nihl,ph=s.ph,O=D.ord,gold='#f4d630';
    /* the Order's troopers: where each one stands, and when it falls */
    const at=[[0,12],[-1.8,11],[1.8,11.4],[-3.4,12.4],[3.2,12.6]];let nP=GUARD,nYaw=0;
    if(!ph){O.forEach((u,i)=>gruntPose(u,at[i][0],at[i][1],Math.PI));nP=STAND}
    else if(ph==='charge'){O.forEach((u,i)=>{const d=clamp(k/2.2),z=lerp(at[i][1],i===0?1.9:3+i*.4,ez(d)),x=lerp(at[i][0],at[i][0]*.7,d);
        if(i===0&&k>2.25){const f=clamp((k-2.25)/.5);gruntPose(u,x,z+f*2.6,Math.PI,{fall:f,y:Math.sin(f*Math.PI)*.8})}else gruntPose(u,x,z,Math.PI,{run:d<1?1:0,ph:k*12,strike:i===0?clamp((k-1.9)/.3):0})});
      nP=k<1.9?GUARD:swing(clamp((k-1.9)/.8),'side');if(once('hit',2.25)){spark2(new V3(0,1.4,1.4),{n:90,sp:8,c1:0x2affe0,c2:0xffd860});C.blip(1900,950,.12,'square',.05);E.shake=1}}
    else if(ph==='flurry'){gruntPose(O[0],0,4.5,Math.PI,{fall:1});
      const hits=[.7,1.6,2.6];O.slice(1).forEach((u,j)=>{const i=j+1,t=hits[Math.min(2,j>>0)]??2.6,x=at[i][0]*.7,z=3+i*.4,tt=j<2?hits[j]:2.6,f=clamp((k-tt)/.45);
        gruntPose(u,lerp(x,x*1.6,f),z+f*2,Math.PI+(x<0?.3:-.3),{fall:f,run:k<tt?1:0,ph:k*12,strike:k<tt?clamp((k-tt+.4)/.3):0,y:Math.sin(f*Math.PI)*.6})});
      nYaw=k<2.4?Math.sin(k*2.6)*.9:0;nP=k<2.3?swing((k*1.3)%1,Math.floor(k*1.3)%2?'over':'side'):mix(OVER,SLASH,eo((k-2.3)/.3));
      hits.forEach((t,i)=>{if(once('h'+i,t)){spark2(new V3(i===1?-1:1,1.4,2.6),{n:70,sp:8,c1:0x2affe0,c2:0xffd860});C.blip(1900,950,.12,'square',.05);E.shake=.9}});
      if(once('ring',2.6)){E.flA=.6;$('#enFl').style.background='#2affe0';C.blip(95,28,.8,'sawtooth',.1)}}
    else{O.forEach((u,i)=>{const x=at[i][0]*.7*(i?1.6:1),z=i?3+i*.4+2:4.5;gruntPose(u,x,z,Math.PI,{fall:1})})}
    /* the acolyte: walks up, duels him, is beaten to his knees, and struck down */
    if(A.hel){const H=A.hel;
      if(ph==='acolyte')put(H,0,0,lerp(9,4.6,ez(k/2.6)),Math.PI,k<2.6?run(STAND,k*7,.4):GUARD,talk(s,HEL,k));
      else if(ph==='duel'){const c=k<.5?ez(k/.5):1;put(H,0,0,lerp(4.6,2.6,c),Math.PI,k<.5?OVER:k<1.9?BIND:k<2.4?RECOIL:mix(RECOIL,kneelOf(H),ez((k-2.4)/.5)));
        if(once('c',.5)){spark2(new V3(0,1.9,1.3),{n:110,sp:9,c1:0x2affe0,c2:0xffa030});C.blip(1900,950,.12,'square',.05);C.blip(2600,1300,.28,'triangle',.045,.02);E.shake=1.1}
        if(once('b',1.9)){spark2(new V3(0,1.6,1.6),{n:90,sp:9,c1:0x2affe0,c2:0xffa030});C.blip(95,28,.6,'sawtooth',.09);E.shake=1.2}}
      else if(ph==='down')put(H,0,0,2.9,Math.PI,Object.assign({},kneelOf(H),{head:s.who===HEL?-.15:.4}),talk(s,HEL,k));
      else if(ph==='end'){const f=clamp((k-.55)/.6);put(H,0,0,2.9+f*.5,Math.PI,f>0?mix(kneelOf(H),BACK,ez(f)):kneelOf(H));if(once('k',.55)){spark2(new V3(0,1.2,2.6),{n:120,sp:9,c1:0x2affe0,c2:0xffffff});E.flA=.7;$('#enFl').style.background='#fff';C.blip(110,40,.4,'triangle',.12);E.shake=1.3}}
      else if(ph==='oath'||ph==='oath2')put(H,0,0,3.4,Math.PI,BACK)}
    if(ph==='duel')nP=k<.5?GUARD:k<1.9?Object.assign({},BIND,{ra:BIND.ra+Math.sin(k*41)*.04}):mix(BIND,SLASH,eo((k-1.9)/.3));
    if(ph==='acolyte')nP=GUARD;if(ph==='down')nP=Object.assign({},POINT,{ra:-1.1});
    if(ph==='end')nP=k<.4?mix(POINT,OVER,ez(k/.4)):k<.6?mix(OVER,SLASH,eo((k-.4)/.2)):mix(SLASH,STAND,ez((k-1.2)/1));
    if(ph==='oath'||ph==='oath2')nP=ph==='oath2'?RAISE:mix(STAND,RAISE,ez((k-1.2)/.9));
    put(N,0,0,0,nYaw,nP,talk(s,TYN,k))}};
/* Primercer: What Happens to Rulers. As NOSTRAVECTOR's Codex has it: no one saw him do it, but he is why the
   Oilkoumene Empire fell. He talks the Rim out of paying, watches Obra-Spira burn, and is gone before Tyromairon
   comes looking for him: he has never stayed anywhere long enough to be found */
const PRM='PRIMERCER',RIMK='A KING OF THE RIM';Object.assign(WHO,{[PRM]:'#9aff3a',[RIMK]:'#e8c878'});
function burnTex(seed){const R=C.mulberry(seed),[c,g]=C.cvs(256,128);g.fillStyle='#1a0604';g.fillRect(0,0,256,128);
  for(let i=0;i<260;i++){const x=R()*256,y=R()*128,r=2+R()*9,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,${120+R()*100|0},40,.95)`);gr.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}return C.tex(c)}
FILMS.primercer={need:['primercer','tyromairon','tyrotaronus'],
  build(D){const S=D.S;D.sets={};D.looks={};const mk=n=>{const G=new THREE.Group();S.add(G);D.sets[n]=G;return G};
    /* a world of the Rim at dusk, and its three kings */
    {const G=mk('rim');D.looks.rim={bg:new THREE.Color(0x3a2a24),fog:new THREE.Fog(0x6a4a3a,40,240)};
      G.add(skyDome(skyTex([[0,'#0c1418'],[.38,'#1e3438'],[.49,'#8a5a3a'],[.54,'#f0b070'],[.58,'#4a3028'],[1,'#1a1210']])));
      G.add(new THREE.HemisphereLight(0xffc8a0,0x30241c,1.1));const k=new THREE.DirectionalLight(0xffb070,1.6);k.position.set(-8,5,-12);G.add(k);const r=new THREE.DirectionalLight(0x9aff3a,1.1);r.position.set(6,5,8);G.add(r);
      const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),LB(0xffffff,{map:grainTex([96,78,62],21)}));gr.rotation.x=-Math.PI/2;G.add(gr);
      /* its city on the horizon: domes and towers */
      const R=C.mulberry(23),st=LB(0x8a7466);for(let i=0;i<30;i++){const a=-.6+R()*1.2+Math.PI*(i%2),d=110+R()*60,x=Math.sin(a)*d,z=Math.cos(a)*d,h=8+R()*30;
        const t=new THREE.Mesh(new THREE.CylinderGeometry(2+R()*3,3+R()*3,h,8),st);t.position.set(x,h/2,z);G.add(t);const dm=new THREE.Mesh(new THREE.SphereGeometry(3+R()*3,12,8,0,6.3,0,1.6),st);dm.position.set(x,h,z);G.add(dm);
        const w=glowS(0xffc070,3,.6);w.position.set(x,h*.7,z);G.add(w)}
      D.gfire=glowS(0x9aff3a,3,0);G.add(D.gfire)}
    /* above Obra-Spira: a black rock in the dark, the world burning below it, and the fleets going in */
    {const G=mk('void');D.looks.void={bg:new THREE.Color(0x030208),fog:null};
      G.add(starsP(1200,280,71,1.5));const gx=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshBasicMaterial({map:galaxyTex(29),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,opacity:.5}));gx.position.set(60,70,-160);gx.rotation.z=.5;G.add(gx);
      G.add(new THREE.HemisphereLight(0x8a7aa0,0x200808,.9));const k=new THREE.DirectionalLight(0xff8a4a,1.8);k.position.set(0,-6,-10);G.add(k);const r=new THREE.DirectionalLight(0x9aff3a,1);r.position.set(4,6,8);G.add(r);
      const t=burnTex(17);D.planet=new THREE.Mesh(new THREE.SphereGeometry(34,48,32),new THREE.MeshPhongMaterial({color:0x2a1010,map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.9}));D.planet.position.set(0,-30,-78);G.add(D.planet);
      D.pglow=glowS(0xff5a20,110,.35);D.pglow.position.copy(D.planet.position);G.add(D.pglow);
      const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(3.2,1),PH(0x15121c,{specular:0x4a4a5a,shininess:30}));rock.scale.set(1.5,.42,1.3);rock.position.set(0,-1.3,0);G.add(rock);
      D.fleet=[];const R=C.mulberry(5);for(let i=0;i<40;i++){const f=glowS(i%3?0xffd0a0:0xaaccff,1.2,.9);G.add(f);const a=R()*6.28,from=new V3(Math.cos(a)*140,20+R()*60,Math.sin(a)*60+40);D.fleet.push({f,from,ph:R()})}
      D.emb=glowS(0x9aff3a,4,0);D.emb.position.set(.3,.6,.2);G.add(D.emb);D.fall=glowS(0xff3a4a,6,0);G.add(D.fall);
      /* the rift he leaves by: a ring of green fire */
      D.rift=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,.16,8,48),new THREE.MeshBasicMaterial({color:0x9aff3a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));D.rift.add(ring);
      const core=new THREE.Mesh(new THREE.CircleGeometry(1.6,40),new THREE.MeshBasicMaterial({color:0x0a1a04,transparent:true,opacity:.92,side:THREE.DoubleSide}));D.rift.add(core);const rg=glowS(0x9aff3a,7,.6);D.rift.add(rg);
      D.rift.position.set(0,1.9,-3.6);G.add(D.rift)}
    D.A={prim:figure('primercer',3.05),mair:figure('tyromairon',3.05)};
    for(let i=1;i<=3;i++){const F=figure('tyrotaronus',2.6,true);if(!F)continue;F.mats.forEach(m=>m.color.lerp(new THREE.Color(['#b08a5a','#8a6a7a','#6a8a7a'][i-1]),.5));F.model.traverse(o=>{if(o.userData.blade)o.visible=false});try{crown(F)}catch(e){}D.A['k'+i]=F}
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt,s,k){if(s.set!=='void')return;D.planet.rotation.y+=dt*.03;D.rift.rotation.z+=dt*1.6;D.rift.visible=s.ph==='rift';
    const burn=s.ph==='after'||s.ph==='tym'?.32:.9;D.planet.material.emissiveIntensity=burn;D.pglow.material.opacity=burn*.38;
    for(const o of D.fleet){const u=(E.t*.08+o.ph)%1;o.f.visible=burn>.5;o.f.position.copy(o.from).lerp(D.planet.position,u);o.f.material.opacity=.9*Math.sin(u*Math.PI)}},
  shots:[
    {set:'rim',ph:'rim',dur:6.5,card:{g:'The Rim of Cyrannus',t:'WHAT HAPPENS TO RULERS',s:'The Oilkoumene Empire'},cam:[[9,5,-12],[6,3.6,-8],[0,1.6,2]]},
    {set:'rim',ph:'rim',who:PRM,text:'Eleven worlds of the Rim. Eleven little crowns, all paying my brother for the honour of kneeling.',cam:[[1.4,2.3,7.4],[1.1,2.4,6.6],'prim']},
    {set:'rim',ph:'rim',who:PRM,text:'So stop paying him. Just stop. And see what happens.',spread:true,cam:[[-.9,1.9,3.6],[-.7,2,3],'prim']},
    {set:'rim',ph:'rim',who:RIMK,text:'And when the Emperor comes for us?',cam:[[2.2,2.1,1],[1.9,2.1,1.5],'k2']},
    {set:'rim',ph:'rim',who:PRM,text:'Oh, he will not have time for you. I promise.',min:4.8,laugh:true,fout:true,cam:[[2.4,1.7,2.8],[1.8,1.8,2.2],'prim']},
    {set:'void',ph:'watch',dur:6.5,fin:true,card:{g:'Obra-Spira',t:'',s:'That same night'},cam:[[5,4.2,9],[3,3.2,6.6],[0,-6,-60]]},
    {set:'void',ph:'watch',who:PRM,text:'There it goes. The first world he ever took.',cam:[[1.4,2.2,-3.8],[1.1,2.3,-3.2],'prim']},
    {set:'void',ph:'watch',who:PRM,text:'Chaos is not a ruler, brother. It is what happens to rulers.',min:5,fout:true,cam:[[-.6,1.9,-2.6],[-.5,2,-2.2],'prim']},
    {set:'void',ph:'after',dur:6,fin:true,cam:[[6,3.4,6.4],[4.6,2.8,5],[0,1.2,0]]},
    {set:'void',ph:'tym',who:TYM,text:'Primercer! I know whose work this was.',cam:[[1.4,2.3,-3.6],[1.1,2.4,-3],'mair']},
    {set:'void',ph:'tym',who:TYM,text:'Run, then. Wherever you go, I will collect what you owe me.',min:4.6,fout:true,cam:[[-1.2,2,-2.8],[-1,2.1,-2.4],'mair']},
    {set:'void',ph:'rift',dur:7,fin:true,end:true,cam:[[5.4,2.6,5],[4.2,2.3,3.8],[0,1.7,-2.4]]}],
  act(D,s,k,dt,once){const A=D.A,ph=s.ph;
    if(ph==='rim'){const p=s.spread?mix(STAND,SPREAD,ez(k/.8)):s.laugh?Object.assign({},STAND,{head:-.25+Math.sin(k*9)*.06*(k>1.4&&k<3.4?1:0),lean:-.06}):s.who===PRM?mix(STAND,P({ra:-.9,raz:.3,la:-.2,head:.04}),.7):GUARD;
      put(A.prim,0,0,0,0,p,talk(s,PRM,k));
      [[-2.2,4.4],[0,4.8],[2.2,4.4]].forEach(([x,z],i)=>{const F=A['k'+(i+1)];if(F)put(F,x,0,z,Math.PI,Object.assign({},kneelOf(F),{head:s.who===RIMK&&i===1?-.25:.45}),s.who===RIMK&&i===1?talk(s,RIMK,k):0)});
      D.gfire.position.set(0,1.6,0);D.gfire.material.opacity=s.laugh?clamp((k-2.4)/.6)*.9:0;D.gfire.scale.setScalar(3+(s.laugh?clamp(k-2.4)*5:0));
      if(s.laugh&&once('fire',2.4)){spark2(new V3(0,1.4,0),{n:160,sp:9,up:3,c1:0x9aff3a,c2:0xeaffa0,life:1});C.blip(90,30,.9,'sawtooth',.08);E.flA=.5;$('#enFl').style.background='#9aff3a'}
      if(s.laugh)for(const t of [1.5,1.8,2.1])if(once('l'+t,t))C.blip(520,300,.12,'triangle',.03)}
    if(ph==='watch')put(A.prim,0,0,0,Math.PI,s.who?mix(STAND,P({la:-.6,laz:.5,head:.1}),.6):STAND,talk(s,PRM,k));
    if(ph==='after'||ph==='tym'){/* he is long gone: Tyromairon comes down onto the rock, and finds only embers */
      D.emb.material.opacity=ph==='after'?Math.max(0,.8-k*.12):0;
      if(ph==='after'){const u=clamp((k-1.2)/1.4);D.fall.position.set(0,lerp(50,1.4,eo(u)),0);D.fall.scale.set(3,u<1?18:6,1);D.fall.material.opacity=u<=0?0:u<1?.9:Math.max(0,.9-(k-2.6)*1.2);
        if(once('land',2.6)){spark2(new V3(0,.2,0),{n:120,sp:7,up:2,c1:0xff3a4a,c2:0xffffff});E.flA=.6;$('#enFl').style.background='#ffd0d0';C.blip(90,30,.8,'sawtooth',.08);E.shake=.8}
        if(k>2.5)put(A.mair,0,0,0,Math.PI*.9+Math.sin(k*.9)*.5,mix(kneelOf(A.mair),GUARD,ez((k-2.7)/1.2)))}
      else{D.fall.material.opacity=0;put(A.mair,0,0,0,Math.PI,s.text.startsWith('Run')?mix(GUARD,POINT,ez((k-.4)/.6)):GUARD,talk(s,TYM,k))}}
    else{D.emb.material.opacity=0;if(D.fall)D.fall.material.opacity=0}
    if(ph==='rift'){/* and he walks into a ring of green fire, laughing, and is gone */
      const u=clamp(k/4.2),z=lerp(2.4,-3.6,u),gone=k>4.3;D.rift.scale.setScalar(k<.6?ez(k/.6):gone?Math.max(.001,1-ez((k-4.6)/1.2)):1);
      if(!gone)put(A.prim,0,0,z,Math.PI,u<1?run(STAND,k*6,.4):STAND);
      if(once('in',4.3)){spark2(new V3(0,1.8,-3.4),{n:160,sp:7,up:1,c1:0x9aff3a,c2:0xeaffa0,life:1});E.flA=.55;$('#enFl').style.background='#9aff3a';C.blip(140,900,.5,'sawtooth',.05)}
      for(const t of [2.6,2.9,3.2,3.5])if(once('l'+t,t))C.blip(560,320,.12,'triangle',.03)}}};
BOOKS.primercer={id:'primercer',name:'Primercer',sub:'Vector of Chaos',glow:['#3a7010','#14300a'],rim:[0x9aff3a,0x4a9a1a],emb:'rgba(180,255,90,.9)',pages:[
  `<div class="kk">Primercer · The Ending</div><h3>What Happens to Rulers</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">No one saw him do it. The worlds of the Rim simply stopped paying. Half of Cyrannus took up arms, and the fleets reached Obra-Spira before morning.</p>`,
  `<p>By the time Tyromairon understood whose work it was, he had no empire left to defend. Primercer was the reason the Oilkoumene Empire fell.</p>
   <p>He did not take the throne. He has never wanted one. Chaos, he says, is not a ruler; it is what happens to rulers.</p>`,
  `<p>He had been Archamus’s disciple for a while, too, until it stopped being fun. He serves no one, and nothing for long.</p>
   <p>Tyromairon has been trying to collect on that debt ever since, and Primercer has never stayed anywhere long enough to be found.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Primercer’s campaign is complete.</div>`]};
/* their books: what became of them, and nothing more */
Object.assign(BOOKS,{
  tyromairon:{id:'tyromairon',name:'Tyromairon',sub:'Vector of Darkness<br>Emperor of the Oilkoumene',glow:['#7a1020','#3a0610'],rim:[0xff2a3a,0x8c0f1c],emb:'rgba(255,90,100,.9)',pages:[
    `<div class="kk">Tyromairon · The Ending</div><h3>The Fall of Obra-Spira</h3><div class="orn">◆ ◆ ◆</div>
     <p class="dc">Obra-Spira was the first world the Oilkoumene ever took. From its throne, under the black glass spires, Tyromairon ruled their empire, with Tyronihlus at his right hand.</p>`,
    `<p>Then the worlds of the Rim stopped paying. Tyrotaronus would stand with no one, and left. Half of Cyrannus armed against the throne, and the fleets reached Obra-Spira before morning.</p>
     <p>The empire was lost in a single night.</p>`,
    `<p>Tyromairon did not fall with it. He let it burn, and went into the dark, as he had said he would.</p>
     <p>He went into hiding.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Tyromairon’s campaign is complete.</div>`]},
  tyrotaronus:{id:'tyrotaronus',name:'Tyrotaronus',sub:'Vector of Neutrality',glow:['#3a6a8a','#12303e'],rim:[0xa8e8ff,0x5a8ab0],emb:'rgba(200,240,255,.9)',pages:[
    `<div class="kk">Tyrotaronus · The Ending</div><h3>The Exile of Tyrotaronus</h3><div class="orn">◆ ◆ ◆</div>
     <p class="dc">In time, Tyrotaronus left his brothers’ company. He took no side in leaving, as he had taken none in staying.</p>`,
    `<p>He ruled over the Andromeda Galaxy, and kept it as he had always kept himself: neither light nor dark, only balanced.</p>
     <p>Then he gave it up, and crossed to the Milky Way, to a planet called Tamez.</p>`,
    `<p>There he sat in exile, alone among the silver grass, for longer than anyone could count. In 2127 AD, an astronaut climbed up to where he sat.</p>`,
    `<p>And Tyrotaronus received word that his father had returned.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Tyrotaronus’s campaign is complete.</div>`]},
  tyronihlus:{id:'tyronihlus',name:'Tyronihlus',sub:'Vector of Order',glow:['#106a62','#06302c'],rim:[0x2affe0,0x22a89c],emb:'rgba(120,255,230,.9)',pages:[
    `<div class="kk">Tyronihlus · The Ending</div><h3>The Oath of Tyronihlus</h3><div class="orn">◆ ◆ ◆</div>
     <p class="dc">Tyronihlus never forgave Archamus. Wherever he found the Order of Archamus, he made war on it, and on every world he left behind him he swore the same oath: that he would find Archamus, and kill him.</p>`,
    `<p>To him, order had always meant obedience to whoever was strongest. Now he obeyed only his oath.</p>
     <p>Then, like his brother Tyrotaronus, Tyronihlus went into exile too.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Tyronihlus’s campaign is complete.</div>`]}});
/* ---------------- the last four endings ----------------
   - Taredesiba I: The Crown and the Light. Back on Timpur after the wars, he walks through his host, and Archamus
     comes down in a shaft of light; he kneels and bows to him, and his host with him.
   - Archamus: Finding Archiostal. Hooded, as the Grek always see him, he comes to their garden station over Malana
     (NOSTRAVECTOR Remastered's: the Sanctum Ring, the Seven Wards, the Spire of Archamus), and leaves Apolinothanatus
     to keep the light on there.
   - Lord Zark: A Prince Corrupted. Aridaxx, 1780 AD: in the throne hall of Alphinos Keep, a prince who is not named
     here (the Sevirrus project's model, models/prince.js) hears a voice in the dark.
   - The Prime Secretary: Returning Home. Norwich Hospital, 1980 AD. A mother holds her newborn; he watches, and his
     face does not move. */
const ARC='ARCHAMUS',APO='APOLINOTHANATUS',GRK='A GREK ELDER',ZRK='LORD ZARK',PRN='THE PRINCE',MTH='THE MOTHER';
Object.assign(WHO,{[ARC]:'#ffe27a',[APO]:'#fff4c8',[GRK]:'#a8e8a0',[ZRK]:'#ff5a46',[PRN]:'#e8c890',[MTH]:'#ffd0dc'});
const BOWK=F=>Object.assign({},kneelOf(F),{head:.75,lean:.42}),SEAT=P({rl:-1.45,ll:-1.45,rk:1.45,lk:1.45,ra:-.5,la:-.5,raz:.15,laz:.15,head:.05});
/* lit windows on a dark hull or wall, as a texture (it doubles as its own glow) */
function winTex(cols,rows,seed,lit=['#ffd890','#7fe8e0'],base='#16181f',on=.7){const R=C.mulberry(seed),[c,g]=C.cvs(256,256);g.fillStyle=base;g.fillRect(0,0,256,256);
  const cw=256/cols,rh=256/rows;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(R()<on){g.fillStyle=lit[R()*lit.length|0];g.globalAlpha=.5+R()*.5;g.fillRect(x*cw+cw*.2,y*rh+rh*.22,cw*.6,rh*.5)}
  g.globalAlpha=1;const t=C.tex(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function signTex(lines,{w=512,h=128,bg='#14306a',fg='#fff',font="700 52px 'Archivo Narrow', Arial"}={}){const [c,g]=C.cvs(w,h);g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';
  lines.forEach((l,i)=>g.fillText(l,w/2,h*(i+.5)/lines.length));return C.tex(c)}
const bx2=(G,w,h,d,m,x,y,z,ry=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.y=ry;G.add(o);return o};
const cy2=(G,rt,rb,h,m,x,y,z,seg=10)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);G.add(o);return o};
function tree2(G,x,z,s,R,col=0x3a6a2a){cy2(G,.12*s,.18*s,1.6*s,LB(0x4a3424),x,.8*s,z,6);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1*s,0),LB(col,{flatShading:true}));c.position.set(x,2.2*s,z);c.rotation.y=R()*3;G.add(c)}
/* a figure fading in or out (it must have its own materials) */
function fadeF(F,a){if(!F)return;for(const m of F.mats){m.transparent=a<.999||!!m.userData.t0;m.opacity=(m.userData.o0??1)*a;m.depthWrite=a>.5}F.root.visible=a>.01;
  if(F.bl===undefined){F.bl=[];F.model.traverse(o=>{if(o.isMesh&&o.userData.blade)F.bl.push(o)})}for(const o of F.bl)o.visible=a>.7}
/* a trooper kneeling, head bowed (k: 0 standing to 1 knelt) */
function gruntKneel(u,x,z,face,k){gruntPose(u,x,z,face,{});if(!u||!k)return;u.root.position.y-=.42*k;u.root.rotation.x=.42*k;u.rig.leftLeg.o.rotation.x=-1.3*k;u.rig.rightLeg.o.rotation.x=.6*k;u.rig.leftArm.o.rotation.x=-.3*k;u.rig.rightArm.o.rotation.x=-.3*k}
/* rain: short falling streaks */
function rain2(G,n,w,h,d,seed,col=0xa8b8d0,op=.42){const R=C.mulberry(seed),pos=new Float32Array(n*6);for(let i=0;i<n;i++){const x=(R()-.5)*w,y=R()*h,z=(R()-.5)*d;pos.set([x,y,z,x+.03,y-.55,z],i*6)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const L=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op,fog:false}));L.userData.h=h;L.frustumCulled=false;G.add(L);return L}
function rainStep(L,dt){if(!L)return;const a=L.geometry.attributes.position;for(let i=0;i<a.count;i+=2){let y=a.getY(i)-dt*20;if(y<0)y+=L.userData.h;a.setY(i,y);a.setY(i+1,y-.55)}a.needsUpdate=true}
/* a shaft of light from the sky, and its glow on the ground */
function shaft2(G,col,w=2.2,h=60){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(w,w*1.1,h,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.y=h/2;g.add(m);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(w*.35,w*.4,h,16,1,true),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));c.position.y=h/2;g.add(c);
  const pool=glowS(col,w*5,0);pool.position.y=.2;g.add(pool);g.userData={m,c,pool};G.add(g);return g}
function shaftA(sh,a){const u=sh.userData;u.m.material.opacity=.3*a;u.c.material.opacity=.3*a;u.pool.material.opacity=.8*a;sh.visible=a>.01}

/* ---- Taredesiba I: The Crown and the Light ---- */
FILMS.taredesiba={need:['taredesiba','archamus'],
  build(D){const S=D.S;D.sets={};D.looks={};const G=new THREE.Group();S.add(G);D.sets.timpur=G;
    D.looks.timpur={bg:new THREE.Color(0x8a9ab8),fog:new THREE.Fog(0xc8c0b8,40,220)};
    G.add(skyDome(skyTex([[0,'#142440'],[.34,'#4a6a9a'],[.46,'#b8c8d8'],[.5,'#ffd8a0'],[.53,'#e8b888'],[1,'#6a6058']])));
    const sun=glowS(0xfff0c0,70,.85);sun.position.set(0,10,-170);G.add(sun);
    G.add(new THREE.HemisphereLight(0xdfe8ff,0x6a5a4a,1.15));const k=new THREE.DirectionalLight(0xffe0b0,1.7);k.position.set(0,8,-20);G.add(k);const r=new THREE.DirectionalLight(0x6ff0ff,.8);r.position.set(-8,6,14);G.add(r);
    const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),LB(0xffffff,{map:grainTex([176,182,190],13)}));gr.rotation.x=-Math.PI/2;G.add(gr);
    /* the processional: pale flagstones edged with cyan light */
    bx2(G,4,.04,40,PH(0xd8dce4,{specular:0x8a9aaa,shininess:40}),0,.02,4);for(const s of[-1,1])bx2(G,.1,.06,40,new THREE.MeshBasicMaterial({color:0x6ff0ff}),s*2.05,.04,4);
    /* the city of Timpur round the plaza: pale towers with cyan crowns, domes */
    const R=C.mulberry(41),stone=LB(0xc8ccd4),glowC=0x6ff0ff;
    for(let i=0;i<26;i++){const a=i/26*Math.PI*2+R()*.1,d=48+R()*30,x=Math.sin(a)*d,z=Math.cos(a)*d-10;if(Math.abs(x)<14&&z<-30){}
      const h=10+R()*28;cy2(G,1.6+R()*1.4,2.4+R()*1.6,h,stone,x,h/2,z,8);const cr=new THREE.Mesh(new THREE.ConeGeometry(1.8,4,8),PH(0x9ab0c0,{emissive:0x1a4a50}));cr.position.set(x,h+2,z);G.add(cr);
      const gl=glowS(glowC,3.5,.7);gl.position.set(x,h+4.4,z);G.add(gl);if(i%3===0){const dm=new THREE.Mesh(new THREE.SphereGeometry(6,16,10,0,6.3,0,1.6),stone);dm.position.set(x*1.15,0,z*1.15);G.add(dm)}}
    /* cyan banners along the processional */
    for(let z=-4;z<=20;z+=6)for(const s of[-1,1]){const p=cy2(G,.07,.09,6,LB(0x2a2a34),s*11.5,3,z,5);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.6),new THREE.MeshLambertMaterial({color:0x2ee8f4,side:THREE.DoubleSide}));f.position.set(0,1.6,.75);f.rotation.y=Math.PI/2;p.add(f)}
    D.shaft=shaft2(G,0xffe8a0,2.4,80);D.shaft.position.set(0,0,-7);
    /* his host: ranks either side of the processional, facing the end of it */
    D.host=[];for(const s of[-1,1])for(let c=0;c<4;c++)for(let w=0;w<6;w++){const u=grunt2(D,'#2ee8f4',c===0&&w===0);if(u)D.host.push({u,x:s*(3.6+c*1.9),z:16-w*3.2,row:w})}
    D.ord=D.host.map(h=>h.u);
    D.A={tare:figure('taredesiba',2.3,true),arch:figure('archamus',3.5,true)};if(D.A.tare)try{crown(D.A.tare)}catch(e){}
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  shots:[
    {set:'timpur',ph:'host',dur:7,card:{g:'Timpur',t:'THE CROWN AND THE LIGHT',s:'The Taredesiban Empire · after the wars'},cam:[[16,11,30],[10,7,24],[0,1.5,0]]},
    {set:'timpur',ph:'walk',dur:5.5,cam:[[1.6,1.9,22],[1.2,1.9,12],'tare']},
    {set:'timpur',ph:'stop',who:TAR,text:'Hamadalia Prime. Mintropolis. Steca. Obra-Spira. Every war they brought us is won, and Timpur still stands.',cam:[[-1.4,2,-3.6],[-1.1,2.1,-3],'tare']},
    {set:'timpur',ph:'stop',who:TAR,text:'But I have not forgotten the night at the gates of the Conqrix, when I called out into the dark, and was answered.',cam:[[1.3,1.6,-2.2],[1,1.7,-2.6],'tare']},
    {set:'timpur',ph:'descend',dur:6,cam:[[0,2.4,8],[0,2.2,5.5],[0,4.5,-7]]},
    {set:'timpur',ph:'face',who:ARC,text:'King of Timpur. You have fought well for your children.',cam:[[.9,2.6,-3.4],[.7,2.7,-3.9],'arch']},
    {set:'timpur',ph:'face',who:TAR,text:'Only because you came when I called. I never thanked you.',cam:[[-1,1.7,-4.2],[-.8,1.8,-3.8],'tare']},
    {set:'timpur',ph:'bow',dur:6,cam:[[9,5,6],[7,4,3],[0,1.2,-4]]},
    {set:'timpur',ph:'bowed',who:TAR,text:'From this day, every king who wears this crown will remember whose light it was.',min:5,cam:[[1.6,.9,-2.8],[1.3,1,-3.1],'tare']},
    {set:'timpur',ph:'bowed',who:ARC,text:'Rise, Taredesiba. Your people will always have my light.',min:4.6,cam:[[-2.2,1.5,-1.8],[-1.9,1.7,-2.3],'arch']},
    {set:'timpur',ph:'rise',dur:7,end:true,cam:[[0,3,6],[0,13,22],[0,3,-6]]}],
  act(D,s,k,dt,once){const A=D.A,ph=s.ph,T=A.tare,Ar=A.arch,ord=['host','walk','stop','descend','face','bow','bowed','rise'].indexOf(ph);
    /* Taredesiba walks the processional, then stands, kneels and bows */
    const tz=ph==='host'?16:ph==='walk'?lerp(15,-2,ez(k/5.2)):-2.6;
    const tp=ph==='walk'?run(STAND,k*6.5,.42):ph==='bow'?mix(STAND,BOWK(T),ez((k-.4)/1.6)):ph==='bowed'?BOWK(T):ph==='rise'?mix(BOWK(T),STAND,ez((k-3.6)/1.8)):ph==='descend'?mix(STAND,P({head:-.35,lean:-.05}),ez(k/2)):STAND;
    put(T,0,0,tz,Math.PI,tp,talk(s,TAR,k));
    /* the host kneels behind him, row by row */
    for(const h of D.host){const kn=ph==='bow'?clamp((k-1-h.row*.35)/.8):ph==='bowed'?1:ph==='rise'?1-clamp((k-4.2-h.row*.2)/.8):0;
      const flinch=ph==='descend'?Math.max(0,Math.sin(clamp((k-2)/1.2)*Math.PI))*.2:0;gruntKneel(h.u,h.x,h.z,Math.PI,kn);if(flinch&&h.u)h.u.root.rotation.x=-flinch}
    /* the light comes down, and Archamus in it */
    const sa=ph==='descend'?clamp(k/1.2):ord>=4&&ph!=='rise'?.4:ph==='rise'?Math.max(0,1-clamp((k-3)/2)):0;shaftA(D.shaft,ph==='rise'?Math.max(sa,k<3?1:0):sa*(ph==='descend'?1:.7));
    if(ord>=3&&Ar){const y=ph==='descend'?lerp(24,0,eo(clamp((k-1.4)/3))):ph==='rise'?lerp(0,30,ez(clamp((k-2.2)/3.5))):0;
      const p=ph==='face'?mix(STAND,P({ra:-.6,raz:.4,la:-.2}),.6):ph==='bowed'&&s.who===ARC?mix(STAND,P({ra:-1.2,raz:.3,la:-.15,head:.2}),ez(k/1.2)):ph==='rise'?mix(P({ra:-1.2,raz:.3,head:.2}),STAND,ez(k/1.5)):STAND;
      put(Ar,0,y,-7,0,p,talk(s,ARC,k));fadeF(Ar,ph==='descend'?clamp((k-1.2)/1.2):ph==='rise'?1-clamp((k-4)/2):1)}
    if(ph==='descend'&&once('land',4.2)){spark2(new V3(0,.4,-7),{n:140,sp:6,up:3,c1:0xffe8a0,c2:0xffffff,life:1});E.flA=.55;$('#enFl').style.background='#fff4d0';C.blip(220,880,.8,'triangle',.06);C.blip(110,55,.9,'sine',.08)}
    if(ph==='bow'&&once('kneel',1.6))C.blip(160,80,.5,'triangle',.05)}};
BOOKS.taredesiba={id:'taredesiba',name:'Taredesiba I',sub:'First King of Timpur<br>Emperor of the Taredesibans',glow:['#0a6a74','#062e34'],rim:[0x6ff0ff,0x2ee8f4],emb:'rgba(140,250,255,.9)',pages:[
  `<div class="kk">Taredesiba I · The Ending</div><h3>The Crown and the Light</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">Taredesiba I came home from Obra-Spira with every war won. Hamadalia Prime, Mintropolis and Steca had fallen to him, and the castle of Tyromairon after them. No empire would march on Timpur again in his lifetime.</p>`,
  `<p>He had not forgotten who answered him at the gates of the Conqrix. Before his whole host, on the processional of Timpur, he knelt to Archamus, the Prime Good, and bowed his head, and his people knelt behind him.</p>
   <p>From that day, the Taredesibans have worshipped Archamus.</p>`,
  `<p>They keep no Order and no priesthood. Every ruler who has worn the crown of Timpur since, king or consul, has sworn to remember whose light it was, and that is their whole faith. They have kept it for twelve billion years.</p>
   <p>The Grek, who came to him far later, have never quite agreed with them about whose god he is.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Taredesiba I’s campaign is complete.</div>`]};

/* ---- Archamus: Finding Archiostal ---- */
FILMS.archamus={need:['archamushooded','grek','apolinothanatus'],
  build(D){const S=D.S;D.sets={};D.looks={};const mk=n=>{const G=new THREE.Group();S.add(G);D.sets[n]=G;return G};
    const gold=PH(0xe0b438,{specular:0xfff0b0,shininess:80,emissive:0x3a2600}),hull=PH(0x8a8e98,{specular:0xc8ccd8,shininess:50}),teal=new THREE.MeshBasicMaterial({color:0x5ff0e0});
    /* the Malana Prime system: Archiostal, the garden station, turning over Malana */
    {const G=mk('space');D.looks.space={bg:new THREE.Color(0x020309),fog:null};
      G.add(starsP(1600,320,57,1.5));const band=new THREE.Mesh(new THREE.PlaneGeometry(420,90),new THREE.MeshBasicMaterial({map:galaxyTex(77,'rgba(255,248,230,.9)',[170,190,255]),transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));band.position.set(0,40,-260);band.rotation.z=.3;G.add(band);
      G.add(new THREE.HemisphereLight(0x8a9ac0,0x101018,.7));const sunL=new THREE.DirectionalLight(0xfff4e0,2.2);sunL.position.set(60,30,40);G.add(sunL);
      const mt=(()=>{const R=C.mulberry(12),[c,g]=C.cvs(256,128);g.fillStyle='#2a5a7a';g.fillRect(0,0,256,128);for(let i=0;i<70;i++){g.fillStyle=R()<.5?'rgba(70,130,70,.8)':'rgba(220,230,240,.5)';g.beginPath();g.ellipse(R()*256,R()*128,8+R()*30,4+R()*10,R()*3,0,7);g.fill()}return C.tex(c)})();
      const malana=new THREE.Mesh(new THREE.SphereGeometry(55,48,32),new THREE.MeshPhongMaterial({map:mt,shininess:12}));malana.position.set(-70,-38,-150);G.add(malana);D.malana=malana;
      const st=new THREE.Group();G.add(st);D.station=st;
      /* the Sanctum Ring: a band of hull, glazed over, gold rims either side */
      const ring=new THREE.Mesh(new THREE.TorusGeometry(10,1.5,16,72),hull);ring.rotation.x=Math.PI/2;st.add(ring);
      const glaze=new THREE.Mesh(new THREE.TorusGeometry(10,1.25,12,72,Math.PI*2),new THREE.MeshPhongMaterial({color:0x3a7a4a,emissive:0x1a4a2a,shininess:90,specular:0xffffff}));glaze.rotation.x=Math.PI/2;glaze.scale.set(.985,.985,1.06);st.add(glaze);
      for(const s of[-1,1]){const rim=new THREE.Mesh(new THREE.TorusGeometry(10,.22,8,72),gold);rim.rotation.x=Math.PI/2;rim.position.y=s*1.35;st.add(rim)}
      /* the hub, its spokes, and the Spire of Archamus with its seven-sided crown */
      const hub=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,12),hull);st.add(hub);
      for(let i=0;i<4;i++){const a=i*Math.PI/2,sp=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,9,6),hull);sp.rotation.z=Math.PI/2;sp.rotation.y=a;sp.position.set(Math.cos(a)*4.9,0,-Math.sin(a)*4.9);st.add(sp)}
      const spire=new THREE.Mesh(new THREE.CylinderGeometry(.35,.9,18,10),hull);spire.position.y=9;st.add(spire);
      for(const y of[3,7,11,15]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.75-y*.025,.78-y*.025,.35,10),gold);b.position.y=y;st.add(b)}
      const crw=new THREE.Mesh(new THREE.CylinderGeometry(1.2,.5,1.3,7),gold);crw.position.y=18.4;st.add(crw);
      D.spireLight=glowS(0xffe8a0,9,0);D.spireLight.position.y=19.6;st.add(D.spireLight);
      /* the Seven Wards: long arms, each a city, fanning out from the ring and curving up like petals */
      const wt=winTex(12,40,5);
      for(let i=0;i<7;i++){const a=i/7*Math.PI*2,arm=new THREE.Group();arm.rotation.y=a;st.add(arm);
        const seg=(r0,len,tilt,yy)=>{const g=new THREE.Group();g.position.set(r0,yy,0);g.rotation.z=tilt;arm.add(g);
          const b=new THREE.Mesh(new THREE.BoxGeometry(len,1.1,2.6),new THREE.MeshPhongMaterial({color:0x6a6e78,map:wt,emissive:0xffffff,emissiveMap:wt,emissiveIntensity:.8,shininess:40}));b.position.x=len/2;g.add(b);
          for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.BoxGeometry(len,.08,.08),teal);e.position.set(len/2,.55,s*1.3);g.add(e)}
          for(let t=1;t<len-1;t+=1.6){const tw=new THREE.Mesh(new THREE.BoxGeometry(.6,.5+((t*7+i*3)%5)*.25,.7),hull);tw.position.set(t,.8,0);g.add(tw)}return g};
        seg(11,8,.12,0);const g2=seg(18.9,7,.42,.95);const tip=glowS(i%2?0x5ff0e0:0xffd890,2.6,.9);tip.position.set(7.2,0,0);g2.add(tip)}
      st.rotation.x=.08;
      /* his light, crossing the stars */
      D.streak=glowS(0xffe8a0,5,0);G.add(D.streak);D.trail=glowS(0xffd060,10,0);D.trail.scale.set(18,2.4,1);G.add(D.trail)}
    /* inside the Sanctum Ring: gardens and a lake under the glass, the hull walls either side, the ring curving up ahead */
    {const G=mk('garden');D.looks.garden={bg:new THREE.Color(0x05060c),fog:new THREE.Fog(0x7a8a9a,40,340)};
      G.add(starsP(900,300,23,1.4));const mal=glowS(0x7ab0e0,60,.5);mal.position.set(40,150,-180);G.add(mal);
      G.add(new THREE.HemisphereLight(0xd8e4ff,0x3a4a2a,1.15));const k=new THREE.DirectionalLight(0xfff0d8,1.4);k.position.set(10,30,10);G.add(k);
      const RR=260,cylG=new THREE.CylinderGeometry(RR,RR,90,120,1,true);const floor=new THREE.Mesh(cylG,new THREE.MeshLambertMaterial({color:0xffffff,map:grainTex([86,128,70],31,26,90),side:THREE.BackSide}));
      floor.rotation.z=Math.PI/2;floor.position.y=RR;G.add(floor);
      /* the far side of the ring, its gardens up over your head, and the hub and Spire at its centre */
      const hub=glowS(0xffe8a0,18,.6);hub.position.set(0,RR,0);G.add(hub);const sp=new THREE.Mesh(new THREE.CylinderGeometry(3,3,120,10),PH(0xc8a040,{emissive:0x3a2a08}));sp.rotation.z=Math.PI/2;sp.position.set(0,RR,0);G.add(sp);
      const R=C.mulberry(9);
      /* the hull walls, forty decks of lit windows, teal strips and gold buttresses */
      const wt=winTex(30,40,8,['#ffd890','#9ff0e8','#ffe8c0'],'#2a2c34',.75);wt.repeat.set(5,1);
      for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(2,90,240),new THREE.MeshLambertMaterial({color:0x8a8e98,map:wt,emissive:0xffffff,emissiveMap:wt,emissiveIntensity:.55}));w.position.set(s*44,40,-60);w.rotation.z=-s*.14;G.add(w);
        for(let z=40;z>-180;z-=24){const b=new THREE.Mesh(new THREE.BoxGeometry(3,60,2.4),gold);b.position.set(s*41,28,z);b.rotation.z=-s*.14;G.add(b)}
        for(let y=6;y<80;y+=14){const st=new THREE.Mesh(new THREE.BoxGeometry(.3,.4,240),teal);st.position.set(s*(42.6-y*.14),y,-60);G.add(st)}}
      /* the canopy's golden ribs, arching between the walls */
      for(let z=30;z>-180;z-=22){const rb=new THREE.Mesh(new THREE.TorusGeometry(48,.45,6,40,Math.PI),gold);rb.position.set(0,58,z);G.add(rb)}
      /* gardens: meadow, a winding lake, groves, lamps among the trees */
      const lakeM=PH(0x2a5a7a,{specular:0xffffff,shininess:100,emissive:0x081a24});
      for(const [x,z,w,d,r] of [[-14,-24,10,4,.3],[-4,-30,9,3.4,-.2],[7,-26,8,3.2,.4],[15,-19,7,3,-.5]]){const l=new THREE.Mesh(new THREE.CircleGeometry(1,32),lakeM);l.rotation.x=-Math.PI/2;l.rotation.z=r;l.scale.set(w,d,1);l.position.set(x,.03,z);G.add(l)}
      for(let i=0;i<70;i++){const x=(R()-.5)*76,z=12-R()*110;if(Math.abs(x)<9&&z>-14)continue;if(z<-16&&z>-34&&Math.abs(x)<20)continue;tree2(G,x,z,.9+R()*.9,R,[0x3a6a2a,0x4a7a32,0x2e5a28][i%3])}
      for(let i=0;i<10;i++){const x=(i%2?1:-1)*(6+R()*3),z=8-i*4;cy2(G,.06,.08,2.4,LB(0x3a3a40),x,1.2,z,5);const l=glowS(0xffe0a0,1.6,.8);l.position.set(x,2.5,z);G.add(l)}
      /* the temple city ahead: white walls, golden domes */
      for(let i=0;i<14;i++){const x=(R()-.5)*44,z=-50-R()*30,h=4+R()*10;bx2(G,4+R()*4,h,4+R()*4,LB(0xeee8d8),x,h/2,z,R()*.5);if(i%3===0){const dm=new THREE.Mesh(new THREE.SphereGeometry(2.6,14,10,0,6.3,0,1.6),gold);dm.position.set(x,h,z);G.add(dm)}}
      {const t=cy2(G,2.4,3.4,22,LB(0xeee8d8),0,11,-66,8);const c=new THREE.Mesh(new THREE.ConeGeometry(3,6,7),gold);c.position.set(0,25,-66);G.add(c)}
      D.shaft=shaft2(G,0xffe8a0,2,90);D.shaft.position.set(0,0,-4);D.apoF=glowS(0xfff4c8,6,0);G.add(D.apoF)}
    D.A={arch:figure('archamushooded',3.4,true),apo:figure('apolinothanatus',3.05,true)};
    for(let i=0;i<5;i++){const F=figure('grek',2.05,true);if(F){if(i!==2)F.mats.forEach(m=>m.color.lerp(new THREE.Color(['#8aa070','#a09070','#6a8a8a','#9a8a6a','#7a9a7a'][i]),.25));D.A['g'+i]=F}}
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt,s,k){if(D.station){D.station.rotation.y+=dt*.05;D.malana.rotation.y+=dt*.01}},
  shots:[
    {set:'space',ph:'far',dur:7.5,card:{g:'The Malana Prime System',t:'FINDING ARCHIOSTAL',s:'Archiostal · the garden station of the Grek'},cam:[[44,26,52],[36,20,44],[0,4,0]]},
    {set:'space',ph:'streak',dur:5.5,cam:[[28,9,34],[24,8,30],[0,3,0]]},
    {set:'garden',ph:'shaft',dur:6.5,fin:true,cam:[[0,4,22],[0,3,17],[0,5,-6]]},
    {set:'garden',ph:'stand',dur:4.5,cam:[[1.2,1.1,-.8],[1,1.4,-1.3],'arch']},
    {set:'garden',ph:'talk',who:GRK,text:'Who are you? No ship brought you here.',cam:[[-1.6,1.9,-1.2],[-1.3,1.9,-.7],'g2']},
    {set:'garden',ph:'talk',who:ARC,text:'No. I have been walking a long time, looking for somewhere worth keeping.',cam:[[1.2,2.4,-.8],[1,2.5,-1.4],'arch']},
    {set:'garden',ph:'talk',who:ARC,text:'You have grown a garden among the stars, and kept it alive. That is rarer than you know.',cam:[[-.8,2.5,-1.6],[-.6,2.6,-2],'arch']},
    {set:'garden',ph:'talk',who:GRK,text:'We built it to have somewhere to pray. But we never knew to whom.',cam:[[1.4,1.8,-.6],[1.1,1.8,-.2],'g2']},
    {set:'garden',ph:'talk',who:ARC,text:'Then I will guide you. Do good by the rules I give you, and this garden will never die.',min:5,cam:[[0,2.2,1.6],[0,2.4,.6],'arch']},
    {set:'garden',ph:'kneel',dur:5,cam:[[8,4.6,8],[6.4,3.8,6.4],[0,1,-2]]},
    {set:'garden',ph:'apo',who:ARC,text:'Apolinothanatus.',min:3.4,cam:[[3.3,2.6,-4.7],[3,2.65,-4.9],'arch']},
    {set:'garden',ph:'apo2',who:APO,text:'I am here, uncle.',min:3.2,cam:[[1.4,2.4,-4.2],[1.2,2.5,-4.8],'apo']},
    {set:'garden',ph:'apo2',who:ARC,text:'Watch over this place for me. Keep the light on.',cam:[[3.6,2.5,-5.2],[3.3,2.55,-5],'arch']},
    {set:'garden',ph:'apo2',who:APO,text:'Always.',min:3,fout:true,cam:[[.6,2.2,-4],[.5,2.3,-4.6],'apo']},
    {set:'space',ph:'lit',dur:8,fin:true,end:true,cam:[[30,14,38],[40,24,50],[0,8,0]]}],
  act(D,s,k,dt,once){const A=D.A,ph=s.ph;
    if(s.set==='space'){D.spireLight.material.opacity=ph==='lit'?clamp((k-1.2)/2)*.95:0;D.spireLight.scale.setScalar(ph==='lit'?9+Math.sin(k*3)*.6:9);
      const u=ph==='streak'?clamp(k/4.6):-1;D.streak.material.opacity=u>=0&&u<1?.95:0;D.trail.material.opacity=u>=0&&u<1?.55:0;
      if(u>=0){const p=new V3(-90,30,-60).lerp(new V3(0,19.6,0),ez(u));D.streak.position.copy(p);D.trail.position.copy(p).add(new V3(-6,1.8,-4));D.trail.material.rotation=-.32}
      if(ph==='streak'&&once('arrive',4.6)){spark2(new V3(0,19.6,0),{n:120,sp:5,up:1,c1:0xffe8a0,c2:0xffffff,life:1});E.flA=.4;$('#enFl').style.background='#fff4d0';C.blip(300,900,.6,'triangle',.05)}
      if(ph==='lit'&&once('kindle',1.2))C.blip(196,392,1.4,'triangle',.05);return}
    /* the Grek wardens, in a half-circle facing where he stands; then they kneel */
    const gp=[[-4.2,1.2],[-2.2,2.2],[0,2.6],[2.2,2.2],[4.2,1.2]],ko=['far','streak','shaft','stand','talk'].includes(ph)?0:1;
    gp.forEach(([x,z],i)=>{const F=A['g'+i];if(!F)return;const kk=ph==='kneel'?clamp((k-.6-i*.35)/.9):ko;const look=ph==='shaft'?P({head:-.55,lean:-.1}):STAND;
      put(F,x,0,z,[0,-4],kk>0?mix(look,BOWK(F),ez(kk)):look,i===2?talk(s,GRK,k):0)});
    /* his light comes down onto the lawn, and he stands in it, hooded */
    const sh=ph==='shaft'?clamp((k-1)/1.2)*(1-clamp((k-5.2)/1)):ph==='stand'?Math.max(0,.6-k*.3):0;shaftA(D.shaft,sh);
    if(ph!=='shaft'||k>4.6){const p=s.who===ARC?(s.text.startsWith('Then')?mix(STAND,P({ra:-1.5,raz:.5,la:-.2,head:.05}),ez(k/1.2)):s.text==='Apolinothanatus.'?mix(STAND,P({la:-1.3,laz:-.6,ra:-.2,head:-.1}),ez(k/.8)):mix(STAND,P({ra:-.5,raz:.3}),.5)):STAND;
      put(A.arch,0,0,-4,ph.startsWith('apo')?Math.atan2(3.5,-3):0,p,talk(s,ARC,k));fadeF(A.arch,ph==='shaft'?clamp((k-4.6)/.8):1)}
    if(ph==='shaft'&&once('land',4.6)){spark2(new V3(0,.3,-4),{n:120,sp:5,up:3,c1:0xffe8a0,c2:0xffffff,life:1});E.flA=.5;$('#enFl').style.background='#fff4d0';C.blip(220,660,.7,'triangle',.05)}
    /* Apolinothanatus comes in a flash of pale gold */
    if(ph==='apo'||ph==='apo2'){const land=ph==='apo'?clamp((k-1.4)/.6):1;D.apoF.position.set(3.5,1.6,-7);D.apoF.material.opacity=ph==='apo'?Math.max(0,Math.sin(clamp((k-1.2)/1)*Math.PI))*.9:0;
      if(land>0){put(A.apo,3.5,0,-7,[0,-4],ph==='apo'?mix(kneelOf(A.apo),STAND,ez(land)):mix(STAND,P({head:.25,ra:-.3,la:-.3}),s.text==='Always.'?ez(k/1):0),talk(s,APO,k));fadeF(A.apo,land)}
      if(ph==='apo'&&once('apo',1.5)){spark2(new V3(3.5,1,-7),{n:110,sp:6,up:2,c1:0xfff4c8,c2:0xffffff,life:.9});C.blip(500,1200,.4,'triangle',.05)}}}};
BOOKS.archamus={id:'archamushooded',name:'Archamus',sub:'The Prime Good',glow:['#8a6a10','#3a2c06'],rim:[0xffe27a,0xf4d630],emb:'rgba(255,230,140,.9)',pages:[
  `<div class="kk">Archamus · The Ending</div><h3>Finding Archiostal</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">Lord Zark was driven from the Solar Sanctum, and the Order of Archamus stood. Then Archamus went walking among the stars, looking for somewhere worth keeping.</p>`,
  `<p>In the Malana Prime system he found Archiostal: a garden station of the Grek, a ring of forest and lakes under glass, turning over the world of Malana. The Grek had built it to have somewhere to pray, and had never known to whom.</p>
   <p>He came to them hooded, and no Grek has ever seen his face.</p>`,
  `<p>He gave them rules, and did not explain them, and the Grek have followed them ever since. His priesthood, the Order of Archamus, came to control Archiostal, and through it the Grek Empire. The Spire at its heart still carries his light.</p>
   <p>He left Apolinothanatus to watch over the station, and the Vector of Light keeps the light on there still.</p>`,
  `<p>Scholars aboard Archiostal still argue about what Archamus is: a god, the last of some older species, or something stranger than either. The Grek themselves do not argue. They simply listen.</p>
   <p>His brother has never stopped waiting for him.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Archamus’s campaign is complete.</div>`]};

/* ---- Lord Zark: A Prince Corrupted ---- */
FILMS.lordzark={need:['lordzark','prince'],
  build(D){const S=D.S;D.sets={};D.looks={};const G=new THREE.Group();S.add(G);D.sets.hall=G;
    D.looks.hall={bg:new THREE.Color(0x05040a),fog:new THREE.Fog(0x0a0712,16,80)};
    D.hemi=new THREE.HemisphereLight(0x5a6a9a,0x140a10,.75);G.add(D.hemi);const moon=new THREE.DirectionalLight(0x9ab0ff,1.1);moon.position.set(-12,14,4);G.add(moon);
    D.red=new THREE.PointLight(0xff2a10,0,30,1.4);D.red.position.set(0,5,-11);G.add(D.red);
    const stone=LB(0x4a4650),dark=LB(0x24222a),goldM=PH(0xc8962e,{specular:0xfff0b0,shininess:70,emissive:0x2a1a04});
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(22,44),LB(0xffffff,{map:grainTex([70,66,76],27,18,10)}));fl.rotation.x=-Math.PI/2;fl.position.z=-8;G.add(fl);
    bx2(G,3.2,.03,32,LB(0x6a0c14),0,.02,-6);for(const s of[-1,1])bx2(G,.12,.04,32,goldM,s*1.66,.03,-6);
    for(const s of[-1,1]){bx2(G,.6,16,44,stone,s*10,8,-8);
      /* tall windows, and the moonlight falling through them */
      for(let z=6;z>-22;z-=7){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.2,7),new THREE.MeshBasicMaterial({color:0x6a80c8}));w.position.set(s*9.68,6.5,z);w.rotation.y=-s*Math.PI/2;G.add(w);
        const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,12),new THREE.MeshBasicMaterial({color:0x8aa0ff,transparent:true,opacity:.09,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));b.position.set(s*6.6,4,z);b.rotation.set(0,-s*Math.PI/2,s*.55);G.add(b)}}
    bx2(G,20,16,.6,stone,0,8,-28);bx2(G,20,.6,44,dark,0,16,-8);
    /* columns down both sides of the hall */
    for(let z=6;z>=-20;z-=6.5)for(const s of[-1,1]){cy2(G,.55,.65,11,stone,s*5.8,5.5,z,12);bx2(G,1.6,.5,1.6,dark,s*5.8,11.1,z);bx2(G,1.6,.4,1.6,dark,s*5.8,.2,z)}
    /* the dais, the throne and the banners of the house behind it */
    for(let i=0;i<3;i++)bx2(G,7-i*1.4,.3,3.4-i*.6,dark,0,.15+i*.3,-23.4-i*.3);
    const th=new THREE.Group();th.position.set(0,.9,-24.6);G.add(th);bx2(th,1.5,.45,1.2,goldM,0,.45,0);bx2(th,1.5,2.8,.25,goldM,0,1.6,-.5);bx2(th,1.15,.12,.9,LB(0x8a1020),0,.72,.05);
    for(const s of[-1,1]){bx2(th,.2,.8,1.1,goldM,s*.8,.75,0);const f=new THREE.Mesh(new THREE.ConeGeometry(.16,.5,4),goldM);f.position.set(s*.62,3.25,-.5);th.add(f)}
    const emb=(()=>{const [c,g]=C.cvs(128,256);g.fillStyle='#5a0a12';g.fillRect(0,0,128,256);g.strokeStyle='#d8a838';g.lineWidth=6;g.beginPath();g.arc(64,90,34,0,7);g.stroke();g.beginPath();g.moveTo(64,40);g.lineTo(64,140);g.moveTo(14,90);g.lineTo(114,90);g.stroke();g.fillStyle='#d8a838';g.fillRect(0,236,128,20);return C.tex(c)})();
    for(const x of[-5,0,5]){const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,6.5),new THREE.MeshLambertMaterial({map:emb,side:THREE.DoubleSide}));b.position.set(x,9,-27.6);G.add(b)}
    /* braziers along the carpet: they gutter when he comes */
    D.braz=[];for(const z of[2,-8,-17])for(const s of[-1,1]){cy2(G,.12,.22,1.4,dark,s*3.4,.7,z,6);const f=glowS(0xff9a40,2.2,.9);f.position.set(s*3.4,1.8,z);G.add(f);D.braz.push({f,ph:z*1.3+s})}
    D.bl=[new THREE.PointLight(0xff9a40,1.4,18,1.6),new THREE.PointLight(0xff9a40,1.4,18,1.6)];D.bl[0].position.set(0,2.5,-8);D.bl[1].position.set(0,2.5,-17);D.bl.forEach(l=>G.add(l));
    /* the dark he comes out of */
    D.mist=glowS(0x200006,26,0);D.mist.position.set(0,4,-10);G.add(D.mist);D.eyes=glowS(0xff3010,1.4,0);G.add(D.eyes);
    D.A={zark:figure('lordzark',4.6,true),prince:figure('prince',1.95,true)};
    /* his eyes: the irises, which the dark will light */
    D.iris=[];if(D.A.prince)D.A.prince.model.traverse(o=>{if(o.isMesh&&/^(Iris|Pupil)/.test(o.name)&&o.material.emissive){D.iris.push(o.material)}});
    for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt,s,k){const dim=s.dim??1;for(const b of D.braz){const fl=1+Math.sin(E.t*11+b.ph)*.08+Math.sin(E.t*23+b.ph*2)*.05;b.f.scale.setScalar(2.2*fl*(.25+.75*dim));b.f.material.opacity=.9*(.3+.7*dim)}D.bl.forEach(l=>l.intensity=1.4*dim)},
  shots:[
    {set:'hall',ph:'open',dur:7.5,card:{g:'Aridaxx · 1780 AD',t:'A PRINCE CORRUPTED',s:'Alphinos Keep'},cam:[[0,4,10],[0,3,0],[0,1.6,-22]]},
    {set:'hall',ph:'alone',who:PRN,text:'One day. One day all of this will be mine.',cam:[[1.6,1.9,-15.4],[1.3,1.9,-15.9],[0,1.9,-24]]},
    {set:'hall',ph:'gutter',dur:3.8,dim:.3,cam:[[-3.5,2.2,-11],[-3,2.4,-12],[0,1.6,-18]]},
    {set:'hall',ph:'voice',who:ZRK,text:'One day? Your father is in good health, little prince. He could sit on that throne for another sixty years.',dim:.3,cam:[[-.9,1.75,-16.4],[-.7,1.8,-16.9],'prince']},
    {set:'hall',ph:'voice',who:PRN,text:'Who is there? Show yourself! Guards!',dim:.3,cam:[[1.1,1.75,-16.6],[.9,1.78,-16.9],'prince']},
    {set:'hall',ph:'emerge',dur:5,dim:.22,cam:[[1.4,1,-19.8],[1.1,1.2,-19.6],[0,3,-12]]},
    {set:'hall',ph:'speak',who:ZRK,text:'They will not come. They cannot hear me. Only you can.',dim:.22,cam:[[1.8,3.6,-17.4],[1.5,3.7,-17],'zark']},
    {set:'hall',ph:'speak',who:ZRK,text:'You were born one step below that throne, and they expect you to wait there all your life. Is that what you want?',dim:.22,cam:[[-3.6,2.6,-15.6],[-3.3,2.6,-16],'prince']},
    {set:'hall',ph:'speak',who:PRN,text:'No.',min:3,dim:.22,cam:[[.4,1.7,-16.6],[.35,1.72,-16.9],'prince']},
    {set:'hall',ph:'close',who:ZRK,text:'Then stop waiting. Take it. I will show you how.',dim:.22,cam:[[3.4,2.4,-16],[3,2.4,-15.6],[0,2.3,-16.4]]},
    {set:'hall',ph:'close',who:PRN,text:'And what do you want in return?',dim:.22,cam:[[-1.2,1.75,-16.7],[-1,1.78,-16.9],'prince']},
    {set:'hall',ph:'close',who:ZRK,text:'Only to watch.',min:4.2,laugh:true,dim:.22,cam:[[1.8,3.2,-17.2],[1.5,3.3,-16.9],'zark']},
    {set:'hall',ph:'turn',dur:8.5,dim:.5,end:true,cam:[[0,2,-12],[0,3.4,-8],[0,1.8,-23]]}],
  act(D,s,k,dt,once){const A=D.A,ph=s.ph,Pz=-18;
    /* the prince: at the foot of the dais, facing the throne; then round to face the dark */
    const back=['voice','emerge','speak','close'].includes(ph)&&!(ph==='voice'&&s.who===ZRK&&k<1.6);
    let pf=back?0:Math.PI,pp=s.who===PRN&&s.text.startsWith('Who')?mix(STAND,GUARD,ez(k/.6)):ph==='emerge'?mix(GUARD,P({lean:-.15,head:-.3,ra:-.5,la:-.5}),ez((k-1.5)/1.5)):STAND;
    if(ph==='voice'&&s.who===ZRK){pf=Math.PI-ez(clamp((k-1.4)/1))*Math.PI}
    if(ph==='alone')pp=mix(STAND,P({ra:-.7,raz:.25,head:-.2}),ez(k/1.5));
    let pz=Pz,py=0;
    if(ph==='turn'){/* he turns back to the throne, walks up the dais and sits */const w=clamp((k-2.8)/2.8);pf=k<2.8?ez(clamp((k-.4)/1))*Math.PI:Math.PI;pz=lerp(Pz,-24.3,ez(w));py=lerp(0,.9,clamp((k-3.8)/1.4));
      pp=w<1?(w>0?run(STAND,k*6,.35):STAND):mix(STAND,SEAT,ez((k-5.6)/1));if(k>5.6)pf=0}
    put(A.prince,0,py,pz,pf,pp,talk(s,PRN,k));
    /* the neck: the snap to one side, then the smile of someone who has decided */
    const snap=ph==='turn'?(k<2.6?clamp((k-1.6)/.12)*.42*(1-clamp((k-2.3)/.4)*.3):0):0;if(snap&&A.prince)bend(A.prince,'head',snap,AZ);
    for(const m of D.iris){m.emissive.setRGB(ph==='close'&&s.laugh?clamp(k/2)*.9:ph==='turn'?.9*(1-clamp((k-6)/2)):0,0,0)}
    /* Lord Zark, out of the dark */
    const zin=ph==='emerge'?clamp((k-.6)/2.4):['speak','close'].includes(ph)?1:ph==='turn'?1-clamp((k-.2)/2.2):0;
    D.red.intensity=zin*3.2;D.mist.material.opacity=Math.max(ph==='gutter'?clamp(k/3)*.5:ph==='voice'?.5:0,zin*.7);
    D.eyes.material.opacity=ph==='voice'&&s.who===ZRK?clamp((k-2)/1)*.9:0;D.eyes.position.set(0,4.2,-11.5);
    if(zin>0){const zz=ph==='close'?-15.2:ph==='emerge'?lerp(-10,-14.2,ez(zin)):-14.2,lean=ph==='close'?.32:0;
      const zp=ph==='emerge'?mix(P({head:.3}),P({ra:-.6,la:-.6,raz:.5,laz:.5,head:-.05}),ez(zin)):s.laugh?Object.assign({},P({ra:-.5,la:-.5,raz:.6,laz:.6}),{head:-.3+Math.sin(k*9)*.05*(k>.6&&k<3?1:0),lean:-.08}):P({ra:-.9,raz:.35,la:-.35,laz:.4,lean,head:.25});
      put(A.zark,0,0,zz,Math.PI,zp,talk(s,ZRK,k));fadeF(A.zark,zin);
      const wing=ph==='emerge'?ez(zin)*.6:.6;if(A.zark){bend(A.zark,'lw',-wing,UP);bend(A.zark,'rw',wing,UP);bend(A.zark,'tail',Math.sin(E.t*1.3)*.2,UP)}}
    if(ph==='gutter'&&once('g',.3))C.blip(140,60,1.2,'sawtooth',.04);
    if(ph==='emerge'&&once('e',.6))C.blip(70,40,1.6,'sawtooth',.07);
    if(s.laugh)for(const t of[.8,1.15,1.5,1.85])if(once('l'+t,t))C.blip(130,90,.2,'sawtooth',.05);
    if(ph==='turn'&&once('snap',1.6))C.blip(1600,400,.05,'square',.06)}};
BOOKS.lordzark={id:'lordzark',name:'Lord Zark',sub:'The Prime Evil',glow:['#8a1010','#3a0606'],rim:[0xff3a20,0xe8222a],emb:'rgba(255,110,70,.9)',pages:[
  `<div class="kk">Lord Zark · The Ending</div><h3>A Prince Corrupted</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">Lord Zark rarely acts with his own hands. He whispers, bargains and offers power to people who are already reaching for it, then watches what they become.</p>`,
  `<p>In 1780 AD, in the throne hall of Alphinos Keep on Aridaxx, he found a prince young, proud and impatient, standing one step below a throne he had already decided was his.</p>
   <p>The prince’s name is not written here. Those who survived what came after still lower their voices when they say it.</p>`,
  `<p>Zark did not take the throne for him. He only showed him how. A cult grew out of that night, and called itself by Zark’s name.</p>
   <p>Zark himself was never found. His followers insist he was never there at all, and that this is exactly how he prefers it.</p>`,
  `<p>He has opposed his brother Archamus for longer than any species has kept records. His sons still serve him, the ones who have not turned.</p>
   <p>He asks nothing of them in return. Only to watch.</p><div class="end">THE END</div><div class="sig"></div><div class="done">Lord Zark’s campaign is complete.</div>`]};

/* ---- The Prime Secretary: Returning Home ---- */
/* the mother: built for this film, sitting up in bed with her newborn in her arms */
function mkMother(){const g=new THREE.Group(),skin=LB(0xe6c0a2),gown=LB(0xbcd0e2),hair=LB(0x4a2c1a,{flatShading:true}),wrap=LB(0xf6f1e6);
  const body=new THREE.Group();g.add(body);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,.62,12),gown);t.position.y=.31;body.add(t);
  const sh=new THREE.Mesh(new THREE.SphereGeometry(.21,12,8,0,6.3,0,1.5),gown);sh.position.y=.58;sh.scale.set(1.18,.5,.78);body.add(sh);
  const nk=new THREE.Mesh(new THREE.CylinderGeometry(.05,.058,.12,8),skin);nk.position.y=.68;body.add(nk);
  const head=new THREE.Group();head.position.y=.72;body.add(head);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.11,16,12),skin);hd.scale.set(.88,1.08,.94);hd.position.y=.1;head.add(hd);
  const hr=new THREE.Mesh(new THREE.IcosahedronGeometry(.15,1),hair);hr.position.set(0,.17,-.065);hr.scale.set(1.04,.86,.95);head.add(hr);
  /* a 1980 perm: curls round the sides and back of her head, clear of her face */
  for(let i=0;i<12;i++){const a=1.15+i*.36,c=new THREE.Mesh(new THREE.IcosahedronGeometry(.055,0),hair);c.position.set(Math.sin(a)*.12,.05+(i%2)*.03,Math.cos(a)*.1-.03);head.add(c)}
  for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(.045,0),hair);c.position.set(-.08+i*.04,.235,.03);head.add(c)}
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.011,6,4),LB(0x2a1a14));e.position.set(s*.036,.115,.098);head.add(e)}
  const ms=new THREE.Mesh(new THREE.BoxGeometry(.04,.006,.01),LB(0xa86a64));ms.position.set(0,.055,.1);head.add(ms);
  /* the baby, swaddled across her arms, his head in the crook of her left elbow */
  const baby=new THREE.Group();baby.position.set(.02,.43,.21);baby.rotation.z=.18;body.add(baby);
  const bw=new THREE.Mesh(new THREE.SphereGeometry(.085,14,10),wrap);bw.scale.set(2,1,1.05);baby.add(bw);
  const hood=new THREE.Mesh(new THREE.SphereGeometry(.072,12,10),wrap);hood.position.set(-.16,.03,0);baby.add(hood);
  const bf=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),LB(0xf2c8b4));bf.position.set(-.168,.032,.042);baby.add(bf);
  const bh=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),LB(0xf2c8b4));bh.position.set(-.07,.075,.07);baby.add(bh);
  /* her arms, limb by limb from shoulder to elbow to hand, round him */
  const limb=(a,b2,r,m)=>{const A3=new V3(...a),B3=new V3(...b2),d=B3.clone().sub(A3),o=new THREE.Mesh(new THREE.CylinderGeometry(r*.9,r,d.length(),8),m);o.position.copy(A3).add(B3).multiplyScalar(.5);o.quaternion.setFromUnitVectors(UP,d.normalize());body.add(o);
    const j=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m);j.position.copy(B3);body.add(j)};
  limb([.2,.57,0],[.25,.34,.1],.05,gown);limb([.25,.34,.1],[.0,.38,.27],.04,skin);
  limb([-.2,.57,0],[-.25,.36,.1],.05,gown);limb([-.25,.36,.1],[.06,.45,.28],.04,skin);
  for(const p of[[.0,.38,.27],[.06,.45,.28]]){const hn=new THREE.Mesh(new THREE.SphereGeometry(.042,8,6),skin);hn.position.set(...p);body.add(hn)}
  return {root:g,body,head,baby}}
FILMS.primesecretary={need:['primesecretary'],
  build(D){const S=D.S;D.sets={};D.looks={};const mk=n=>{const G=new THREE.Group();S.add(G);D.sets[n]=G;return G};
    /* Norwich at night, in the rain: the hospital, its lit windows, sodium lamps on a wet street */
    {const G=mk('street');D.looks.street={bg:new THREE.Color(0x0a0c14),fog:new THREE.Fog(0x14161e,14,90)};
      G.add(skyDome(skyTex([[0,'#04050a'],[.4,'#0c1018'],[.5,'#3a2a24'],[.53,'#1a1614'],[1,'#08080a']])));
      G.add(new THREE.HemisphereLight(0x5a6a8a,0x1a1410,.55));
      const road=new THREE.Mesh(new THREE.PlaneGeometry(200,200),PH(0x1a1a20,{specular:0x5a5a6a,shininess:60,map:grainTex([40,40,46],3,10,40)}));road.rotation.x=-Math.PI/2;G.add(road);
      bx2(G,80,.16,4,LB(0x4a4a50),0,.08,-6);bx2(G,80,.16,.2,LB(0x6a6a70),0,.12,-4);
      const wt=winTex(18,6,4,['#f4e8c0','#e8f0e8','#ffe0a0'],'#2a2620',.6);
      const blk=new THREE.Mesh(new THREE.BoxGeometry(46,16,14),new THREE.MeshLambertMaterial({color:0x8a7a6a,map:wt,emissive:0xffffff,emissiveMap:wt,emissiveIntensity:.7}));blk.position.set(0,8,-16);G.add(blk);
      bx2(G,46.4,.6,14.4,LB(0x5a4a40),0,16.2,-16);bx2(G,10,4,4,LB(0x9a8a7a),0,2,-8.4);
      const sg=new THREE.Mesh(new THREE.PlaneGeometry(8,1.6),new THREE.MeshBasicMaterial({map:signTex(['NORWICH HOSPITAL','MATERNITY'],{h:192,bg:'#103a8a'})}));sg.position.set(0,4.6,-6.36);G.add(sg);
      const door=new THREE.Mesh(new THREE.PlaneGeometry(3,2.6),new THREE.MeshBasicMaterial({color:0xf4ecd0}));door.position.set(0,1.3,-6.38);G.add(door);
      const dl=new THREE.PointLight(0xfff0d0,1.6,14,1.5);dl.position.set(0,2.4,-5);G.add(dl);
      /* sodium lamps */
      for(const x of[-18,-6,6,18]){cy2(G,.08,.12,6,LB(0x3a3a40),x,3,-3.6,6);bx2(G,1.2,.12,.3,LB(0x3a3a40),x+.5,6,-3.6);const l=glowS(0xffa040,3.2,.85);l.position.set(x+1,5.85,-3.6);G.add(l)}
      for(const x of[-12,12]){const pl=new THREE.PointLight(0xff9a3a,2.2,22,1.4);pl.position.set(x,5.6,-3);G.add(pl)}
      /* a car of the time, parked at the kerb */
      {const c=new THREE.Group();c.position.set(-9,0,-1.6);G.add(c);const pm=PH(0x8a4a1a,{specular:0x8a8a8a,shininess:60});bx2(c,4.2,.7,1.7,pm,0,.6,0);bx2(c,2.4,.6,1.6,pm,-.2,1.2,0);bx2(c,2.3,.5,1.62,new THREE.MeshPhongMaterial({color:0x1a2030,shininess:90,specular:0xffffff}),-.2,1.2,0);
        for(const [x,z] of[[-1.4,.86],[1.4,.86],[-1.4,-.86],[1.4,-.86]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.24,12),LB(0x111111));w.rotation.x=Math.PI/2;w.position.set(x,.34,z);c.add(w)}}
      D.rainS=rain2(G,1400,60,16,24,7)}
    /* the ward: a quiet room at night, a bedside lamp, rain on the window, the clock on the wall */
    {const G=mk('ward');D.looks.ward={bg:new THREE.Color(0x0e1014),fog:null};
      G.add(new THREE.HemisphereLight(0x6a7a90,0x2a2420,.55));
      const lamp=new THREE.PointLight(0xffc880,2.6,9,1.4);lamp.position.set(-2,1.4,-2.4);G.add(lamp);const win=new THREE.DirectionalLight(0x7a9aff,.45);win.position.set(2,3,-6);G.add(win);
      D.chainL=new THREE.PointLight(0xffd27a,0,4,1.6);G.add(D.chainL);
      const fl=new THREE.Mesh(new THREE.PlaneGeometry(8,8),LB(0xffffff,{map:grainTex([170,176,150],15,16,6)}));fl.rotation.x=-Math.PI/2;G.add(fl);
      const wallM=LB(0xa8c0aa),tileM=LB(0x7a9a86);
      bx2(G,8,3.2,.1,wallM,0,1.6,-3.5);bx2(G,8,1.1,.12,tileM,0,.55,-3.44);bx2(G,.1,3.2,8,wallM,-3.6,1.6,0);bx2(G,.12,1.1,8,tileM,-3.54,.55,0);bx2(G,.1,3.2,8,wallM,3.6,1.6,0);bx2(G,.12,1.1,8,tileM,3.54,.55,0);
      bx2(G,8,.1,8,LB(0xd8d8d0),0,3.2,0);bx2(G,1.4,.06,.2,new THREE.MeshBasicMaterial({color:0x5a6a6a}),0,3.12,0);
      /* the window: night outside, orange streetlight, rain running down */
      const wn=(()=>{const R=C.mulberry(3),[c,g]=C.cvs(128,128);const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#0a0e1a');gr.addColorStop(.7,'#1a1a24');gr.addColorStop(1,'#4a2a14');g.fillStyle=gr;g.fillRect(0,0,128,128);
        const r=g.createRadialGradient(90,100,2,90,100,40);r.addColorStop(0,'rgba(255,170,70,.8)');r.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=r;g.fillRect(0,0,128,128);
        g.strokeStyle='rgba(200,210,230,.25)';for(let i=0;i<40;i++){const x=R()*128,y=R()*128;g.beginPath();g.moveTo(x,y);g.lineTo(x+R()*2-1,y+6+R()*14);g.stroke()}return C.tex(c)})();
      const w=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.4),new THREE.MeshBasicMaterial({map:wn}));w.position.set(1.8,1.85,-3.43);G.add(w);
      for(const [x,y,ww,hh] of[[1.8,2.58,1.96,.08],[1.8,1.12,1.96,.08],[.86,1.85,.08,1.5],[2.74,1.85,.08,1.5],[1.8,1.85,.05,1.4]])bx2(G,ww,hh,.06,LB(0xe8e8e0),x,y,-3.4);
      for(const s of[-1,1]){const cu=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.8),new THREE.MeshLambertMaterial({color:0xd8a8a0,side:THREE.DoubleSide}));cu.position.set(1.8+s*1.15,1.75,-3.36);G.add(cu)}
      /* the bed: a cream metal frame, white sheets, a cellular blanket */
      const frame=LB(0xe8e2d0),bedX=-.7;
      bx2(G,1.1,.18,2.2,LB(0xf4f4f0),bedX,.62,-2.2);bx2(G,1.16,.1,1.5,LB(0xc8b8d8),bedX,.74,-1.75);bx2(G,1.18,.34,.05,LB(0xc8b8d8),bedX,.58,-1.02);
      for(const [x,z] of[[-.55,-3.3],[.55,-3.3],[-.55,-1.1],[.55,-1.1]])cy2(G,.03,.03,.62,frame,bedX+x,.31,z,6);
      bx2(G,1.16,.9,.05,frame,bedX,1,-3.32);bx2(G,1.16,.5,.05,frame,bedX,.75,-1.08);
      const pil=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),LB(0xffffff));pil.scale.set(1,.3,.5);pil.position.set(bedX,.9,-3.1);pil.rotation.x=-.9;G.add(pil);
      /* the bedside cabinet, its lamp, a cot by the bed, the clock */
      bx2(G,.5,.7,.45,LB(0xd8d0b8),-1.9,.35,-2.9);cy2(G,.04,.06,.4,LB(0x8a7a5a),-1.9,.9,-2.9,6);const sd=new THREE.Mesh(new THREE.ConeGeometry(.22,.24,12,1,true),LB(0xf0e0b0,{side:THREE.DoubleSide,emissive:0x6a5020}));sd.position.set(-1.9,1.16,-2.9);G.add(sd);
      const lg=glowS(0xffd890,1.2,.7);lg.position.set(-1.9,1.06,-2.9);G.add(lg);
      bx2(G,.5,.04,.8,frame,.55,.62,-2.4);const cot=new THREE.Mesh(new THREE.BoxGeometry(.48,.32,.78),new THREE.MeshPhongMaterial({color:0xdfefff,transparent:true,opacity:.35,shininess:100}));cot.position.set(.55,.8,-2.4);G.add(cot);
      for(const [x,z] of[[.33,-2.75],[.77,-2.75],[.33,-2.05],[.77,-2.05]])cy2(G,.015,.015,.6,frame,x,.3,z,5);
      const ck=new THREE.Mesh(new THREE.CircleGeometry(.24,24),LB(0xf8f8f0));ck.position.set(-1,2.5,-3.43);G.add(ck);const rim=new THREE.Mesh(new THREE.TorusGeometry(.24,.025,6,24),LB(0x2a2a2a));rim.position.copy(ck.position);G.add(rim);
      D.hh=new THREE.Mesh(new THREE.BoxGeometry(.02,.13,.01),LB(0x111111));D.hh.geometry.translate(0,.06,0);D.hh.position.set(-1,2.5,-3.41);G.add(D.hh);
      D.mh=new THREE.Mesh(new THREE.BoxGeometry(.014,.19,.01),LB(0x111111));D.mh.geometry.translate(0,.09,0);D.mh.position.set(-1,2.5,-3.405);G.add(D.mh);
      /* the door, ajar, the corridor light behind it */
      bx2(G,.06,2.2,1.1,LB(0x8a9aa8),3.0,1.1,1.8,.6);const cl=new THREE.Mesh(new THREE.PlaneGeometry(1,2.2),new THREE.MeshBasicMaterial({color:0xe8f0e0}));cl.position.set(3.54,1.1,1.6);cl.rotation.y=-Math.PI/2;G.add(cl);
      D.mom=mkMother();D.mom.root.position.set(bedX,.7,-2.75);D.mom.body.rotation.x=-.38;G.add(D.mom.root);
      D.dust=glowS(0xffd27a,3,0);G.add(D.dust)}
    D.A={ps:figure('primesecretary',2.2,true)};for(const k in D.A)if(D.A[k])S.add(D.A[k].root)},
  tick(D,dt,s,k){rainStep(D.rainS,dt);const T=3*3600+12*60+E.t*.5;D.hh.rotation.z=-T/43200*Math.PI*2;D.mh.rotation.z=-(T%3600)/3600*Math.PI*2;
    if(s.set==='ward'&&Math.floor(E.t)!==D.tk){D.tk=Math.floor(E.t);C.blip(2400,2200,.02,'square',.012)}},
  shots:[
    {set:'street',ph:'out',dur:7.5,card:{g:'Norwich, East Anglia',t:'RETURNING HOME',s:'Norwich Hospital · 1980 AD'},cam:[[-14,9,14],[-10,6,10],[0,3,-10]]},
    {set:'street',ph:'walk',dur:6,cam:[[-3,1.3,1.6],[0,1.5,1],'ps']},
    {set:'ward',ph:'room',dur:6,fin:true,cam:[[2.8,2.2,2.8],[2.4,2,2.4],[-.7,1,-2.6]]},
    {set:'ward',ph:'hold',who:MTH,text:'There you are. There you are, little one.',cam:[[.3,1.55,-1.3],[.2,1.5,-1.5],[-.7,1.12,-2.6]]},
    {set:'ward',ph:'him',dur:5,cam:[[-1.6,1.3,-2.2],[-1.5,1.32,-2.3],[-.7,1.8,.4]]},
    {set:'ward',ph:'hold',who:MTH,text:'Your dad’s gone to ring your nan. He’ll be back in a minute.',cam:[[.3,2.5,1.6],[.25,2.45,1.4],[-.7,1.05,-2.6]]},
    {set:'ward',ph:'face',dur:5.5,cam:[[-.4,1.85,-1.2],[-.45,1.9,-1],'ps']},
    {set:'ward',ph:'hold',who:MTH,text:'Welcome home.',min:4,cam:[[.05,1.5,-1.5],[-.02,1.46,-1.68],[-.7,1.22,-2.62]]},
    {set:'ward',ph:'go',dur:7.5,end:true,cam:[[2.6,2,2.4],[3,2.3,3],[-.7,1.2,-1.6]]}],
  act(D,s,k,dt,once){const A=D.A,ph=s.ph,M=D.mom;
    if(s.set==='street'){/* he walks up the wet pavement to the doors */const x=ph==='out'?-14:lerp(-8,-.6,clamp(k/5.6)),moving=ph==='walk'&&k<5.6;put(A.ps,x,.16,-5.4,moving?Math.PI/2:Math.PI,moving?run(STAND,k*5,.32):STAND);if(ph==='out')A.ps.root.visible=false;return}
    /* the mother rocks him, and looks down at him; she never looks up */
    if(M){M.body.rotation.z=Math.sin(E.t*1.3)*.03;M.baby.rotation.y=Math.sin(E.t*1.3)*.08;M.head.rotation.x=.42+Math.sin(E.t*.6)*.03+(s.who===MTH?Math.sin(k*9)*.012:0);M.head.rotation.y=-.12}
    /* the Prime Secretary, at the foot of her bed: still, his face unmoving, his chains faintly lit */
    const here=ph!=='room'||k>2.4,gone=ph==='go'?clamp((k-2)/2.2):0;
    if(here&&gone<1){put(A.ps,-.7,0,.35,[-.7,-3],STAND);if(ph==='go'&&k>.8&&k<2){A.ps.yaw=lerp(Math.PI,Math.PI*1.9,ez((k-.8)/1.2));A.ps.root.rotation.y=A.ps.yaw}fadeF(A.ps,ph==='room'?clamp((k-2.4)/1.6):1-gone)}
    D.chainL.position.set(-.7,1.2,.6);D.chainL.intensity=here?(1-gone)*(.5+Math.sin(E.t*1.7)*.15):0;
    D.dust.position.set(-.7,1.2,.35);D.dust.material.opacity=ph==='go'?Math.sin(gone*Math.PI)*.6:0;
    if(ph==='go'&&once('gone',2.2)){spark2(new V3(-.7,1.2,.35),{n:90,sp:1.5,up:1.5,c1:0xffd27a,c2:0xfff4d0,life:1.4,g:1});C.blip(880,660,.9,'triangle',.02)}
    if(ph==='room'&&once('in',2.6))C.blip(392,392,.6,'sine',.015)}};
BOOKS.primesecretary={id:'primesecretary',name:'Josiah Richards',sub:'The Prime Secretary',glow:['#7a6020','#2e2408'],rim:[0xffd27a,0xd9a72e],emb:'rgba(255,220,140,.9)',pages:[
  `<div class="kk">The Prime Secretary · The Ending</div><h3>Returning Home</h3><div class="orn">◆ ◆ ◆</div>
   <p class="dc">In a timeline that no longer exists, a civil servant from Norwich became the first Prime Secretary of the United Kingdom. When his wife was taken from him, he reset everything, from the Earth to the Laniakea Supercluster, and began it all again.</p>`,
  `<p>Whatever he became in doing so, he did not come back as a man. His sons were born in the new beginning, the Prime Evil and the Prime Good, and their sons after them, and he let them make war on each other for longer than any species has kept records.</p>`,
  `<p>Then, when the universe he had begun again reached 1980 AD, he went home.</p>
   <p>In a hospital in Norwich, on a wet night, a woman sat up in bed with her newborn son in her arms. The Prime Secretary stood at the foot of her bed and watched them, and nothing in his face moved. She never saw him.</p>`,
  `<p>The records do not say who the child grew up to be. Under <em>Children</em>, the few that survive the reset read only: [Redacted].</p>
   <p>He has never broken a rule he wrote himself, and he wrote all of them.</p><div class="end">THE END</div><div class="sig"></div><div class="done">The Prime Secretary’s campaign is complete.</div>`]};
const shotLen2=s=>s.dur||Math.max(s.min||0,2.2+(s.text||'').length/16.5);
function next2(){F2.i++;F2.k=0;F2.fired=new Set();F2.first=true}
function film2(dt){
  const D=F2.D,s=D.shots[F2.i],L=shotLen2(s);F2.k+=dt;
  if(F2.k>=L){if(F2.i+1<D.shots.length){next2();return film2(0)}toBook();return}
  const k=F2.k,first=F2.first;F2.first=false;
  if(F2.set!==s.set){F2.set=s.set;for(const n in D.sets)D.sets[n].visible=n===s.set;const lk=D.looks[s.set];D.S.background=lk.bg.clone();D.S.fog=lk.fog}
  for(const n in D.A)if(D.A[n]){D.A[n].root.visible=false;D.A[n].root.scale.setScalar(1)}for(const u of D.ord||[])if(u)u.root.visible=false;
  const once=(n,at)=>{if(k>=at&&!F2.fired.has(n)){F2.fired.add(n);return true}return false};
  D.act(D,s,k,dt,once);D.tick?.(D,dt,s,k);stepP(F2.P,dt);
  /* the camera */
  {const [p0,p1,tg]=s.cam,u=ez(k/L),p=new V3(...p0).lerp(new V3(...p1),u),F=typeof tg==='string'?D.A[tg]:null;
    const T=F?wp(F.J.head?.o,new V3()).add(new V3(0,.1,0)):new V3(...tg);if(first)F2.look.copy(T);else F2.look.lerp(T,1-Math.exp(-dt*5));
    E.shake=Math.max(0,E.shake-dt*2.2);const sh=E.shake*.07;cam.position.set(p.x+(Math.random()-.5)*sh,p.y+(Math.random()-.5)*sh,p.z);cam.lookAt(F2.look)}
  /* the words, the title cards, and the fades */
  {const sub=$('#enSub'),on=!!s.text&&k>.25&&k<L-.3;if(on&&E.lineFor!==F2.i){E.lineFor=F2.i;$('#enWho').textContent=s.who;$('#enWho').style.color=WHO[s.who]||'#fff';$('#enLine').textContent=s.text}sub.classList.toggle('on',on);
    const ti=$('#enTitle');if(s.card&&E.cardFor!==F2.i){E.cardFor=F2.i;ti.innerHTML=`<span class="gold">${s.card.g}</span>${s.card.t?`<span class="chrome">${s.card.t}</span>`:''}${s.card.s?`<small>${s.card.s}</small>`:''}`}
    ti.classList.toggle('on',!!s.card&&k>.9&&k<L-1.1)}
  E.flA=Math.max(0,(E.flA||0)-dt*2.6);$('#enFl').style.opacity=E.flA;
  const bl=F2.i===0&&k<1.2?1-k/1.2:s.fin&&k<.8?1-k/.8:(s.fout||s.end)&&k>L-1.2?(k-(L-1.2))/1.2:0;$('#enBl').style.opacity=clamp(bl);
  C.renderer.render(D.S,cam);
}
function start2(kind){const D=FILMS[kind];F2.D=D;
  if(!D.S){D.S=new THREE.Scene();D.build(D);F2.P=D.P=mkP(D.S)}else F2.P=D.P;
  F2.i=-1;F2.set=null;E.lineFor=E.cardFor=-1;E.flA=0;E.shake=0;F2.look=new V3();E.phase='film2';next2()}

/* ---------------- playing it ---------------- */
const NEED=['obsidnia','taredesiba','horpmala','alenia','hamadalia','gorer'];
const TITLE0=$('#enTitle').innerHTML;
/* kind: whose ending. Obsidnia's, or one of the films above (the Tyro brothers', Primercer's, Taredesiba I's, Archamus's,
   Lord Zark's and the Prime Secretary's); anything else plays Obsidnia's */
function start(kind,done){
  if(!FILMS[kind])kind='obsidnia';E.kind=kind;
  E.done=done;E.phase='load';E.t=0;C.show('ending');
  $('#enFilm').style.display='';$('#enBook').className='';$('#enBl').style.opacity=1;$('#enSub').classList.remove('on');$('#enTitle').classList.remove('on');$('#enTitle').innerHTML=TITLE0;
  const need=FILMS[kind]?FILMS[kind].need:NEED;
  let left=need.length;const go=()=>{if(--left)return;
    if(FILMS[kind]){try{start2(kind)}catch(e){console.error(e);toBook()}return}
    try{build()}catch(e){console.error(e)}
    if(!Z||!A){toBook();return}
    E.phase='film';E.i=-1;E.flA=0;E.shake=0;E.stop=E.slow=0;E.crack=0;E.flinchQ=[];E.look=new V3();Z.hot=0;next()};
  for(const id of need){const r=C.ROSTER.find(x=>x.id===id)||{id,file:`models/${id}.js`};C.getModel(r,go)}
}
function frame(dt){E.t+=dt;if(E.phase==='film')film(dt);else if(E.phase==='film2')film2(dt);else if(E.phase==='book')bookFrame(dt);else{C.renderer.setClearColor(0,1);C.renderer.clear()}}
function key(k){
  if(E.phase==='film'){if(k==='ok'){C.sfx.move();if(E.i+1<SHOTS.length)next();else toBook()}else if(k==='back'){C.sfx.back();toBook()}}
  else if(E.phase==='film2'){if(k==='ok'){C.sfx.move();if(F2.i+1<F2.D.shots.length)next2();else toBook()}else if(k==='back'){C.sfx.back();toBook()}}
  else if(E.phase==='book'&&!E.out){if(k==='ok'||k==='right')turn();else if(k==='back'){C.sfx.back();E.out=.001}}
}
window.OBE={start,frame,key,dbg:()=>({E,Z,A,H,SHOTS,S,cam,fx,F2,FILMS})};
})();
