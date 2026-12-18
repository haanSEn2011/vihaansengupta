{
const cv=document.getElementById('orbs');
const host=cv.parentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.outputEncoding=THREE.sRGBEncoding;

const S=new THREE.Scene();
const C=new THREE.PerspectiveCamera(32,1,.1,200);
C.position.set(0,0,30);

// lights: studio key, cool fill, red rims
S.add(new THREE.AmbientLight(0xffffff,.04));
const key=new THREE.DirectionalLight(0xffffff,1.6);key.position.set(-8,12,14);S.add(key);
const fill=new THREE.DirectionalLight(0x9fb4ff,.5);fill.position.set(10,-6,8);S.add(fill);
const rim=new THREE.PointLight(0xff2b1c,4,45,1.2);rim.position.set(12,4,-6);S.add(rim);
const rim2=new THREE.PointLight(0xff2b1c,2.5,40,1.2);rim2.position.set(-12,-8,-4);S.add(rim2);

const geo=new THREE.SphereGeometry(1,64,48);
const black=new THREE.MeshPhysicalMaterial({color:0x050506,roughness:.16,metalness:.2,clearcoat:1,clearcoatRoughness:.08});
const red=new THREE.MeshPhysicalMaterial({color:0xe0180c,roughness:.28,metalness:0,clearcoat:.8,clearcoatRoughness:.12,emissive:0x2a0200});

const N=window.innerWidth<700?20:30, balls=[];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let i=0;i<N;i++){
  const r=(.7+rnd()*1.25)*(window.innerWidth<700?.62:1);
  const m=new THREE.Mesh(geo,i%7===3?red:black);
  m.scale.setScalar(r);
  const a=rnd()*Math.PI*2,d=22+rnd()*14;
  const p=new THREE.Vector3(Math.cos(a)*d,Math.sin(a)*d*.7,(rnd()-.5)*10);
  if(reduce)p.set((rnd()-.5)*10,(rnd()-.5)*7,(rnd()-.5)*4);
  m.position.copy(p);S.add(m);
  balls.push({m,r,v:new THREE.Vector3()});
}

const mouse=new THREE.Vector3(999,999,0), ray=new THREE.Raycaster(), plane=new THREE.Plane(new THREE.Vector3(0,0,1),0), ndc=new THREE.Vector2();
addEventListener('pointermove',e=>{
  const b=host.getBoundingClientRect();
  ndc.set(((e.clientX-b.left)/b.width)*2-1,-((e.clientY-b.top)/b.height)*2+1);
  ray.setFromCamera(ndc,C);ray.ray.intersectPlane(plane,mouse);
},{passive:true});
host.addEventListener('pointerleave',()=>mouse.set(999,999,0));

let cx=0,cy=0;
function size(){
  const w=host.clientWidth,h=host.clientHeight;
  R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();
  cx=w>900?12.5:w>600?8:7; cy=w>900?.5:8.6; // cluster sits clear of the title
  C.position.z=w<700?40:30;
}
const ro=new ResizeObserver(size);ro.observe(host);size();

const tmp=new THREE.Vector3();
function step(dt){
  for(const b of balls){
    const p=b.m.position;
    tmp.set(cx-p.x,cy-p.y,-p.z).multiplyScalar(1.6*dt); b.v.add(tmp);
    tmp.subVectors(p,mouse);tmp.z=0;const d=tmp.length(),reach=b.r+3.2;
    if(d<reach){tmp.normalize().multiplyScalar((reach-d)*14*dt);b.v.add(tmp);}
  }
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
    const a=balls[i],b=balls[j];tmp.subVectors(a.m.position,b.m.position);
    const d=tmp.length(),min=a.r+b.r;
    if(d<min&&d>1e-4){tmp.multiplyScalar((min-d)/d*.5);a.m.position.add(tmp);b.m.position.sub(tmp);
      tmp.multiplyScalar(.6);a.v.add(tmp);b.v.sub(tmp);}
  }
  for(const b of balls){b.v.multiplyScalar(Math.pow(.06,dt));b.m.position.addScaledVector(b.v,dt*6);}
}

let run=true,last=performance.now();
new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run){last=performance.now();loop();}}).observe(host);
function loop(){
  if(!run)return;
  const now=performance.now(),dt=Math.min((now-last)/1000,1/30);last=now;
  step(dt);
  rim.position.x=12+Math.sin(now/2400)*3;
  R.render(S,C);
  if(!reduce)requestAnimationFrame(loop);
}
if(reduce){for(let k=0;k<400;k++)step(1/60);R.render(S,C);}
window.__hero={step,render:()=>R.render(S,C)};
}
