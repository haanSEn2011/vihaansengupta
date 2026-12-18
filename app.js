{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const B=document.body;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ss=t=>t*t*(3-2*t);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mobile=()=>innerWidth<700;
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},
 lget(k){try{return localStorage.getItem(k)}catch(e){return null}},lset(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------------- content ---------------- */
// Add more as [label, url]. They show up when the Follow pill opens.
const SOCIALS=[['LinkedIn','https://www.linkedin.com/in/vihaan-sengupta-b51994428/'],['Email','mailto:'+['vihaansengupta2011','gmail.com'].join('@')],['Medium','https://medium.com/@v3rse1'],['Journalism','journalism.html'],['Resume','Vihaan_Sengupta_Resume.pdf']];
const SHARDS=[
 {b:'1M+',s:'views on my what-if science videos'},
 {b:'Hobbi',s:'a 30-second ad for a social games app. Paid client work.'},
 {b:'Cue',s:'a launch video that sells the product in 30 seconds'},
 {b:'Plainsight',s:'a 15-second launch film, cut to the beat for a live pitch'},
 {b:'1 sec',s:'to hook you. The rest is earning the last second.'}
];
const GLASS=[
 {type:'num',big:'1M',sup:'+',lines:['views on my',['W','hat-if'],'science videos'],tilt:-4},
 {type:'word',big:'Hobbi',sub:['a 30-second ad for a social games app','paid client work'],tilt:3},
 {type:'word',big:['C','ue'],size:210,sub:['a launch video that sells','the product in 30 seconds'],tilt:-3},
 {type:'word',big:'Plainsight',size:170,sub:['a 15-second launch film,','cut to the beat for a live pitch'],tilt:4},
 {type:'num',big:'1',sup:'sec',lines:['to hook you.','The rest is',['e','arning the end']],tilt:-2}
];
const CP=['polygon(4% 14%,36% 0,74% 5%,100% 28%,95% 80%,62% 100%,16% 93%,0 56%)','polygon(0 8%,48% 0,100% 12%,92% 64%,100% 100%,40% 92%,8% 100%,3% 50%)','polygon(10% 0,90% 4%,100% 46%,86% 100%,30% 94%,0 70%,6% 30%)','polygon(0 20%,30% 2%,82% 0,100% 40%,90% 92%,46% 100%,6% 86%)','polygon(6% 4%,64% 0,100% 18%,96% 72%,70% 100%,8% 94%,0 40%)'];
const VIDEOS=[
 {t:'Meet the new varsity football coach',kind:'Profile',len:'0:52',src:'assets/coach.mp4',img:'assets/coach.jpg',d:'Duncan Burgermeister had just been hired as Amador\'s varsity head coach. I interviewed him on the field, wrote the narration around his answers and cut it with game footage.'},
 {t:'Rivalry Recap: Amador vs. Foothill',kind:'Game recap',len:'1:04',src:'assets/rivalry.mp4',img:'assets/rivalry.jpg',d:'The crosstown rivalry game, filmed from the sideline under the lights and cut fast: big plays, the student section, and the trophy at the final whistle. Voiceover by Hudson Gray.'}
];
const FACTS=[
 ['TKS','About 3% of applicants get in. Joined August 2026.'],
 ['Velocity','A second application-only program inside TKS.'],
 ['TKS social','I run TKS social media with a team, documenting the SF cohort.'],
 ['Editor','At AVtv, Amador\'s student news channel.'],
 ['Varsity Badminton','Made varsity as a freshman. Playing 4+ years.'],
 ['Bio Research Club','Officer.'],
 ['HOSA','Member.'],
 ['Library','Signed up 200+ people for the summer reading program.']
];
const FPOS=[[6,14],[62,12],[30,30],[70,34],[4,46],[66,53],[13,63],[72,66]];
const BUILDS=[
 {k:'cue',name:'Cue',tag:'Winner · ~$2,500 in prizes',won:'Winner, Acalanes Data Fest Hackathon · ~$2,500 in prizes',meta:'Solo build · AI phone support that calls back the right person first',
  body:['Support lines answer in the order people call, so someone with a fraud charge waits behind someone updating their address. Cue answers the phone, asks three questions, and ranks every caller in a callback queue by how likely they are to need real help.'],
  points:[['Learned from real outcomes','The ranking comes from a model I trained on 60,000 real complaints filed with the CFPB, the US consumer finance watchdog. An AI never guesses the order.'],
   ['Three questions are enough','I tested which questions actually matter. Three of them capture 99.5% of what the full data can predict, so calls stay short.'],
   ['2.7× better than first-come','In the first 20% of callbacks, Cue reaches 40% of the people who needed help. First-come-first-served reaches 15%.'],
   ['A brief for every call','The agent gets a short written summary of each caller. In a test on 50 real complaints, it never made up a dollar amount.'],
   ['Checked for fairness','My audit found the three questions ranked older callers too low, so Cue keeps an extra flag to protect them.'],
   ['A real phone line','A voice agent answers an actual phone number, and each call lands live on the queue dashboard.']],
  why:['Why it holds up','Every number above comes from a held-out test set of 12,000 complaints. The project also writes down its own limits, starting with the biggest: the model learns from whether a company gave the person relief, which stands in for urgency.'],
  video:{src:'assets/cue.mp4',poster:'assets/cue.jpg',cap:'The 30-second launch video. I made this too.'}},
 {k:'plainsight',name:'Plainsight',tag:'TKS Velocity project',won:'My TKS Velocity project · presented live to 50+ people',meta:'Health tech · In progress',
  body:['Online symptom checkers only hear your words, and the same words ("fever and chills") can mean a mild bug or an emergency. Plainsight measures first, then asks.'],
  points:[['Your phone takes your pulse','Put a fingertip over the back camera and the flash shines through it. Each heartbeat dims the light a little, and Plainsight times that rhythm. If the signal is messy, it says "try again" instead of guessing.'],
   ['It learns your usual','A morning check-in logs pulse, temperature and sleep, then compares your last few days with your own normal. It can also read an Apple Health export, which never leaves your device.'],
   ['Questions picked by your numbers','A measured fever changes which questions come first, and moves serious checks like sepsis up the list.'],
   ['Real medicine, no AI guessing','Warnings fire on published clinical thresholds, starting odds come from a CDC survey of 31,368 doctor visits, and no language model calculates any result.'],
   ['Get care today','When your numbers cross a line, a red warning says so plainly, with a one-tap emergency call and maps to urgent care.'],
   ['A summary for your doctor','Your readings turn into a short summary you can hand to a clinician, so the numbers get seen.']],
  why:['Out loud','I presented Plainsight live to over 50 people, with a QR code on screen so the room could try the pulse reading on their own phones.'],
  link:['Read how it started','https://medium.com/@v3rse1/i-built-a-symptom-checker-that-admits-when-the-evidence-is-weak-e08a937e2ed9']},
 {k:'studymon',name:'Studymon',tag:'Winner · $100',won:'Winner, TKS-sponsored hackathon · $100 cash prize',meta:'Solo build',
  body:['A study timer where a pet grows only while you actually study.']},
 {k:'avtv',name:'AVtv',tag:'Editor',won:'Editor at AVtv, Amador\'s student news channel',meta:'Journalism',
  body:['I\'m one of AVtv\'s editors. I assign segments and other work to our staff, and they report to me while they make them.','My two best segments are a profile that introduced Amador to its new varsity football coach, and a recap of the Amador vs. Foothill rivalry game.'],
  link:['Watch my best segments','journalism.html']},
 {k:'tks',name:'TKS',tag:'~3% acceptance',won:'The Knowledge Society · San Francisco cohort, since August 2026',meta:'Accelerator for teens · plus Velocity',
  body:['TKS is a 10-month accelerator for 13 to 17 year olds who want to work on hard problems with emerging tech: AI, biotech, neuroscience, quantum computing. It gets more than 20,000 applications a year, and about 3% of applicants get in.',
   'Students build real projects, learn to think from first principles, and get one-on-one mentorship. TKS alumni have gone on to intern at places like OpenAI, NASA and Google before turning 19, and to work at companies like SpaceX and Neuralink.',
   'I\'m in the in-person San Francisco cohort. I was also picked for Velocity, a second application-only program inside TKS, where I\'m building Plainsight. And I run TKS social media with a team, documenting the SF cohort\'s year.'],
  link:['About TKS','https://tks.world']},
 {k:'science',name:'Bio Club & HOSA',tag:'Officer · member',won:'Bio Research Club officer · HOSA member',meta:'Science at Amador',body:['Officer at Amador\'s Bio Research Club, and a member of HOSA, the club for future health professionals.']},
 {k:'library',name:'Library',tag:'200+ sign-ups',won:'40 volunteer hours · City of Pleasanton Library',meta:'Summer reading program',
  body:['Over the summer I volunteered 40 hours at the City of Pleasanton Library, mostly on its summer reading program.','I personally signed up more than 200 people for it. Readers earned prizes for their reading, sponsored by the library.']},
 {k:'badminton',name:'Badminton',tag:'Varsity · 4+ years',won:'Varsity as a freshman · playing 4+ years',meta:'Amador Valley Badminton',body:['I\'ve played badminton for more than four years, and made Amador\'s varsity team as a freshman.']}
];
const NAV=[['The hook','hook'],['What I make','content'],['Newsroom','newsroom'],['Everything else','intro'],['What I\'ve built','builds']];

/* ---------------- stages + DOM ---------------- */
const IDS=['hook','content','newsroom','intro','builds'];
const ST=$$('.stage').map((el,i)=>({el,i,id:IDS[i],len:+el.dataset.len,m:+el.dataset.m,
  items:[...el.querySelectorAll('[data-in]')].map(e=>({e,a:+e.dataset.in,b:+e.dataset.out,v:-1}))}));
const reelsEl=$('#s0 .reels');reelsEl.innerHTML=Array.from({length:9},()=>'<div class="reel"><b></b><u></u><i></i></div>').join('');
const reels=[...reelsEl.children];
$('#s1 .shards').innerHTML=SHARDS.map((s,i)=>`<div class="shard" style="--cp:${CP[i%CP.length]}"><b>${esc(s.b)}</b><span>${esc(s.s)}</span></div>`).join('');
const shards=$$('.shard');
$('#s2 .row').innerHTML=VIDEOS.map((v,i)=>`<button class="tv hit" data-k="${i}" aria-label="Play ${esc(v.t)}"><span class="th"><img src="${esc(v.img)}" alt=""><span class="pl"></span><span class="dur">${esc(v.len)}</span></span><span class="info"><span class="ch">AV</span><span><span class="t">${esc(v.t)}</span><span class="mt">AVtv · ${esc(v.kind)}</span></span></span></button>`).join('');
const tvs=$$('.tv'),more=$('#s2 .more'),scr=$('#s2 .screens');
$('#s3 .facts').innerHTML=FACTS.map(f=>`<div class="fact"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('');
const facts=$$('.fact');
// camera rig: each stage's contents sit in a layer that tilts toward the mouse
ST.slice(0,4).forEach(s=>{const r=document.createElement('div');r.className='rig';while(s.el.firstChild)r.appendChild(s.el.firstChild);s.el.appendChild(r);s.rig=r});
{const g=$('#gate'),r=document.createElement('div');r.className='rig grig';[...g.querySelectorAll('.hint,.prompt,.mark')].forEach(e=>r.appendChild(e));g.insertBefore(r,$('#skip'));ST.gateRig=r}
$('#soc').innerHTML=SOCIALS.map(s=>`<a href="${esc(s[1])}"${s[1].endsWith('.html')?' data-save':/^http|\.pdf$/.test(s[1])?' target="_blank" rel="noopener"':''}>${esc(s[0])}</a>`).join('');
$('#navlist').innerHTML=NAV.map((n,i)=>`<li><button data-go="${i}">${esc(n[0])}<span>${i+1}</span></button></li>`).join('')+'<li><a href="journalism.html" data-save>Journalism portfolio<span>Page</span></a></li><li><a href="journalism.html#contact" data-save>Contact<span>Page</span></a></li><li><button id="snd">Sound<span id="sndS"></span></button></li>';

/* ---------------- sound ---------------- */
const SFX={shatter:'assets/sfx/shatter.mp3',whoosh:'assets/sfx/whoosh.mp3',click:'assets/sfx/click.mp3',close:'assets/sfx/close.mp3'};
const VOL={shatter:.9,whoosh:.42,click:.32,close:.28};
let actx=null,soundOn=store.lget('vs-sound')!=='off';const raw={},buf={};
for(const k in SFX)fetch(SFX[k]).then(r=>r.ok?r.arrayBuffer():null).then(a=>{if(!a)return;raw[k]=a;if(actx)dec(k)}).catch(()=>{});
function dec(k){if(!raw[k]||buf[k])return;const a=raw[k];raw[k]=null;try{actx.decodeAudioData(a,b=>buf[k]=b,()=>{})}catch(e){}}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} // iPhone: play even with the ringer on silent
function mkctx(){if(actx)return;try{actx=new(window.AudioContext||window.webkitAudioContext)();for(const k in raw)dec(k)}catch(e){}}
let primed=false;
function unlock(){mkctx();if(!actx)return;try{if(actx.state!=='running')actx.resume();
 if(!primed){primed=true;const b=actx.createBuffer(1,1,22050),s=actx.createBufferSource();s.buffer=b;s.connect(actx.destination);s.start(0)}}catch(e){}}
mkctx(); // decode the sounds now, so they're ready the moment the ice breaks
for(const ev of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(ev,unlock,{capture:true,passive:true});
function sfx(k){if(!soundOn||!actx||!buf[k])return;try{if(actx.state!=='running')actx.resume();const s=actx.createBufferSource();s.buffer=buf[k];const g=actx.createGain();g.gain.value=VOL[k];s.connect(g);g.connect(actx.destination);s.start()}catch(e){}}
const sndS=$('#sndS');const showSnd=()=>sndS.textContent=soundOn?'On':'Off';showSnd();
$('#snd').addEventListener('click',()=>{soundOn=!soundOn;store.lset('vs-sound',soundOn?'on':'off');showSnd();});

/* ---------------- WebGL backdrop ---------------- */
const cv=$('#gl');const gl=cv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
const FALL=['#3f8a75','#e9f6f1','#7a0710','#eef1ec','#eef2f3','#dfe8e9'];
let U={};
if(gl){
 const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R,MS,RC,CAM;uniform float T,M,K,P,M0,P0,RR,RW,FZ,IK,FO,FQ,FY;uniform sampler2D IT;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+17.1;a*=.5;}return v;}
float vor(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=vec2(h(i+g),h(i+g+31.7));vec2 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}}return sqrt(d2)-sqrt(d1);}
float AL=1.;
// cumulus tops: round domes (cells) at three sizes, broken into clusters by a large-scale mask
float dome(vec2 p){vec2 i=floor(p),f=fract(p);float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=.5+.38*sin(6.2831*vec2(h(i+g),h(i+g+31.7)));vec2 r=g+o-f;s+=exp(-18.*dot(r,r));}float d2=max(0.,-log(s)/18.);return sqrt(max(0.,1.-d2*1.7));}
float CV=0.;
float cld(vec2 p){vec2 w=p+vec2(n(p*1.3+3.1),n(p*1.3-1.7))*.45;
 float m=max(smoothstep(.28,.62,fbm(p*.32+9.)),CV);
 return (dome(w*1.15)*.6+dome(w*2.7+7.3)*.27+dome(w*6.2+3.1)*.13)*m;}
// inside the cloud deck: dense fog that opens from the centre as we drop below it (q: 0 = solid, 1 = clear)
vec4 fogv(vec2 s,float q){float z=1.+q*q*3.5;vec2 w=s/z;
 float d=fbm(w*2.1+vec2(3.1,1.7)+fbm(w*1.2+T*.02)*.9)*.75+fbm(w*4.6-vec2(5.,2.)+T*.012)*.25;
 d=smoothstep(.3,.66,d);
 float o=mix(-.3,1.2,q);
 float al=smoothstep(o,o+.16,d+length(s)*.55*q);
 vec3 c=mix(vec3(.74,.79,.86),vec3(.99,.985,.975),d);
 return vec4(c,al);}
vec3 scene(float md,float pp,vec2 fc){AL=1.;vec2 uv=fc/R.y;vec2 q=fc/R;vec2 c=vec2(R.x/R.y*.5,.5);vec2 m=MS/R.y;vec3 col;
if(md<.5){
 vec2 ar=R/R.y;float kk=max(ar.x*.5,1.);vec2 pc=fc/R.y-ar*.5;vec2 t=vec2(pc.x/(2.*kk),pc.y/kk)+.5;
 vec4 s=texture2D(IT,t);float wv=s.r,hh=s.g,ck=s.b;
 if(IK<.5){vec2 tq=t+vec2(fbm(t*6.),fbm(t*6.+5.))*.03;wv=smoothstep(.55,.9,fbm(t*vec2(16.,8.)))*.3+(1.-smoothstep(0.,.016,vor(tq*vec2(7.,3.5))))*.8+(1.-smoothstep(0.,.012,vor(tq*vec2(19.,9.5)+3.)))*.3;hh=.25+fbm(t*vec2(9.,4.5)+3.)*.35;ck=(1.-smoothstep(0.,.02,vor(t*vec2(9.,4.5))))*.7;}
 vec4 s2=texture2D(IT,(t-.5)*.7+.5+vec2(.17,.09)+(m-c)*.01,2.5);
 float ex=1./1024.;float hx=texture2D(IT,t+vec2(ex,0.)).g-hh,hy=texture2D(IT,t+vec2(0.,ex)).g-hh;
 vec3 Nn=normalize(vec3(-hx*16.,-hy*16.,1.));
 vec3 ice=mix(vec3(.5,.77,.69),vec3(.06,.23,.19),smoothstep(-.2,1.05,q.y+(hh-.27)*.9));
 ice=mix(ice,ice*.78+vec3(.1,.17,.15),s2.r*.7);
 ice+=wv*vec3(.74,.88,.85)*.62;
 vec3 Lc=normalize(vec3((m-uv)*1.4,.55));ice+=pow(max(dot(reflect(-Lc,Nn),vec3(0.,0.,1.)),0.),70.)*.45;
 ice+=smoothstep(.5,0.,length(uv-m))*.05+pow(fbm(uv*3.+vec2(T*.02,-T*.015)),3.)*.1;
 // freeze-over: ice grows in from the top and sides
 float fld=min(1.-q.y,min(q.x,1.-q.x)*1.25);
 float front=FZ*1.45-fld-fbm(uv*5.)*.24-wv*.14;
 float frz=smoothstep(0.,.012,front);
 vec3 water=mix(vec3(.8,.93,.89),vec3(.11,.3,.26),smoothstep(-.1,1.,q.y));water+=pow(fbm(uv*2.5+vec2(T*.05,T*.03)),2.)*.08;
 col=mix(water,ice,frz);
 col+=exp(-front*front*2200.)*.55*step(FZ,.999)+step(.965,h(floor(fc/2.5)))*exp(-front*front*500.)*.35*step(FZ,.999);
 // shatter: existing cracks light up from the centre, radial cracks and cell gaps open
 vec2 d=uv-c;float r=length(d),a=atan(d.y,d.x);
 float k=abs(fract(a*1.9+n(vec2(a*4.,r*3.))*.5)-.5);
 float rad=(1.-smoothstep(0.,.01+r*.01,k))*smoothstep(K*1.55,K*1.55-.12,r);
 float lit=ck*smoothstep(K*1.35,K*1.35-.3,r);
 float cel=(1.-smoothstep(0.,.022,vor(uv*5.+.3)))*smoothstep(.3,.65,K);
 col=mix(col,vec3(.94,1.,.97),clamp(rad*.95+lit*.9+cel*.7,0.,1.)*smoothstep(0.,.08,K));
 col=mix(col,vec3(1.),smoothstep(.68,1.,K));
}else if(md<1.5){
 vec2 p=uv-c;float b=fbm(uv*1.4+T*.03);
 col=mix(vec3(.76,.91,.86),vec3(1.),smoothstep(.95,.05,length(p*vec2(.8,1.1))+b*.25));
 col=mix(col,vec3(.6,.83,.8),smoothstep(.2,1.,q.y)*.25*(1.-q.x));
}else if(md<2.5){
 float x=q.x;float f=sin(x*46.+fbm(vec2(x*4.,q.y*.6+T*.04))*5.+sin(q.y*3.+T*.3)*.4);float s=.5+.5*f;
 col=mix(vec3(.15,.0,.02),vec3(.70,.04,.06),pow(s,1.7));
 float bm=exp(-pow((x-.27)*12.,2.))+exp(-pow((x-.52)*16.,2.))*.8+exp(-pow((x-.78)*11.,2.));
 col+=bm*vec3(1.,.5,.42)*.2*(.35+.65*q.y);
 col*=1.-.55*pow(length(q-.5)*1.3,2.);
}else if(md<3.5){
 col=mix(vec3(.87,.9,.885),vec3(.965,.968,.958),smoothstep(-.1,.9,1.-length((q-vec2(.5,.62))*vec2(.9,1.2))));
 col-=fbm(uv*1.3+T*.012)*.035;
 col+=smoothstep(.9,0.,length((q-vec2(.5,1.08))*vec2(1.,1.7)))*.035;
}else if(md<4.5){
 vec2 s=(fc-.5*R)/R.y,sf=(fc-.5*R)/min(R.x,R.y);
 if(pp>1.){vec4 f=fogv(sf,pp-1.);col=f.rgb;AL=f.a;}
 else{
  // a sea of clouds seen from above; at the end the camera tilts down and sinks into it
  float D=smoothstep(.7,1.,pp);float De=D*D*(3.-2.*D);
  float a=mix(.09,1.25,De),ca=cos(a),sa=sin(a);
  vec3 rd=normalize(vec3(s.x,s.y,1.25));rd=vec3(rd.x,rd.y*ca-rd.z*sa,rd.y*sa+rd.z*ca);
  float H=mix(.42,.03,pow(D,.75));
  vec3 hc=vec3(.87,.91,.94);
  if(rd.y<-.0008){
   CV=smoothstep(.15,.8,D);float t=H/-rd.y;vec2 P=rd.xz*t+vec2(T*.004,pp*.55+T*.008);
   float e=.006+t*.006;
   float h0=cld(P),hx=cld(P+vec2(e,0.)),hz=cld(P+vec2(0.,e));
   vec3 nn=normalize(vec3((h0-hx)/e*.75,1.,(h0-hz)/e*.75));
   vec3 L=normalize(vec3(-.6,.62,.5));
   float df=clamp(dot(nn,L)*.75+.3,0.,1.);
   float ao=smoothstep(.12,.7,h0);
   vec3 cc=mix(vec3(.6,.67,.79),vec3(1.,.98,.95),smoothstep(.2,.9,df))+.03;cc=mix(cc*vec3(.78,.84,.93),cc,ao);
   float cov=smoothstep(.07,.2,h0);
   vec3 gap=vec3(.42,.54,.63)+n(P*9.)*.05;
   col=mix(gap,cc,cov);
   col=mix(col,hc,1.-exp(-t*.5));
  }else{
   float y=clamp(rd.y,0.,1.);
   col=mix(hc,vec3(.56,.71,.88),pow(clamp(y*2.4,0.,1.),.75));
   col+=pow(max(dot(rd,normalize(vec3(-.55,.03,.83))),0.),90.)*vec3(1.,.9,.75)*.22;
  }
  col=mix(col,fogv(sf,0.).rgb,smoothstep(.55,.97,D));
 }
}else{
 col=mix(vec3(.81,.89,.92),vec3(.94,.90,.84),1.-q.y);
}
return col;}
void main(){vec2 fc=gl_FragCoord.xy+CAM;vec3 col;
 if(RR<0.){col=scene(M,P,fc);
  if(FO>0.){vec4 f=fogv((fc-.5*R)/min(R.x,R.y)-vec2(0.,FY),FQ);col=mix(col,f.rgb,FO*(FQ>0.?f.a:1.));}
 }else{
  vec2 d=fc-RC;float r=length(d);vec2 dir=d/max(r,1.);
  float b=(r-RR)/RW;
  float wave=sin(b*4.7)*exp(-b*b*1.1);
  float inner=r<RR?sin((RR-r)/RW*5.5)*exp(-(RR-r)/(RW*2.2))*.5:0.;
  vec2 f2=fc-dir*(wave+inner)*RW*.28;
  col=r<RR?scene(M,P,f2):scene(M0,P0,f2);
  col+=exp(-b*b*5.)*.1;col-=exp(-pow(b+.55,2.)*7.)*.05;
 }
 float al=RR<0.?AL:1.;gl_FragColor=vec4((col+h(fc+fract(T*7.)*91.)*.008-.004)*al,al);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
 const bufG=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bufG);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 for(const k of ['R','T','M','K','P','MS','RC','M0','P0','RR','RW','CAM','FZ','IT','IK','FO','FQ','FY'])U[k]=gl.getUniformLocation(prog,k);
 const itex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,itex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([30,70,8,255]));gl.uniform1i(U.IT,0);gl.uniform1f(U.IK,0);
 // upload through a 2D canvas as RGBA: the most reliable path on iPhone Safari
 const im=new Image();im.onload=()=>{let src=im;try{const c2=document.createElement('canvas');c2.width=im.naturalWidth;c2.height=im.naturalHeight;c2.getContext('2d').drawImage(im,0,0);src=c2}catch(_){}
  gl.bindTexture(gl.TEXTURE_2D,itex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1f(U.IK,1);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};im.src='assets/ice.jpg';
}
{ // film grain: soft, fine luminance noise (tile drawn at device resolution)
 const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),d=g.createImageData(N,N);
 const f=new Float32Array(N*N);for(let i=0;i<f.length;i++)f[i]=Math.random()+Math.random()+Math.random()-1.5;
 const b=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const w=(dx||dy)?(dx&&dy?.35:.6):1;s+=w*f[((y+dy+N)%N)*N+(x+dx+N)%N]}b[y*N+x]=s/4.8}
 for(let i=0;i<b.length;i++){const v=Math.max(0,Math.min(255,128+b[i]*70|0));d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}
 g.putImageData(d,0,0);const el=$('#grain');el.style.backgroundImage=`url(${c.toDataURL('image/png')})`;el.style.backgroundSize=`${N*2/(devicePixelRatio||1)}px`;
}
const tc=$('#trail'),tx=tc.getContext('2d'),fxc=$('#fx'),fx=fxc.getContext('2d');
let GS=.6;
function resize(){
 GS=Math.min(devicePixelRatio||1,1.5)*(innerWidth>1600?.5:.62);
 cv.width=Math.max(2,innerWidth*GS|0);cv.height=Math.max(2,innerHeight*GS|0);
 if(gl)gl.viewport(0,0,cv.width,cv.height);
 const d=devicePixelRatio||1;tc.width=innerWidth*d;tc.height=innerHeight*d;fxc.width=innerWidth*d;fxc.height=innerHeight*d;
}
addEventListener('resize',resize);resize();

/* ---------------- state ---------------- */
let state='load',cur=0,target=0,pos=0,mode=0,crack=0,busy=false;
let freezeAt=-1,clock=performance.now(),flashAt=-1,flashCb=null,flashFired=false,crackAt=0,crackDone=false,rip=null,lastInput=0;
const FL=$('#flash');const GR=$('#grain');let grainT=0;
let mx=innerWidth*.6,my=innerHeight*.45,gx=mx,gy=my;const glow=$('#glow');
const RIG={deg:2.6,px:12,bg:5,tc:.12},canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;let rx=0,ry=0;
document.addEventListener('pointerleave',()=>{mx=innerWidth/2;my=innerHeight/2});
addEventListener('blur',()=>{mx=innerWidth/2;my=innerHeight/2});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});

function setMode(m){mode=m;B.dataset.m=m;if(!gl)B.style.background=FALL[m];}
function flash(cb){if(RM){cb&&cb();return}flashAt=clock;flashCb=cb;flashFired=false}
function setStage(i,atEnd,keep){
 cur=i;const s=ST[i];
 ST.forEach(o=>o.el.classList.toggle('on',o.i===i||o.i===keep));
 pos=target=atEnd?s.len*.94:0;
 s.items.forEach(it=>it.v=-1);
 setMode(s.m);holdT=0;
 $('#dock').classList.remove('open');
 if(i>=3)loadCity();
 try{history.replaceState(null,'','#'+s.id)}catch(e){}
}
const RDUR=1250;
function ripMask(R){if(!rip)return;const at=`circle ${R.toFixed(1)}px at ${rip.x}px ${rip.y}px`;
 const n=rip.newEl,o=rip.oldEl;
 n.style.webkitMaskImage=n.style.maskImage=`radial-gradient(${at},#000 98.5%,transparent 100%)`;
 o.style.webkitMaskImage=o.style.maskImage=`radial-gradient(${at},transparent 98.5%,#000 100%)`;}
function goStage(i,x,y,atEnd){
 if(rip)return;
 if(state!=='story'){state='story';$('#gate').classList.add('off');$('#hud').classList.add('on');$('#loader').classList.add('done')}
 if(i===cur&&ST[cur].el.classList.contains('on')){target=atEnd?ST[i].len*.94:0;return}
 if(RM){setStage(i,atEnd);return}
 x=x??innerWidth/2;y=y??innerHeight/2;
 const from=cur,old=ST[from];
 rip={from,to:i,x,y,t0:clock,Rm:Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+120,oldMode:mode,oldP:clamp(pos/old.len),newEl:ST[i].el,oldEl:old.el};
 busy=true;
 const nw=ST[i].el;nw.style.zIndex=12;ripMask(1);
 setStage(i,atEnd,from);
 if(i===4&&!atEnd)pos=target=ST[4].len*.46; // jumping in from the menu skips the cloud descent
 if(i===3&&!atEnd)pos=target=ST[3].len*.12; // ...and the fog at the top of the clouds
}
function goGate(x,y){ // ripple back to the frozen start
 if(rip||state!=='story')return;
 const from=cur,old=ST[from],g=$('#gate');x=x??innerWidth/2;y=y??innerHeight/2;
 closeOverlays(true);$('#dock').classList.remove('open');
 rip={from,to:-1,x,y,t0:clock,Rm:Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+120,oldMode:mode,oldP:clamp(pos/old.len),newEl:g,oldEl:old.el};
 busy=true;
 pts=[];trail=[];drawing=false;crack=0;crackDone=false;
 g.style.transition='none';g.classList.remove('off','ready');ripMask(1);
 setMode(0);freezeAt=clock;$('#hud').classList.remove('on');hold.classList.remove('show');
 try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
}
function startStory(i=0,restore){
 state='story';$('#gate').classList.add('off');$('#hud').classList.add('on');setStage(i);
 if(restore!=null){pos=target=clamp(restore,0,ST[i].len*.94)}
 lastInput=clock;
}
function saveSpot(){store.set('vs-last',JSON.stringify({id:ST[cur].id,pos:Math.round(pos)}))}
document.addEventListener('click',e=>{if(e.target.closest('[data-save]'))saveSpot()});
addEventListener('pagehide',()=>{if(state==='story')saveSpot()});

/* ---------------- 3D city (loaded on demand) ---------------- */
let cityLoading=false;
function addScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
let threeP=null;const loadThree=()=>threeP||(threeP=window.THREE?Promise.resolve():addScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'));
let glassLoading=false;
function loadGlass(){if(glassLoading||!gl)return;glassLoading=true;
 loadThree().then(()=>Promise.all([addScript('glass.js'),addScript('shatter.js').catch(()=>{})])).then(()=>{const c=document.createElement('canvas');c.className='glasscv';c.setAttribute('aria-hidden','true');$('#s1 .shards').appendChild(c);
  Glass.init(c,cv,GLASS);shards.forEach(s=>s.style.display='none')}).catch(()=>{})}
function loadCity(){
 if(cityLoading)return;cityLoading=true;
 loadThree()
 .then(()=>addScript('city.js'))
 .then(()=>{window.City.init($('#city'),$('#labels'),BUILDS,i=>openCard(i),(x,y)=>openFollow(x,y));$('#cityload').remove()})
 .catch(()=>{$('#cityload').textContent='The 3D city could not load here.'});
}

/* ---------------- loader ---------------- */
(async()=>{
 const want=IDS.indexOf((location.hash||'').slice(1));
 let restore=null;try{const l=JSON.parse(store.get('vs-last')||'null');if(l&&l.id===IDS[want])restore=l.pos}catch(e){}
 const cnt=$('#cnt');const t0=performance.now();
 let fontsDone=false;Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,2500))]).then(()=>fontsDone=true);
 const dur=want>=0?300:1500;
 await new Promise(res=>{const tick=()=>{const k=clamp((performance.now()-t0)/dur);cnt.textContent=Math.round(ss(k)*(fontsDone?100:96));if(k>=1&&fontsDone)res();else requestAnimationFrame(tick)};tick()});
 $('#loader').classList.add('done');
 if(want>=0)startStory(want,restore);else{state='gate';setMode(0);freezeAt=clock}
 setTimeout(loadGlass,want>=0?100:1200);
 setTimeout(loadCity,want>=0?200:4000);
})();

