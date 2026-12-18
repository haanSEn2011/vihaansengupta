/* Low-poly 3D city for the "What I've built" stage. Needs THREE (r128) loaded first. */
window.City=(function(){
let rigX=0,rigY=0,R,S,C,canvas,labelsEl,B,onPick,onBeam,ready=false;
const feats=[],labels=[],cars=[];let carMesh,beamCol,beamLight,beamRing,tgt,zoom=1,zt=1,dist0=1500,lastW=0,lastH=0;
const BLOCK=170,ROAD=40,STEP=BLOCK+ROAD,N=5; // blocks from -N..N
// featured building block positions (bx,bz)
const SPOT={cue:[-2,-1],plainsight:[-1,-2],science:[-2,-2],avtv:[-2,1],tks:[1,-2],library:[0,2],badminton:[2,0],studymon:[1,1]};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const isWater=(bx,bz)=>bx-bz>=6;
const isBeach=(bx,bz)=>bx-bz===5;
const isWet=(bx,bz)=>Math.abs(bx)>N||Math.abs(bz)>N||isWater(bx,bz)||isBeach(bx,bz);

function mat(c,o={}){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.82,metalness:0,flatShading:true},o))}

function init(cv,lab,builds,pick,beam){
 canvas=cv;labelsEl=lab;B=builds;onPick=pick;onBeam=beam;
 R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75));
 R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
 R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 S=new THREE.Scene();S.fog=new THREE.Fog(0xdde8e8,2800,7000);
 C=new THREE.PerspectiveCamera(26,1,10,9000);
 tgt=new THREE.Vector3(-160,0,-160);

 // light: warm low sun + sky fill
 S.add(new THREE.HemisphereLight(0xbcd9f5,0xd4a87e,.42));
 const sun=new THREE.DirectionalLight(0xffc183,2.05);sun.position.set(-900,620,520);sun.castShadow=true;
 const sc=sun.shadow.camera;sc.left=-1350;sc.right=1350;sc.top=1350;sc.bottom=-1350;sc.near=100;sc.far=3200;
 sun.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=1.2;
 S.add(sun);S.add(sun.target);
 const fill=new THREE.DirectionalLight(0x8fb6ff,.28);fill.position.set(600,300,-500);S.add(fill);

 const span=(2*N+1)*STEP+400;
 // ground: asphalt only under land blocks, so the coast follows the city instead of a grey square
 const tiles=[],ring=[];
 for(let bx=-N-1;bx<=N+1;bx++)for(let bz=-N-1;bz<=N+1;bz++){
  const edge=Math.abs(bx)>N||Math.abs(bz)>N;
  if(isWater(bx,bz))continue;
  if(edge){ring.push([bx*STEP,bz*STEP]);continue}
  if(!isBeach(bx,bz))tiles.push([bx*STEP,bz*STEP]);
 }
 const groundM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0x34393f,{flatShading:false,roughness:.95}),tiles.length);
 {const m=new THREE.Matrix4(),q0=new THREE.Quaternion(),p0=new THREE.Vector3(),s0=new THREE.Vector3();
  tiles.forEach((t,i)=>{m.compose(p0.set(t[0],-4,t[1]),q0,s0.set(STEP,8,STEP));groundM.setMatrixAt(i,m)})}
 groundM.receiveShadow=true;S.add(groundM);
 // water + beach
 const water=new THREE.Mesh(new THREE.PlaneGeometry(span*1.6,span*1.6),new THREE.MeshStandardMaterial({color:0x2f9fb7,roughness:.18,metalness:.15}));
 water.rotation.x=-Math.PI/2;water.position.set(0,-6,0);S.add(water);

 const box=new THREE.BoxGeometry(1,1,1);box.translate(0,.5,0);
 const slabs=[],bld=[],roofs=[],trees=[],dashes=[],grass=[],sand=[];
 for(let bx=-N;bx<=N;bx++)for(let bz=-N;bz<=N;bz++){
  const x=bx*STEP,z=bz*STEP;
  if(isWater(bx,bz))continue;
  if(isBeach(bx,bz)){sand.push([x,z]);continue}
  const key=Object.keys(SPOT).find(k=>SPOT[k][0]===bx&&SPOT[k][1]===bz);
  const centre=bx===0&&bz===0;
  slabs.push([x,z]);
  if(centre){grass.push([x,z,BLOCK-24]);continue}
  if(key){grass.push([x,z,BLOCK-30]);continue}
  const park=rnd()<.1;
  if(park){grass.push([x,z,BLOCK-24]);for(let i=0;i<9;i++)trees.push([x+(rnd()-.5)*(BLOCK-50),z+(rnd()-.5)*(BLOCK-50),.8+rnd()*.6]);continue}
  // 2x2 lots
  const dc=Math.hypot(bx,bz);
  for(let lx=0;lx<2;lx++)for(let lz=0;lz<2;lz++){
   const cx=x+(lx-.5)*BLOCK/2,cz=z+(lz-.5)*BLOCK/2;
   const w=44+rnd()*24,d=44+rnd()*24;
   const tall=Math.max(.25,1.25-dc*.14);
   const h=(16+Math.pow(rnd(),1.6)*150)*tall+10;
   bld.push([cx,cz,w,h,d]);
   if(rnd()<.55)roofs.push([cx+(rnd()-.5)*w*.4,h,cz+(rnd()-.5)*d*.4,6+rnd()*10,4+rnd()*6,6+rnd()*10]);
  }
  // street trees
  for(let i=0;i<4;i++){const s=i<2?-1:1;const along=(i%2?1:-1)*BLOCK*.3;
   if(i<2)trees.push([x+along,z+s*(BLOCK/2-8),.6+rnd()*.3]);else trees.push([x+s*(BLOCK/2-8),z+along,.6+rnd()*.3]);}
 }
 // block slabs (sidewalk)
 const slabM=new THREE.InstancedMesh(box,mat(0xcbc3b4,{flatShading:false}),slabs.length);
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sv=new THREE.Vector3();
 slabs.forEach((s,i)=>{m4.compose(v.set(s[0],0,s[1]),q.identity(),sv.set(BLOCK,2,BLOCK));slabM.setMatrixAt(i,m4)});
 slabM.receiveShadow=true;S.add(slabM);
 const grM=new THREE.InstancedMesh(box,mat(0x7fbf5f,{flatShading:false}),grass.length);
 grass.forEach((g,i)=>{m4.compose(v.set(g[0],2,g[1]),q.identity(),sv.set(g[2],.6,g[2]));grM.setMatrixAt(i,m4)});grM.receiveShadow=true;S.add(grM);
 ring.forEach(r=>{sand.push(r);if(rnd()<.45)for(let k=0;k<2;k++)trees.push([r[0]+(rnd()-.5)*STEP*.6,r[1]+(rnd()-.5)*STEP*.6,.7+rnd()*.4])});
 const sandM=new THREE.InstancedMesh(box,mat(0xf0d9a6,{flatShading:false}),sand.length);
 sand.forEach((g,i)=>{m4.compose(v.set(g[0],-2,g[1]),q.identity(),sv.set(STEP,4,STEP));sandM.setMatrixAt(i,m4)});sandM.receiveShadow=true;S.add(sandM);
 // filler buildings
 const PAL=[0xf1e2c6,0xe8a47a,0xd9734f,0x7fb3c8,0x5d8fb8,0xf0bf4c,0xa5c8a2,0xece6da,0xc66a55,0x8db6dc,0xf2d2ae,0x6f9c8c,0xe7d9bd,0xb8836a];
 const bM=new THREE.InstancedMesh(box,mat(0xffffff),bld.length);const col=new THREE.Color();
 bld.forEach((b,i)=>{m4.compose(v.set(b[0],2,b[1]),q.identity(),sv.set(b[2],b[3],b[4]));bM.setMatrixAt(i,m4);bM.setColorAt(i,col.setHex(PAL[(rnd()*PAL.length)|0]))});
 bM.castShadow=bM.receiveShadow=true;S.add(bM);
 // window bands: thin darker boxes slightly larger than every 3rd building
 const wb=bld.filter((b,i)=>i%3===0&&b[3]>60);
 const wM=new THREE.InstancedMesh(box,mat(0x5f7f93,{roughness:.35,metalness:.2}),wb.length*3);let wi=0;
 wb.forEach(b=>{for(let k=1;k<=3;k++){const y=b[3]*k/4;m4.compose(v.set(b[0],y,b[1]),q.identity(),sv.set(b[2]+1.2,3,b[4]+1.2));wM.setMatrixAt(wi++,m4)}});
 wM.count=wi;wM.castShadow=true;S.add(wM);
 const rM=new THREE.InstancedMesh(box,mat(0xb8b2a8),roofs.length);
 roofs.forEach((r,i)=>{m4.compose(v.set(r[0],r[1]+2,r[2]),q.identity(),sv.set(r[3],r[4],r[5]));rM.setMatrixAt(i,m4)});rM.castShadow=true;S.add(rM);
 // trees
 const can=new THREE.IcosahedronGeometry(1,0);can.translate(0,1,0);
 const tM=new THREE.InstancedMesh(can,mat(0xffffff),trees.length);
 const trunk=new THREE.CylinderGeometry(.18,.22,1,5);trunk.translate(0,.5,0);
 const tkM=new THREE.InstancedMesh(trunk,mat(0x8a6a4a),trees.length);
 const TP=[0x5fae4e,0x6dbb57,0x4f9e47,0x7cc35e];
 trees.forEach((t,i)=>{const s=9*t[2];m4.compose(v.set(t[0],2+s*.9,t[1]),q.identity(),sv.set(s,s*1.15,s));tM.setMatrixAt(i,m4);tM.setColorAt(i,col.setHex(TP[i%4]));
  m4.compose(v.set(t[0],2,t[1]),q.identity(),sv.set(s*.6,s*1.1,s*.6));tkM.setMatrixAt(i,m4)});
 tM.castShadow=true;tkM.castShadow=true;S.add(tM);S.add(tkM);
 // lane dashes
 for(let i=-N;i<N;i++){const rc=(i+.5)*STEP;for(let k=-N*STEP;k<=N*STEP;k+=34){const kb=Math.round(k/STEP);
  if(!isWet(i,kb)&&!isWet(i+1,kb))dashes.push([rc,k,0]);if(!isWet(kb,i)&&!isWet(kb,i+1))dashes.push([k,rc,1])}}
 const dM=new THREE.InstancedMesh(box,new THREE.MeshBasicMaterial({color:0xe8e2c8}),dashes.length);
 dashes.forEach((d,i)=>{m4.compose(v.set(d[0],.3,d[1]),q.identity(),d[2]?sv.set(14,.2,2):sv.set(2,.2,14));dM.setMatrixAt(i,m4)});S.add(dM);
 // cars
 const CP=[0xe8473b,0xf4f1ea,0x2e3a46,0x3c78d8,0xf2b134,0x9aa4ad,0x1f8a70];
 const nCars=90;carMesh=new THREE.InstancedMesh(box,mat(0xffffff,{roughness:.5}),nCars);carMesh.castShadow=true;
 for(let i=0;i<nCars;i++){const ax=rnd()<.5;const lane=((rnd()*2*N)|0)-N+.5;const dir=rnd()<.5?1:-1;
  cars.push({ax,c:lane*STEP+dir*9,p:(rnd()-.5)*2*N*STEP,dir,sp:28+rnd()*30});carMesh.setColorAt(i,col.setHex(CP[i%CP.length]))}
 S.add(carMesh);

 // featured buildings
 B.forEach((b,i)=>{const sp=SPOT[b.k];if(!sp)return;const g=new THREE.Group();g.position.set(sp[0]*STEP,2,sp[1]*STEP);g.userData.b=i;build(b.k,g);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});S.add(g);feats.push(g);
  const el=document.createElement('button');el.className='clab';el.type='button';el.innerHTML=`<b></b><span></span>`;el.querySelector('b').textContent=b.name;el.querySelector('span').textContent=b.tag;
  el.addEventListener('click',e=>{e.stopPropagation();onPick&&onPick(i)});labelsEl.appendChild(el);labels.push({el,g,h:g.userData.h||120});
 });
 // beam in the plaza
 const bg=new THREE.CylinderGeometry(9,13,700,32,1,true);bg.translate(0,350,0);
 const tex=document.createElement('canvas');tex.width=4;tex.height=256;const tc=tex.getContext('2d');const gr=tc.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'rgba(170,255,210,0)');gr.addColorStop(.6,'rgba(150,240,195,.22)');gr.addColorStop(1,'rgba(150,240,195,.6)');tc.fillStyle=gr;tc.fillRect(0,0,4,256);
 beamCol=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tex),transparent:true,depthWrite:false,side:THREE.DoubleSide}));S.add(beamCol);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(30,34,6,40),mat(0xf2f0ea,{flatShading:false}));base.position.y=3;base.castShadow=base.receiveShadow=true;S.add(base);
 beamRing=new THREE.Mesh(new THREE.TorusGeometry(46,1.6,8,64),new THREE.MeshBasicMaterial({color:0x7fe0ad,transparent:true,opacity:.7}));beamRing.rotation.x=-Math.PI/2;beamRing.position.y=4;S.add(beamRing);
 beamLight=new THREE.PointLight(0xc8ffe0,1.2,420,1.6);beamLight.position.set(0,60,0);S.add(beamLight);
 beamCol.userData.beam=true;base.userData.beam=true;
 const bl=document.createElement('button');bl.className='clab beam';bl.type='button';bl.innerHTML='<b>Follow Vihaan</b><span>Links</span>';bl.addEventListener('click',e=>{e.stopPropagation();onBeam&&onBeam(e.clientX,e.clientY)});labelsEl.appendChild(bl);
 labels.push({el:bl,g:base,h:150});
 feats.push(base);
 ready=true;resize();
}

