/* Physical ice break: the frozen frame is cut into thick 3D slabs (Voronoi around the impact),
   cracks race out from the impact, then slabs break away toward the viewer and fall. Needs THREE (r128). */
window.Shatter=(function(){
let R=null,S,C,cv,run=null;
function clip(poly,mx,my,nx,ny){const out=[];for(let k=0;k<poly.length;k++){const a=poly[k],b=poly[(k+1)%poly.length];
 const da=(a[0]-mx)*nx+(a[1]-my)*ny,db=(b[0]-mx)*nx+(b[1]-my)*ny;if(da<=0)out.push(a);
 if((da<=0)!==(db<=0)){const t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
function cells(W,H,ix,iy,n){
 const pts=[],D=Math.hypot(W,H);let guard=0;
 while(pts.length<n&&guard++<n*40){const a=Math.random()*Math.PI*2,r=Math.pow(Math.random(),1.8)*D*.8+6;
  const x=ix+Math.cos(a)*r,y=iy+Math.sin(a)*r;if(x>2&&x<W-2&&y>2&&y<H-2)pts.push([x,y])}
 for(let i=0;i<8;i++)pts.push([Math.random()*W,Math.random()*H]);
 return pts.map((p,i)=>{let poly=[[0,0],[W,0],[W,H],[0,H]];
  for(let j=0;j<pts.length&&poly.length>=3;j++){if(j===i)continue;const q=pts[j];poly=clip(poly,(p[0]+q[0])/2,(p[1]+q[1])/2,q[0]-p[0],q[1]-p[1])}
  return poly}).filter(p=>p.length>=3);
}
const VS=`uniform vec2 org,scr;varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying float vF;
void main(){vUv=(position.xy+org)/scr+.5;vF=normal.z;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const FS=`uniform sampler2D tex;uniform float lit;varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying float vF;
void main(){vec3 N=normalize(vN),V=normalize(vV);vec3 base=texture2D(tex,clamp(vUv,0.,1.)).rgb;
float side=1.-smoothstep(.5,.95,abs(vF));
vec3 col=mix(base,base*.55+vec3(.78,.96,.93)*.5,side);
vec3 L=normalize(vec3(-.35,.6,.75));col+=pow(max(dot(N,normalize(L+V)),0.),70.)*(.25+.7*side+lit*.6);
vec3 L2=normalize(vec3(.5,-.3,.8));col+=pow(max(dot(N,normalize(L2+V)),0.),30.)*.12*lit;
col+=pow(1.-max(dot(N,V),0.),3.)*.3;
gl_FragColor=vec4(col,1.);}`;
const LVS=`attribute float dist;varying float vD;void main(){vD=dist;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const LFS=`uniform float cr,fade;varying float vD;void main(){float a=smoothstep(cr,cr-60.,vD)*fade;if(a<.01)discard;gl_FragColor=vec4(.92,1.,.98,a*.85);}`;

function start(snap,ix,iy,now){
 const W=innerWidth,H=innerHeight;
 cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:22;pointer-events:none';document.body.appendChild(cv);
 R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.setSize(W,H,false);R.setClearColor(0,0);
 S=new THREE.Scene();const fov=35;C=new THREE.PerspectiveCamera(fov,W/H,1,40000);C.position.z=(H/2)/Math.tan(fov/2*Math.PI/180);
 const tex=new THREE.CanvasTexture(snap);tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
 const polys=cells(W,H,ix,iy,W<700?34:58);const T=16,BV=3,maxD=Math.hypot(W,H);
 const shards=[];const lp=[],ld=[];
 polys.forEach(poly=>{
  let cx=0,cy=0;poly.forEach(p=>{cx+=p[0];cy+=p[1]});cx/=poly.length;cy/=poly.length;
  const shape=new THREE.Shape(poly.map(p=>new THREE.Vector2(p[0]-cx,-(p[1]-cy))));
  const geo=new THREE.ExtrudeGeometry(shape,{depth:T,bevelEnabled:true,bevelThickness:BV,bevelSize:BV*.8,bevelSegments:1,curveSegments:1});
  geo.translate(0,0,-(T+BV));geo.computeVertexNormals();
  const wx=cx-W/2,wy=H/2-cy;
  const m=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{tex:{value:tex},org:{value:new THREE.Vector2(wx,wy)},scr:{value:new THREE.Vector2(W,H)},lit:{value:0}}});
  const mesh=new THREE.Mesh(geo,m);mesh.position.set(wx,wy,0);S.add(mesh);
  const dx=cx-ix,dy=cy-iy,d=Math.hypot(dx,dy)||1,near=1-Math.min(1,d/maxD);
  shards.push({mesh,d,p0:new THREE.Vector3(wx,wy,0),
   v:new THREE.Vector3(dx/d*(160+Math.random()*420)*(.5+near),-(dy/d)*(160+Math.random()*420)*(.5+near)+120,(250+Math.random()*700)*(.35+near)),
   w:new THREE.Vector3((Math.random()-.5)*7,(Math.random()-.5)*7,(Math.random()-.5)*3),
   tilt:new THREE.Vector3((Math.random()-.5)*.05,(Math.random()-.5)*.05,(Math.random()-.5)*.02),delay:d/1700});
  for(let k=0;k<poly.length;k++){const a=poly[k],b=poly[(k+1)%poly.length];
   lp.push(a[0]-W/2,H/2-a[1],1.5,b[0]-W/2,H/2-b[1],1.5);ld.push(Math.hypot(a[0]-ix,a[1]-iy),Math.hypot(b[0]-ix,b[1]-iy))}
 });
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));lg.setAttribute('dist',new THREE.Float32BufferAttribute(ld,1));
 const lm=new THREE.ShaderMaterial({vertexShader:LVS,fragmentShader:LFS,transparent:true,depthTest:false,uniforms:{cr:{value:0},fade:{value:1}}});
 const lines=new THREE.LineSegments(lg,lm);lines.renderOrder=2;S.add(lines);
 run={t0:now,shards,lines,lm,maxD,tex};
}
const CRACK=.36,G=2300;
function tick(now){
 if(!run)return;const t=(now-run.t0)/1000;
 // cracks race out from the impact
 run.lm.uniforms.cr.value=Math.min(run.maxD,Math.pow(Math.min(1,t/CRACK),.7)*run.maxD);
 run.lm.uniforms.fade.value=t<CRACK?1:Math.max(0,1-(t-CRACK)/.18);
 let alive=0;
 run.shards.forEach(s=>{const m=s.mesh;
  const crackedAt=Math.pow(s.d/run.maxD,1/.7)*CRACK; // when the crack front reaches this slab
  const k=Math.min(1,Math.max(0,(t-crackedAt)/.08));
  m.material.uniforms.lit.value=k;
  const tf=t-CRACK-s.delay;
  if(tf<=0){m.rotation.set(s.tilt.x*k,s.tilt.y*k,s.tilt.z*k);m.position.set(s.p0.x,s.p0.y,s.p0.z-2*k);alive++;return}
  m.position.set(s.p0.x+s.v.x*tf,s.p0.y+s.v.y*tf-.5*G*tf*tf,s.p0.z+s.v.z*tf);
  m.rotation.set(s.tilt.x+s.w.x*tf,s.tilt.y+s.w.y*tf,s.tilt.z+s.w.z*tf);
  if(m.position.y>-innerHeight*1.6&&tf<2.2)alive++;else m.visible=false;
 });
 R.render(S,C);
 if(!alive||t>3.2)end();
}
function end(){if(!run)return;run.shards.forEach(s=>{s.mesh.geometry.dispose();s.mesh.material.dispose()});run.lines.geometry.dispose();run.lm.dispose();run.tex.dispose();
 R.dispose();cv.remove();run=null;R=null}
return{run:start,tick,get active(){return !!run}};
})();