/* ---------------- gate: draw a V ---------------- */
const gate=$('#gate');let pts=[],drawing=false,trail=[];
function checkV(p){
 if(p.length<8)return false;
 let lo=0;for(let i=1;i<p.length;i++)if(p[i][1]>p[lo][1])lo=i;
 const s=p[0],e=p[p.length-1],L=p[lo],S=Math.min(innerWidth,innerHeight);
 if(lo<p.length*.15||lo>p.length*.88)return false;
 if(L[1]-s[1]<S*.12||L[1]-e[1]<S*.12)return false;
 if((L[0]-s[0])*(e[0]-L[0])<=0)return false;
 if(Math.abs(e[0]-s[0])<S*.08)return false;
 impact=[L[0],L[1]];return true;
}
let impact=null;
function passGate(){
 if(state!=='gate')return;
 sfx('shatter');
 if(RM){state='crack';startStory(0);return}
 if(gl&&window.Shatter){ // physical break: snapshot the frozen frame, cut it into slabs, reveal the story underneath
  const snap=document.createElement('canvas');snap.width=cv.width;snap.height=cv.height;snap.getContext('2d').drawImage(cv,0,0);
  const ip=impact||[innerWidth/2,innerHeight*.55];
  try{Shatter.run(snap,ip[0],ip[1],clock);state='crack';startStory(0);return}catch(e){}
 }
 state='crack';crackAt=clock;crackDone=false;
}
gate.addEventListener('pointerdown',e=>{if(state!=='gate'||e.target.closest('#skip'))return;drawing=true;pts=[[e.clientX,e.clientY]];try{gate.setPointerCapture(e.pointerId)}catch(_){}});
let armed=false;
gate.addEventListener('pointermove',e=>{if(state!=='gate')return;trail.push({x:e.clientX,y:e.clientY,t:clock,d:drawing});if(drawing){pts.push([e.clientX,e.clientY]);const ok=checkV(pts);if(ok!==armed){armed=ok;gate.classList.toggle('armed',ok)}}});
const endDraw=go=>{const ok=go&&drawing&&checkV(pts);drawing=false;armed=false;gate.classList.remove('armed');if(ok)passGate()};
gate.addEventListener('pointerup',()=>endDraw(true));gate.addEventListener('pointercancel',()=>endDraw(false));
$('#skip').addEventListener('click',()=>{unlock();passGate()});
function drawTrail(now){
 const d=devicePixelRatio||1;tx.setTransform(d,0,0,d,0,0);tx.clearRect(0,0,innerWidth,innerHeight);
 trail=trail.filter(p=>now-p.t<(p.d?900:350));
 if(trail.length<2)return;
 tx.lineCap='round';tx.lineJoin='round';
 for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];const age=1-(now-b.t)/(b.d?900:350);
  tx.strokeStyle=`rgba(255,255,255,${(b.d?.9:.3)*age})`;tx.lineWidth=(b.d?6:2.5)*age+1;
  tx.beginPath();tx.moveTo(a.x,a.y);tx.lineTo(b.x,b.y);tx.stroke();}
}