function build(k,g){
 const add=(geo,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
 const bx=(w,h,d)=>{const b=new THREE.BoxGeometry(w,h,d);b.translate(0,h/2,0);return b};
 const plinth=(w,c=0xeae6dd)=>add(bx(w,3,w),mat(c,{flatShading:false}));
 if(k==='cue'){plinth(130);const glass=mat(0xd9473b,{roughness:.32,metalness:.25});const frame=mat(0xf5efe6);
  add(bx(78,300,78),glass);for(let i=1;i<10;i++)add(bx(80,3,80),frame,0,i*30);add(bx(56,40,56),frame,0,300);add(bx(4,46,4),mat(0x222222),0,340);g.userData.h=390}
 if(k==='plainsight'){plinth(130);const wht=mat(0xfbfbf8);const tl=mat(0x8fd3d0,{roughness:.3,metalness:.2});
  const c=new THREE.CylinderGeometry(42,42,210,28);c.translate(0,105,0);add(c,wht);
  for(let i=1;i<7;i++){const r=new THREE.CylinderGeometry(42.6,42.6,5,28);r.translate(0,i*30,0);add(r,tl)}
  const t=new THREE.CylinderGeometry(30,42,22,28);t.translate(0,210,0);add(t,tl);g.userData.h=260}
 if(k==='science'){plinth(120);add(bx(90,70,90),mat(0xcfc3f2));const d=new THREE.SphereGeometry(30,16,10,0,Math.PI*2,0,Math.PI/2);d.translate(0,70,0);add(d,mat(0xf4f1ff,{roughness:.4}));g.userData.h=130}
 if(k==='avtv'){plinth(120);add(bx(96,90,80),mat(0x3d434a));add(bx(98,6,82),mat(0xe8473b),0,60);
  const m=new THREE.CylinderGeometry(1.6,2.6,120,6);m.translate(0,150,0);add(m,mat(0xdedede));
  const dish=new THREE.SphereGeometry(16,12,8,0,Math.PI*2,0,Math.PI/2.6);const dm=add(dish,mat(0xf2f2f2,{side:THREE.DoubleSide}),26,96,10);dm.rotation.x=Math.PI*.75;g.userData.h=220}
 if(k==='tks'){plinth(120);add(bx(84,150,84),mat(0x3f63d6,{roughness:.3,metalness:.25}));for(let i=1;i<6;i++)add(bx(86,2.5,86),mat(0xe9eefc),0,i*25);add(bx(60,14,60),mat(0xe9eefc),0,150);g.userData.h=190}
 if(k==='library'){plinth(140,0xe9e1cf);add(bx(130,12,90),mat(0xf2e8d6));add(bx(118,46,78),mat(0xead6b6),0,12);
  for(let i=0;i<7;i++){const c=new THREE.CylinderGeometry(3.4,3.8,44,8);c.translate(0,34,0);add(c,mat(0xfaf6ee),-54+i*18,0,44)}
  const roof=new THREE.CylinderGeometry(0,74,26,4,1);roof.rotateY(Math.PI/4);roof.scale(1.25,1,.85);roof.translate(0,71,0);add(roof,mat(0xc9846a));g.userData.h=110}
 if(k==='badminton'){add(bx(150,2,90),mat(0x2f8f62,{flatShading:false}));const wl=new THREE.MeshBasicMaterial({color:0xffffff});
  [[0,-44,150,1.5],[0,44,150,1.5],[-74,0,1.5,90],[74,0,1.5,90],[0,0,1.5,90],[-38,0,1.5,90],[38,0,1.5,90]].forEach(l=>add(bx(l[2],.4,l[3]),wl,l[0],2,l[1]));
  add(bx(1.5,16,94),mat(0xf5f5f5,{transparent:true,opacity:.75}),0,2);add(bx(1,1,96),mat(0xffffff),0,18);
  add(bx(150,14,22),mat(0xd8d2c6),0,0,-66);add(bx(150,8,14),mat(0xd8d2c6),0,14,-70);g.userData.h=60}
 if(k==='studymon'){plinth(120);add(bx(80,40,80),mat(0xf3efe4));add(bx(84,5,84),mat(0x6cc24e),0,40);
  // a little pixel pet on the roof
  const pm=mat(0x8fdc6a),dk=mat(0x26402a);const vx=(x,y,z,m=pm)=>add(bx(8,8,8),m,x*8,45+y*8,z*8);
  [[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[1,1,0],[-1,1,0],[0,2,0],[1,2,0],[-1,2,0],[-1,3,0],[1,3,0],[0,0,1],[0,1,1],[0,0,-1],[0,1,-1]].forEach(p=>vx(...p));
  vx(-.6,1.6,.62,dk);vx(.6,1.6,.62,dk);g.userData.h=110}
}

function resize(){if(!ready)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;if(w===lastW&&h===lastH)return;lastW=w;lastH=h;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}

let pv;
function update(p,now,dt){
 if(!ready)return;resize();
 zoom+=(zt-zoom)*Math.min(1,(dt||.016)*9);
 const e=p*p*(3-2*p);
 const mob=innerWidth<700;
 const dist=(mob?2900:2250)*(2.3-e*1.3)/zoom;
 const elev=(82-e*30-rigY*1.6)*Math.PI/180,az=Math.PI/4+rigX*.035;
 C.position.set(tgt.x+Math.cos(elev)*Math.cos(az)*dist,tgt.y+Math.sin(elev)*dist,tgt.z+Math.cos(elev)*Math.sin(az)*dist);
 C.lookAt(tgt);
 // cars
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sv=new THREE.Vector3(),lim=N*STEP;
 cars.forEach((c,i)=>{c.p+=c.dir*c.sp*dt;if(c.p>lim)c.p=-lim;if(c.p<-lim)c.p=lim;
  const lb=Math.floor(c.c/STEP),ab=Math.round(c.p/STEP),wet=c.ax?(isWet(ab,lb)||isWet(ab,lb+1)):(isWet(lb,ab)||isWet(lb+1,ab)),k=wet?0:1;
  if(c.ax)m4.compose(v.set(c.p,2,c.c),q.identity(),sv.set(16*k,7*k,8*k));else m4.compose(v.set(c.c,2,c.p),q.identity(),sv.set(8*k,7*k,16*k));carMesh.setMatrixAt(i,m4)});
 carMesh.instanceMatrix.needsUpdate=true;
 beamRing.scale.setScalar(1+Math.sin(now*.002)*.05);beamRing.material.opacity=.5+Math.sin(now*.002)*.15;
 R.render(S,C);
 // labels
 pv=pv||new THREE.Vector3();const w=canvas.clientWidth,h=canvas.clientHeight;
 labels.forEach(l=>{l.g.getWorldPosition(pv);pv.y+=l.h+18;pv.project(C);
  const on=pv.z<1&&pv.x>-1.2&&pv.x<1.2&&pv.y>-1.2&&pv.y<1.2;
  l.el.style.opacity=on?Math.min(1,Math.max(0,(p-.5)*3)):0;
  l.el.style.transform=`translate(${((pv.x+1)/2*w).toFixed(1)}px,${((1-pv.y)/2*h).toFixed(1)}px) translate(-50%,-100%)`});
}
function pan(dx,dy){ // screen pixels
 if(!ready)return;const k=(C.position.distanceTo(tgt))/900;
 const r=new THREE.Vector3(1,0,-1).normalize(),u=new THREE.Vector3(-1,0,-1).normalize();
 tgt.addScaledVector(r,-dx*k).addScaledVector(u,dy*k*1.25);
 const L=N*STEP*.8;tgt.x=Math.max(-L,Math.min(L,tgt.x));tgt.z=Math.max(-L,Math.min(L,tgt.z));
}
function setZoom(f){zt=Math.max(.6,Math.min(2.4,zt*f))}
function pick(x,y){ // client coords relative to canvas
 if(!ready)return-2;const r=canvas.getBoundingClientRect();const m=new THREE.Vector2((x-r.left)/r.width*2-1,-((y-r.top)/r.height)*2+1);
 const rc=new THREE.Raycaster();rc.setFromCamera(m,C);const hit=rc.intersectObjects(feats,true)[0];if(!hit)return-1;
 let o=hit.object;while(o&&o.userData.b===undefined&&!o.userData.beam)o=o.parent;if(!o)return-1;return o.userData.beam?-3:o.userData.b;
}
return{init,update,pan,setZoom,pick,setRig(x,y){rigX=x;rigY=y},get ready(){return ready}};
})();
