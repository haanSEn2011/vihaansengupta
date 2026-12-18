/* Real-time refractive glass shards for the "What I make" stage. Needs THREE (r128). */
window.Glass=(function(){
let R,S,C,canvas,bgTex,ready=false,lw=0,lh=0;const shards=[];
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

function shapePts(n,jag){ // jagged slab outline in [-1,1] x [-.62,.62]
 const pts=[];const base=[[-1,-.5],[-.55,-.62],[.2,-.56],[1,-.4],[.92,.35],[.45,.62],[-.3,.55],[-.95,.42]];
 const rot=rnd()*.5-.25;
 for(let i=0;i<base.length;i++){const a=base[i],b=base[(i+1)%base.length];
  const seg=Math.max(4,Math.round(n/base.length+rnd()*4));
  for(let k=0;k<seg;k++){const t=k/seg;let x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
   const nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny);const j=(rnd()-.35)*jag;
   x+=nx/l*j;y+=ny/l*j;
   pts.push(new THREE.Vector2(x*Math.cos(rot)-y*Math.sin(rot),x*Math.sin(rot)+y*Math.cos(rot)));}}
 return pts;
}

function textTex(d){
 const c=document.createElement('canvas');c.width=1024;c.height=640;const x=c.getContext('2d');
 x.fillStyle='#fff';x.textBaseline='alphabetic';
 const serif='"Instrument Serif", Georgia, serif',swash='"Great Vibes", cursive';
 const line=(parts,px,y,align)=>{ // parts: string or [swashCap, rest]
  const segs=Array.isArray(parts)?[[parts[0],`400 ${px*1.55}px ${swash}`],[parts[1],`400 ${px}px ${serif}`]]:[[parts,`400 ${px}px ${serif}`]];
  let w=0;segs.forEach(s=>{x.font=s[1];w+=x.measureText(s[0]).width});
  let cx=align==='right'?-w:align==='center'?-w/2:0;
  segs.forEach(s=>{x.font=s[1];x.fillText(s[0],cx,y);cx+=x.measureText(s[0]).width-(s===segs[0]&&segs.length>1?px*.08:0)});
 };
 x.save();x.translate(512,320);x.rotate((d.tilt||0)*Math.PI/180);
 if(d.type==='num'){
  x.font=`400 340px ${serif}`;const bw=x.measureText(d.big).width;x.font=`400 120px ${serif}`;const sw=x.measureText(d.sup).width;const left=-(bw+Math.max(sw,300)+40)/2;
  x.font=`400 340px ${serif}`;x.fillText(d.big,left,110);
  x.font=`400 120px ${serif}`;x.fillText(d.sup,left+bw+14,-60);
  d.lines.forEach((l,i)=>{x.save();x.translate(left+bw+30,10+i*70);line(l,66,0,'left');x.restore()});
 }else{
  x.font=`400 ${(d.size||200)*1.15}px ${serif}`;line(d.big,(d.size||200)*1.15,30,'center');
  x.font=`italic 400 60px ${serif}`;d.sub.forEach((s,i)=>{const w=x.measureText(s).width;x.fillText(s,-w/2,118+i*64)});
 }
 x.restore();
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;
}

const VS=`varying vec3 vN;varying vec3 vV;varying vec2 vUv;varying float vF;uniform vec4 bounds;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);
vUv=(position.xy-bounds.xy)/bounds.zw;vF=normal.z;gl_Position=projectionMatrix*mv;}`;
const FS=`uniform sampler2D bg,tx;uniform vec2 res;uniform float op,tm;varying vec3 vN;varying vec3 vV;varying vec2 vUv;varying float vF;
void main(){vec3 N=normalize(vN);vec3 V=normalize(vV);vec2 su=gl_FragCoord.xy/res;
float edge=1.-smoothstep(.6,.98,abs(vF));
vec2 off=N.xy*(.01+edge*.07)+vec2(sin(su.y*90.+tm*.6),cos(su.x*70.))*.0015;
vec3 rf=vec3(texture2D(bg,su-off).r,texture2D(bg,su-off*1.3).g,texture2D(bg,su-off*1.65).b);
vec3 bl=(texture2D(bg,su-off+vec2(.006,.002)).rgb+texture2D(bg,su-off-vec2(.006,.002)).rgb+texture2D(bg,su-off+vec2(-.002,.006)).rgb+texture2D(bg,su-off+vec2(.002,-.006)).rgb)*.25;
vec3 col=mix(rf,bl,.28*(1.-edge));
col=col*1.08+vec3(.06,.045,.045);
float fr=pow(1.-clamp(dot(N,V),0.,1.),3.);col+=fr*.5;
vec3 L1=normalize(vec3(-.4,.7,.6));vec3 H=normalize(L1+V);col+=pow(max(dot(N,H),0.),80.)*1.1;
vec3 L2=normalize(vec3(.6,-.2,.7));col+=pow(max(dot(N,normalize(L2+V)),0.),40.)*.25;
col+=edge*.16;
col+=edge*(.5+.5*cos(6.2831*(vec3(0.,.33,.67)+dot(N.xy,vec2(1.3,.9))*1.5+su.x*2.)))*.14;
if(vF>.5){float a=texture2D(tx,vUv).a;col=mix(col,vec3(1.),a*.96);}
gl_FragColor=vec4(col,op);}`;

function init(cv,bgCanvas,data){
 canvas=cv;
 R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
 S=new THREE.Scene();C=new THREE.PerspectiveCamera(32,1,.1,100);C.position.set(0,0,14);
 bgTex=new THREE.CanvasTexture(bgCanvas);bgTex.minFilter=THREE.LinearFilter;bgTex.generateMipmaps=false;
 data.forEach((d,i)=>{
  const pts=shapePts(60,.022);const shape=new THREE.Shape(pts);
  let geo=new THREE.ExtrudeGeometry(shape,{depth:.16,bevelEnabled:true,bevelThickness:.07,bevelSize:.055,bevelSegments:1,curveSegments:1});
  geo.translate(0,0,-.08);if(geo.index)geo=geo.toNonIndexed();geo.computeVertexNormals();
  const m=new THREE.ShaderMaterial({extensions:{derivatives:false},vertexShader:VS,fragmentShader:FS,transparent:true,
   uniforms:{bg:{value:bgTex},tx:{value:textTex(d)},res:{value:new THREE.Vector2(1,1)},op:{value:0},tm:{value:0},bounds:{value:new THREE.Vector4(-1,-.62,2,1.24)}}});
  const mesh=new THREE.Mesh(geo,m);mesh.scale.setScalar(2.15);S.add(mesh);shards.push(mesh);
 });
 ready=true;
}
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||(w===lw&&h===lh))return;lw=w;lh=h;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();
 const pr=R.getPixelRatio();shards.forEach(s=>s.material.uniforms.res.value.set(w*pr,h*pr))}
const ss=t=>t*t*(3-2*t),cl=x=>Math.min(1,Math.max(0,x));
function update(p,t){
 if(!ready)return;resize();
 const mob=lw<700,halfH=Math.tan(16*Math.PI/180)*14,halfW=halfH*C.aspect;
 shards.forEach((s,i)=>{const sk=.29+i*.1,tt=(p-sk)/.3,side=i%2?1:-1;
  const vis=tt>-.05&&tt<1.05;s.visible=vis;if(!vis)return;
  s.material.uniforms.op.value=ss(cl(tt*5))*ss(cl((1-tt)*5));s.material.uniforms.tm.value=t/1000;
  s.position.set(side*halfW*(mob?.08:.3)+(i%3-1)*.25,(tt-.5)*halfH*2.9,-1.2+Math.sin(tt*3+i)*1.1);
  s.scale.setScalar(mob?1.35:2.55);
  s.rotation.set((.5-tt)*.5,-side*.32+(tt-.5)*.35,side*.09+Math.sin(t*.001+i)*.03);
 });
 bgTex.needsUpdate=true;R.render(S,C);
}
return{init,update,get ready(){return ready}};
})();