/* ---------------- input ---------------- */
const overlayOpen=()=>!!$('.overlay.on');
const poke=()=>{lastInput=clock};
let mapActive=false;
addEventListener('wheel',e=>{
 if(state!=='story'||overlayOpen())return;e.preventDefault();poke();
 const d=e.deltaY*(e.deltaMode===1?36:e.deltaMode===2?innerHeight:1);
 if(cur===4&&!rip&&window.City&&City.ready&&pos>=ST[4].len*.97&&(e.ctrlKey||e.target.closest('#world'))){City.setZoom(Math.exp(-clamp(d,-240,240)*(e.ctrlKey?.008:.0018)));return}
 if(!rip)target+=clamp(d,-160,160);
},{passive:false});
let ty=null,tid=null,tv=0,tt0=0;
const arrived=()=>cur===4&&pos>=ST[4].len*.97; // only then does a drag on the city pan the map
addEventListener('pointerdown',e=>{poke();if(e.pointerType!=='mouse'&&state==='story'&&!overlayOpen()&&!e.target.closest('#joy,#hold,.dockwrap,.tv,.overlay,#zin,#zout,#restart')&&!(arrived()&&e.target.closest('#world'))){ty=e.clientY;tid=e.pointerId;tv=0;tt0=performance.now()}});
addEventListener('pointermove',e=>{if(ty!==null&&e.pointerId===tid){const d=(ty-e.clientY)*2.4,n=performance.now();if(!rip)target+=d;tv=tv*.6+.4*d/Math.max(8,n-tt0);tt0=n;ty=e.clientY;poke()}});
const endTouch=e=>{if(e.pointerId!==tid)return;ty=null;tid=null;if(!rip&&state==='story'&&performance.now()-tt0<90)target+=clamp(tv*260,-900,900);tv=0};
addEventListener('pointerup',endTouch);addEventListener('pointercancel',endTouch);
addEventListener('keydown',e=>{
 poke();
 if(e.key==='Escape'){if(overlayOpen())closeOverlays();$('#dock').classList.remove('open');return}
 if(state==='gate'&&e.key==='Enter'){passGate();return}
 if(state!=='story'||overlayOpen()||rip)return;
 if(cur===4&&mapActive&&e.key.startsWith('Arrow')&&window.City){const k={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];City.pan(k[0],k[1]);e.preventDefault();return}
 if(['ArrowDown','PageDown',' '].includes(e.key)&&document.activeElement!==hold){target+=300;e.preventDefault()}
 if(['ArrowUp','PageUp'].includes(e.key)){target-=300;e.preventDefault()}
});

/* ---------------- hold to advance ---------------- */
const hold=$('#hold'),pr=hold.querySelector('.pr');let holdT=0,holding=false;const HOLD_S=.75;
hold.addEventListener('pointerdown',e=>{e.preventDefault();holding=true;hold.classList.add('down');try{hold.setPointerCapture(e.pointerId)}catch(_){}});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>hold.addEventListener(ev,()=>{holding=false;hold.classList.remove('down')}));
hold.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();holding=true;hold.classList.add('down')}});
hold.addEventListener('keyup',()=>{holding=false;hold.classList.remove('down')});
function advance(){const r=hold.getBoundingClientRect();holding=false;hold.classList.remove('down','show');goStage(cur+1,r.left+r.width/2,r.top+r.height/2)}

/* ---------------- overlays ---------------- */
function openOv(id){$('#'+id).classList.add('on');const x=$('#'+id+' .x');x&&setTimeout(()=>x.focus(),50)}
function closeOverlays(silent){const any=$$('.overlay.on');any.forEach(o=>o.classList.remove('on'));$$('.overlay video').forEach(v=>{if(v.id!=='lbv')v.pause()});const v=$('#lbv');v.pause();v.removeAttribute('src');v.load();}
function openDock(){if(!$('#dock').classList.contains('open')){$('#dock').classList.add('open');}}
$$('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))closeOverlays()}));
$('#menuBtn').addEventListener('click',()=>{const d=$('#dock');if(d.classList.contains('open')){d.classList.remove('open');return}openOv('menu')});
$('#navlist').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;closeOverlays(true);goStage(+b.dataset.go)});
$('#home').addEventListener('click',()=>{const r=$('#home').getBoundingClientRect();goStage(0,r.left+r.width/2,r.top+r.height/2)});
$('#pill').addEventListener('click',e=>{if(e.target.closest('a'))return;const d=$('#dock');d.classList.toggle('open')});
tvs.forEach(t=>t.addEventListener('click',()=>{const v=VIDEOS[+t.dataset.k];$('#lbt').textContent=v.t;$('#lbp').textContent=v.d;const el=$('#lbv');el.src=v.src;openOv('lb');el.play().catch(()=>{})}));
function openCard(i){const b=BUILDS[i];
 $('#card .panel').classList.toggle('wide',!!(b.points&&b.points.length>2));
 $('#cardbody').innerHTML=`<h3>${esc(b.name)}</h3><span class="won">${esc(b.won)}</span><div class="meta">${esc(b.meta)}</div>`+
  (b.video?`<figure class="cvid"><video controls playsinline preload="none" poster="${esc(b.video.poster)}" src="${esc(b.video.src)}"></video><figcaption>${esc(b.video.cap)}</figcaption></figure>`:'')+
  b.body.map(p=>`<p>${esc(p)}</p>`).join('')+
  (b.points?`<ul class="pts">${b.points.map(p=>`<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join('')}</ul>`:'')+
  (b.why?`<div class="why"><b>${esc(b.why[0])}</b><p>${esc(b.why[1])}</p></div>`:'')+
  (b.link?`<a class="go" href="${esc(b.link[1])}"${b.link[1].endsWith('.html')?' data-save':' target="_blank" rel="noopener"'}>${esc(b.link[0])}</a>`:'');
 $('#card .panel').scrollTop=0;openOv('card')}
/* ---------------- follow pop-up (from the beam building in the city) ---------------- */
const IC={
 li:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.2c0-3.1-1.66-4.96-4.33-4.96-1.83 0-2.73 1-3.18 1.71V8.5H9.56V20h3.37v-6.1c0-1.6.3-3.16 2.29-3.16 1.96 0 1.99 1.84 1.99 3.26V20h3.23v-6.8z"/></svg>',
 em:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
 yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.6v8.8l7.4-4.4z" fill="#fff"/></svg>',
 md:'<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><ellipse cx="7.2" cy="12" rx="5" ry="5.2"/><ellipse cx="15.7" cy="12" rx="2.5" ry="4.9"/><ellipse cx="20.6" cy="12" rx=".95" ry="4.4"/></svg>',
 nw:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h13v13a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v9.5a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/></svg>',
 cv:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8.5L19 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><path d="M8.5 12.5h7M8.5 16h5"/></svg>',
 tv:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M8.5 21.5h7M10.5 9.8v5.4l4.4-2.7z"/></svg>'};
const FOLLOW=[['li','#0a66c2','LinkedIn','Vihaan Sengupta','https://www.linkedin.com/in/vihaan-sengupta-b51994428/'],
 ['em','#e0301f','Email',['vihaansengupta2011','gmail.com'].join('@'),'mailto:'+['vihaansengupta2011','gmail.com'].join('@')],
 ['yt','#ff0033','AVtv on YouTube','@AmadorValleyTV','https://www.youtube.com/@AmadorValleyTV'],
 ['md','#141414','Medium','@v3rse1','https://medium.com/@v3rse1'],
 ['tv','#24504a','Journalism portfolio','My best segments','journalism.html'],
 ['nw','#b3262d','Amador Valley Today','My staff page','https://www.amadorvalleytoday.org/staff_name/vihaan-sengupta/'],
 ['cv','#e8806a','Resume','One page, PDF','Vihaan_Sengupta_Resume.pdf']];
$('#flinks').innerHTML=FOLLOW.map((f,i)=>`<a href="${esc(f[4])}" style="--i:${i}"${f[4].endsWith('.html')?' data-save':/^http|\.pdf$/.test(f[4])?' target="_blank" rel="noopener"':''}><span class="fic" style="background:${f[1]}">${IC[f[0]]}</span><span><b>${esc(f[2])}</b><small>${esc(f[3])}</small></span><svg class="fa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></a>`).join('');
function openFollow(x,y){
 x=x??innerWidth/2;y=y??innerHeight/2;
 const b=document.createElement('i');b.className='burst';b.style.left=x+'px';b.style.top=y+'px';document.body.appendChild(b);setTimeout(()=>b.remove(),900);
 const p=$('#follow .panel');p.style.transformOrigin=`${(x/innerWidth*100).toFixed(1)}% ${(y/innerHeight*100).toFixed(1)}%`;
 setTimeout(()=>openOv('follow'),RM?0:160);
}

/* ---------------- city controls ---------------- */
let jx=0,jy=0,drag=null,moved=0;
const world=$('#world'),joy=$('#joy');
world.addEventListener('pointerdown',e=>{if(e.target.closest('.clab'))return;if(e.pointerType!=='mouse'&&!arrived())return;drag={x:e.clientX,y:e.clientY};moved=0;try{world.setPointerCapture(e.pointerId)}catch(_){}});
world.addEventListener('pointermove',e=>{if(!drag||!window.City)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);City.pan(dx,dy);drag={x:e.clientX,y:e.clientY};poke()});
world.addEventListener('pointerup',e=>{
 const was=drag;drag=null;if(!was||moved>8||!window.City||!mapActive)return;
 const r=City.pick(e.clientX,e.clientY);if(r>=0)openCard(r);else if(r===-3)openFollow(e.clientX,e.clientY);
});
let jd=null;
joy.addEventListener('pointerdown',e=>{const r=joy.getBoundingClientRect();jd={cx:r.left+r.width/2,cy:r.top+r.height/2};try{joy.setPointerCapture(e.pointerId)}catch(_){};mvJ(e)});
const mvJ=e=>{if(!jd)return;let dx=e.clientX-jd.cx,dy=e.clientY-jd.cy;const l=Math.hypot(dx,dy),R=32;if(l>R){dx*=R/l;dy*=R/l}jx=dx/R;jy=dy/R;joy.style.setProperty('--jx',dx+'px');joy.style.setProperty('--jy',dy+'px');poke()};
joy.addEventListener('pointermove',mvJ);
['pointerup','pointercancel'].forEach(ev=>joy.addEventListener(ev,()=>{jd=null;jx=jy=0;joy.style.setProperty('--jx','0px');joy.style.setProperty('--jy','0px')}));
$('#restart').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();goGate(r.left+r.width/2,r.top+r.height/2)});
function lensMap(){ // displacement map for the liquid-glass edge: pixels near the rim push inward
 const b=$('#restart'),w=Math.round(b.offsetWidth),h=Math.round(b.offsetHeight);if(!w||!h)return;
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),d=g.createImageData(w,h),r=h/2,band=Math.min(16,h*.38);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const cx=Math.min(Math.max(x+.5,r),w-r),dx=x+.5-cx,dy=y+.5-r,dist=Math.hypot(dx,dy),edge=r-dist;
  let vx=0,vy=0;if(edge<band&&dist>0){const f=Math.pow(1-Math.max(0,edge)/band,2);vx=-dx/dist*f;vy=-dy/dist*f}
  const i=(y*w+x)*4;d.data[i]=128+vx*127|0;d.data[i+1]=128+vy*127|0;d.data[i+2]=128;d.data[i+3]=255}
 g.putImageData(d,0,0);const im=$('#lgmap');im.setAttribute('href',c.toDataURL());im.setAttribute('width',w);im.setAttribute('height',h);
}
requestAnimationFrame(lensMap);addEventListener('resize',lensMap);if(document.fonts)document.fonts.ready.then(lensMap);
$('#zin').addEventListener('click',()=>window.City&&City.setZoom(1.2));
$('#zout').addEventListener('click',()=>window.City&&City.setZoom(1/1.2));

/* ---------------- per-stage animation ---------------- */
const vis=(p,a,b,f=.07)=>ss(clamp((p-a)/f))*ss(clamp((b-p)/f));
const UPD=[
 (p,t)=>{
  const cnt=$('#s0 .count');const n=p<.75?3-Math.floor(clamp(p,0,.749)/.25):0;cnt.textContent=n||'';cnt.style.opacity=vis(p,0,.78,.05);
  const k=mobile()?.5:1;
  reels.forEach((r,i)=>{const side=i%2?1:-1;const tt=p*1.3-i*.11+.06;const z=-2300+tt*2700;const x=side*(250+(i*53%3)*120)*k;const y=((i*37)%5-2)*70;
   const o=ss(clamp(tt*4))*ss(clamp((1.02-tt)*5));
   r.style.transform=`translate3d(${x}px,${y+Math.sin(t*.0012+i)*8}px,${z}px) rotateY(${-side*22}deg) rotateZ(${side*4}deg)`;r.style.opacity=o.toFixed(3);r.style.setProperty('--w',(clamp(tt*1.25)*100).toFixed(0)+'%')});
 },
 (p,t)=>{
  if(window.Glass&&Glass.ready){Glass.update(p,t);return}
  const Wd=innerWidth,Ht=innerHeight,k=mobile()?.35:1;
  shards.forEach((s,i)=>{const sk=.29+i*.1,tt=(p-sk)/.3;const side=i%2?1:-1;
   if(tt<-.05||tt>1.05){s.style.opacity=0;return}
   const y=(.5-tt)*1.45*Ht,x=side*Wd*.17*k+(i%3-1)*30,z=-150+Math.sin(tt*3+i)*160;
   s.style.opacity=(ss(clamp(tt*5))*ss(clamp((1-tt)*5))).toFixed(3);
   s.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateX(${(tt-.5)*26}deg) rotateY(${-side*16+(tt-.5)*18}deg) rotateZ(${side*5+Math.sin(t*.001+i)*1.5}deg)`});
 },
 (p,t)=>{
  ST[2].el.style.setProperty('--np',clamp(p).toFixed(3));
  // videos rise in straight, then the camera keeps easing back so the scroll never feels finished
  const d=ss(clamp((p-.625)/.375));
  tvs.forEach((v,i)=>{const s=i?-1:1,tt=ss(clamp((p-.357-i*.056)/.223));v.style.opacity=tt.toFixed(3);
   v.style.transform=`translate3d(0,${(1-tt)*110+d*14+Math.sin(t*.0011+i*2)*3}px,${-420*(1-tt)-d*90}px) rotateX(${(1-tt)*9}deg) rotateY(${s*3.5*tt}deg)`;
   v.style.pointerEvents=tt>.9?'auto':'none'});
  const k=ss(clamp((p-.8)/.2));ST[2].el.style.setProperty('--nk',k.toFixed(3));
  scr.style.transform=k>0?`translate3d(0,${(-k*62).toFixed(2)}vh,0)`:'';scr.style.opacity=(1-k*k).toFixed(3);
  more.style.opacity=(vis(p,.67,1.5,.04)*(1-ss(clamp((p-.86)/.1)))).toFixed(3);
 },
 (p,t)=>{
  const m=mobile();
  const D=ss(clamp((p-.7)/.3)); // camera sinks into the clouds: cards drift up and away
  facts.forEach((f,i)=>{const tt=ss(clamp((p-.3-i*.035)/.08));const pp=m?[5,10+i*8.2]:FPOS[i];
   f.style.left=pp[0]+'%';f.style.top=pp[1]+'%';f.style.opacity=(tt*(1-ss(clamp((p-.84-i*.008)/.1)))).toFixed(3);
   f.style.transform=`translate3d(0,${(1-tt)*50+Math.sin(t*.0009+i)*5-D*innerHeight*(1.1+(i%3)*.18)}px,0) scale(${.9+tt*.1+D*.08})`});
 },
 (p,t,dt)=>{
  const wv=ss(clamp((p-.42)/.25));ST[4].el.style.setProperty('--wv',wv.toFixed(3));mapActive=p>.45;
  if(window.City&&City.ready){if(jx||jy)City.pan(-jx*9,-jy*9);City.update(clamp(p),t,dt)}
 }
];

/* ---------------- ripple rings overlay ---------------- */
function drawRings(R,k){
 const d=devicePixelRatio||1;fx.setTransform(d,0,0,d,0,0);fx.clearRect(0,0,innerWidth,innerHeight);
 if(!rip)return;const a=1-k;
 for(let i=0;i<3;i++){const r=R-i*70;if(r<=0)continue;
  fx.beginPath();fx.arc(rip.x,rip.y,r,0,Math.PI*2);fx.strokeStyle=`rgba(255,255,255,${(.32-i*.09)*a})`;fx.lineWidth=(i?1.2:2)*(1+a);fx.stroke();}
}

/* ---------------- main loop ---------------- */
const FILM=location.hash==='#film';
const nudge=$('#nudge'),nudgeT=$('#nudgeT');
let last=performance.now();
function frame(now){
 clock=now;const dt=Math.min(.05,(now-last)/1000);last=now;
 if(window.Shatter&&Shatter.active)Shatter.tick(now);
 if(state==='crack'){const k=clamp((now-crackAt)/750);crack=ss(k);if(k>=1&&!crackDone){crackDone=true;flash(()=>{crack=0;startStory(0)})}}
 if(flashAt>=0){const e=now-flashAt;let o;if(e<280)o=e/280;else{if(!flashFired){flashFired=true;flashCb&&flashCb()}o=1-(e-280)/700}if(e>980){o=0;flashAt=-1}FL.style.opacity=clamp(o).toFixed(3)}
 if(!RM&&now-grainT>83){grainT=now;GR.style.transform=`translate(${-(Math.random()*500|0)}px,${-(Math.random()*500|0)}px)`}
 gx+=(mx-gx)*.12;gy+=(my-gy)*.12;glow.style.transform=`translate(${gx}px,${gy}px)`;
 {const tx=canHover&&!RM?clamp(mx/innerWidth*2-1,-1,1):0,ty=canHover&&!RM?clamp(my/innerHeight*2-1,-1,1):0,k=1-Math.exp(-dt/RIG.tc);rx+=(tx-rx)*k;ry+=(ty-ry)*k;
  const tf=`translate3d(${(-rx*RIG.px).toFixed(2)}px,${(-ry*RIG.px).toFixed(2)}px,0) rotateY(${(-rx*RIG.deg).toFixed(3)}deg) rotateX(${(ry*RIG.deg).toFixed(3)}deg)`;
  for(const s of ST)if(s.rig&&s.el.classList.contains('on'))s.rig.style.transform=tf;
  if(state==='gate'||state==='crack')ST.gateRig.style.transform=tf;
  if(window.City&&City.ready)City.setRig(rx,ry);}
 if(state==='gate'||state==='crack')drawTrail(now);
 if(state==='gate'&&!gate.classList.contains('ready')&&(RM||freezeAt>=0&&now-freezeAt>1500))gate.classList.add('ready');
 let p=0,R=-1;
 if(state==='story'){
  let s=ST[cur];
  // newsroom → clouds → city is one continuous scroll in both directions
  const fw=(cur===2||cur===3)&&!rip,bk=(cur===3||cur===4)&&!rip;
  if(target>s.len+(fw?600:0))target=s.len+(fw?600:0);
  if(bk){if(target<-600)target=-600}
  else if(target<0){if(cur===0||rip)target=Math.max(target,0);else if(target<-260){goStage(cur-1,innerWidth/2,innerHeight*.25,true)}else target=Math.max(target,-300)}
  pos+=(target-pos)*(RM?1:1-Math.pow(.915,dt*60));
  if(fw&&pos>=s.len){const L=s.len,pp=pos,tt=target;setStage(cur+1);s=ST[cur];pos=pp-L;target=tt-L}
  else if(bk&&pos<0){const pp=pos,tt=target;setStage(cur-1);s=ST[cur];pos=s.len+pp;target=s.len+tt}
  p=pos/s.len;
  for(const it of s.items){const v=vis(p,it.a,it.b);if(Math.abs(v-it.v)>.002){it.v=v;it.e.style.setProperty('--v',v.toFixed(3))}}
  UPD[cur](p,now,dt);
  if(rip&&rip.from===4&&window.City&&City.ready)City.update(1,now,dt);
  if(rip){const k=clamp((now-rip.t0)/RDUR);const e=1-Math.pow(1-k,3);R=e*rip.Rm;
   ripMask(Math.max(1,R));drawRings(R,k);
   if(k>=1){const o=rip.oldEl,n=rip.newEl;if(rip.to===-1){o.classList.remove('on');state='gate';requestAnimationFrame(()=>n.style.transition='')}else if(rip.from!==rip.to)o.classList.remove('on');for(const el of [o,n]){el.style.webkitMaskImage=el.style.maskImage=''}n.style.zIndex='';rip=null;busy=false;drawRings(0,1);R=-1}}
  const showHold=cur<2&&p>.955&&!busy&&!rip;
  hold.classList.toggle('show',showHold);
  if(showHold){holdT=clamp(holdT+(holding?dt/HOLD_S:-dt*2.5));pr.style.strokeDashoffset=(314*(1-holdT)).toFixed(1);if(holdT>=1)advance()}
  else if(holdT){holdT=0;pr.style.strokeDashoffset=314}
  // ruler: hook 0–25, content 25–50, newsroom 50–70, clouds 70–99, city 100
  const RB=[0,25,50,70,100],pct=cur>=4?100:RB[cur]+(RB[cur+1]-RB[cur])*clamp(p);
  $('#rval').textContent=(cur>=4?100:Math.min(99,Math.round(pct)))+'%';
  document.querySelector('.ruler .ticks').style.setProperty('--rx',(-pct*8.8).toFixed(1)+'px');
  // idle nudge
  // newsroom: the hold ring sits in the open space (above the videos on desktop, under the portfolio button on phones)
  if(hold.style.top)hold.style.top='';
  const cue=cur===2&&p>.67&&p<.88; // the newsroom already says keep scrolling
  const idle=!rip&&!overlayOpen()&&!holding&&!cue&&!showHold&&now-lastInput>3500;
  if(idle){const k=cur===4&&p>.9?'Drag the <br>city':'Keep <br>scrolling';if(nudgeT.dataset.k!==k){nudgeT.dataset.k=k;nudgeT.innerHTML=k}}
  nudge.classList.toggle('show',idle);document.body.classList.toggle('idle',idle);
 }
 if(gl){
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,RM?0:now/1000);const ovl=state==='story'&&cur===4&&!rip&&p<.45;cv.style.zIndex=ovl?'11':'';
  let fo=0,fq=0,fy=0;if(state==='story'&&!rip){if(cur===2){fo=ss(clamp((p-.8)/.2));fy=fo*.6}else if(cur===3&&p<.12){fo=1;fq=clamp(p/.12);fy=.6+fq*.6}}
  gl.uniform1f(U.FO,fo);gl.uniform1f(U.FQ,fq);gl.uniform1f(U.FY,fy);
  gl.uniform1f(U.M,ovl?4:mode);gl.uniform1f(U.K,crack);gl.uniform1f(U.P,ovl?1+clamp(p/.45):state==='story'?clamp(p):0);
  gl.uniform1f(U.FZ,freezeAt<0?(state==='load'?0:1):RM?1:clamp((now-freezeAt)/2600));
  gl.uniform2f(U.MS,gx*GS,(innerHeight-gy)*GS);gl.uniform2f(U.CAM,rx*RIG.bg*GS,-ry*RIG.bg*GS);
  if(rip){gl.uniform1f(U.M0,rip.oldMode);gl.uniform1f(U.P0,rip.oldP);gl.uniform2f(U.RC,(rip.x+rx*RIG.bg)*GS,(innerHeight-rip.y-ry*RIG.bg)*GS);gl.uniform1f(U.RR,R*GS);gl.uniform1f(U.RW,130*GS)}else gl.uniform1f(U.RR,-1);
  gl.drawArrays(gl.TRIANGLES,0,3);
 }
 if(!FILM)requestAnimationFrame(frame);
}
let filmNow=performance.now();
if(!FILM)requestAnimationFrame(frame);
window.__vs={get state(){return state},get cur(){return cur},get p(){return pos/ST[cur].len},get city(){return !!(window.City&&City.ready)},
 go:i=>{state='story';$('#gate').classList.add('off');$('#hud').classList.add('on');$('#loader').classList.add('done');setStage(i)},
 to:v=>{target=pos=v},aim:v=>{target=v},tick:ms=>{filmNow+=ms;frame(filmNow)}};
}
