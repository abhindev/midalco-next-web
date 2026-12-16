'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { WA_NUMBER, IMAGES, PROFILE_SYSTEMS } from '../../lib/config';

// Runs the page behaviour once on the client. All listeners, GSAP tweens and
// ScrollTriggers created here are torn down on unmount (and StrictMode remount).
export default function Experience() {
  useEffect(() => {
    const ac = new AbortController();
    const add = window.addEventListener;
    window.addEventListener = function (t, f, o) {
      const opt = typeof o === 'object' ? o : { capture: !!o };
      return add.call(window, t, f, { ...opt, signal: ac.signal });
    };
    let R;
    const ctx = gsap.context(() => {

const P=PROFILE_SYSTEMS;
const FAQ=[['Which profile series should I choose?','It depends on the opening size, layout and required operation. Final selection follows site measurement and catalogue confirmation.'],
['Can I get an estimate before a site visit?','Share a few photos, your location and a short description of the project. MIDALCO can help identify what to discuss during a site visit.'],
['Are mosquito mesh options available?','The catalogue lists mesh in the 2.5-track P-60, mesh-compatible P-55 and selected T-62 configurations. Availability is confirmed per project.'],
['Can you install windows across Kerala?','Service is based in Wayanad and confirmed service areas. Share your project location to check.'],
['Can you repair an existing uPVC window?','Send details through the enquiry form and MIDALCO will confirm what can be done.'],
['What affects the quotation?','The selected profile series, opening sizes and number of openings, layout and required operation.']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger);
for(const k in IMAGES)$$('[data-k="'+k+'"]').forEach(e=>{e.style.backgroundImage='url('+IMAGES[k]+')';e.classList.add('has')});
/* nav */
const nav=$('#nav'),menu=$('#menu'),bg=$('#bg');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});
bg.onclick=()=>{const o=menu.classList.toggle('o');bg.setAttribute('aria-expanded',o);bg.textContent=o?'CLOSE':'MENU';document.body.style.overflow=o?'hidden':''};
$$('#menu a').forEach(a=>a.onclick=()=>bg.click());
$$('section[id]').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:e=>e.isActive&&$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+s.id))}));
/* split headlines */
$$('[data-split]').forEach(h=>{const w=h.textContent.split(' ');h.innerHTML=w.map(x=>'<span class="ln"><span>'+x+'</span></span>').join(' ');
 if(!RM)gsap.from(h.querySelectorAll('.ln>span'),{yPercent:110,duration:1,ease:'power4.out',stagger:.06,scrollTrigger:{trigger:h,start:'top 88%'}})});
if(!RM){$$('.rv').forEach(e=>{gsap.fromTo(e,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.2,ease:'power3.inOut',scrollTrigger:{trigger:e,start:'top 85%'}});
 gsap.fromTo(e,{backgroundPositionY:'30%'},{backgroundPositionY:'70%',ease:'none',scrollTrigger:{trigger:e,scrub:true}})});
 gsap.fromTo('#finbg',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.fin',scrub:true}});
 $$('.four>div').forEach((d,i)=>gsap.from(d,{y:40,opacity:0,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:d,start:'top 90%'}}));
 $$('.row').forEach(r=>gsap.from(r,{opacity:0,y:20,duration:.7,scrollTrigger:{trigger:r,start:'top 92%'}}))}
/* rows */
$('#rows').innerHTML=P.slice().sort((a,b)=>['T-62','T-60','P-60','P-55','P-39'].indexOf(a.id)-['T-62','T-60','P-60','P-55','P-39'].indexOf(b.id)).map(p=>`<div class="row"><b>${p.id}</b><div><div class="mono">${p.cat}</div></div><div class="c">${p.cf}</div><a href="#contact" data-enq="${p.id}">Enquire ↗</a></div>`).join('');
$$('[data-enq]').forEach(a=>a.onclick=()=>{$('[name=prod]').value='Profile systems';$('[name=d]').value='Enquiry about '+a.dataset.enq+'. '+$('[name=d]').value.replace(/^Enquiry about [^.]*\. /,'')});
/* timeline */
gsap.to('#pg',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 70%',end:'bottom 60%',scrub:true}});
$$('.st').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 65%',onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')}));
/* FAQ */
$('#faq').innerHTML=FAQ.map((f,i)=>`<h3><button class="q" aria-expanded="false" aria-controls="a${i}">${f[0]}<i>+</i></button></h3><div class="a" id="a${i}" role="region"><p>${f[1]}</p></div>`).join('');
$$('.q').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')=='true';
 $$('.q').forEach(o=>{if(o!==b&&o.getAttribute('aria-expanded')=='true'){o.setAttribute('aria-expanded','false');gsap.to('#'+o.getAttribute('aria-controls'),{height:0,duration:.45,ease:'power3.inOut'})}});
 b.setAttribute('aria-expanded',!open);gsap.to('#'+b.getAttribute('aria-controls'),{height:open?0:'auto',duration:.5,ease:'power3.inOut',onComplete:()=>ScrollTrigger.refresh()})});
/* form */
$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;let ok=true;
 [['name',v=>v.trim().length>1,'Please enter your name'],['phone',v=>/^[+\d][\d\s-]{7,}$/.test(v.trim()),'Enter a valid phone number'],['loc',v=>v.trim().length>1,'Please enter the project location']].forEach(([n,t,m])=>{const el=f[n],er=el.parentNode.querySelector('.err');const g=t(el.value);er.textContent=g?'':m;el.setAttribute('aria-invalid',!g);if(!g)ok=false});
 if(!ok)return;const t=`Hello MIDALCO, I’d like to enquire.\nName: ${f.name.value}\nPhone: ${f.phone.value}\nLocation: ${f.loc.value}\nInterest: ${f.prod.value}\nOpenings: ${f.n.value||'Not sure'}\nDetails: ${f.d.value||'—'}`;
 if(!WA_NUMBER)$('#fn').textContent='WhatsApp number is not configured yet. Opening WhatsApp so you can choose the contact (set NEXT_PUBLIC_WA_NUMBER).';
 open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t),'_blank','noopener')};
/* ===== 3D (Hairline isometric line style) ===== */
(function(){
 const cv=$('#gl');
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){cv.style.display='none';return}
 const mob=innerWidth<820;
 R.setPixelRatio(Math.min(devicePixelRatio,mob?1.5:2));
 const S=new THREE.Scene();
 const C=new THREE.OrthographicCamera(-1,1,1,-1,-40,80);
 C.position.set(10,5.6,10);C.lookAt(0,0,0);

 // Hairline palette matching --bg (#f4f1ea), --ink (#111), --mut (#6b6f73), --blue (#1226ff)
 const COL={plate:0xf4f1ea,edge:0x111111,mid:0x6b6f73,lo:0xbab6ae,hi:0x1226ff};
 const matPlate=new THREE.MeshBasicMaterial({color:COL.plate,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
 const matGlassPlate=new THREE.MeshBasicMaterial({color:COL.plate,transparent:true,opacity:0.45,depthWrite:false,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2});
 const mkLineMat=(color,opacity=1)=>new THREE.LineBasicMaterial({color,transparent:opacity<1,opacity});
 const mEdge=mkLineMat(COL.edge),mMid=mkLineMat(COL.mid),mLo=mkLineMat(COL.lo),mHi=mkLineMat(COL.hi);
 const mDash=new THREE.LineDashedMaterial({color:COL.mid,dashSize:0.09,gapSize:0.09,transparent:true,opacity:0});

 const geos=[],mats=[matPlate,matGlassPlate,mEdge,mMid,mLo,mHi,mDash];
 const trackGeo=(g)=>{geos.push(g);return g};

 // Solid Hairline block: opaque ground-colored plate + crisp edge lines
 const parts=[];
 function part(w,h,d,x,y,z,lineMat=mMid){
  const grp=new THREE.Group();
  const bg=trackGeo(new THREE.BoxGeometry(w,h,d));
  const eg=trackGeo(new THREE.EdgesGeometry(bg,25));
  const mesh=new THREE.Mesh(bg,matPlate);
  const lines=new THREE.LineSegments(eg,lineMat);
  grp.add(mesh,lines);grp.position.set(x,y,z||0);
  parts.push({grp,lines,base:lineMat});
  return grp;
 }
 function frame(w,h,t,d,lineMat=mEdge){
  const g=new THREE.Group(),children=[];
  const addP=(pw,ph,pd,px,py,pz)=>{const p=part(pw,ph,pd,px,py,pz,lineMat);children.push(p);g.add(p)};
  addP(w,t,d,0,h/2-t/2,0);addP(w,t,d,0,-h/2+t/2,0);
  addP(t,h-2*t,d,-w/2+t/2,0,0);addP(t,h-2*t,d,w/2-t/2,0,0);
  g.userData.setMat=(m)=>children.forEach(c=>{c.children[1].material=m});
  return g;
 }
 function glassPane(w,h){
  const g=new THREE.Group();
  const pg=trackGeo(new THREE.PlaneGeometry(w,h));
  const fill=new THREE.Mesh(pg,matGlassPlate);
  const border=new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(pg,25)),mLo);
  const sheenPos=new Float32Array([-w*0.28,-h*0.26,0.004,w*0.22,h*0.28,0.004,-w*0.14,-h*0.32,0.004,w*0.04,-h*0.1,0.004]);
  const sg=trackGeo(new THREE.BufferGeometry());sg.setAttribute('position',new THREE.BufferAttribute(sheenPos,3));
  const sheen=new THREE.LineSegments(sg,mLo);
  g.add(fill,border,sheen);
  g.userData.setMat=(m)=>{border.material=m};
  return g;
 }

 const W=new THREE.Group();S.add(W);W.scale.setScalar(mob?0.78:1);
 const outer=frame(4.2,3.16,0.22,0.42,mEdge);
 const track=new THREE.Group();
 track.add(part(3.84,0.08,0.34,0,-1.35,0,mMid),part(3.84,0.05,0.06,0,-1.29,0.08,mMid),part(3.84,0.05,0.06,0,-1.29,-0.08,mMid));

 const sash=()=>{
  const g=new THREE.Group(),fr=frame(1.98,2.74,0.11,0.11,mEdge),gl=glassPane(1.76,2.52);
  g.add(fr,gl);g.userData={gl,fr};return g;
 };
 const sL=sash(),sR=sash(),pL=new THREE.Group(),pR=new THREE.Group();
 pL.add(sL);pR.add(sR);sL.position.x=0.97;sR.position.x=-0.97;

 // Hairline dotted mosquito mesh screen + slim perimeter frame
 const meshGrp=new THREE.Group();
 const meshFr=frame(1.88,2.64,0.07,0.06,mMid);
 const dotPts=[];
 for(let r=-5;r<=5;r++)for(let c=-3;c<=3;c++)dotPts.push(c*0.22,r*0.21,0);
 const dg=trackGeo(new THREE.BufferGeometry());dg.setAttribute('position',new THREE.Float32BufferAttribute(dotPts,3));
 const mMeshDots=new THREE.PointsMaterial({color:COL.mid,size:mob?2.2:2.6,sizeAttenuation:false,transparent:true,opacity:0});
 mats.push(mMeshDots);
 const meshDots=new THREE.Points(dg,mMeshDots);
 const meshPlate=new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.74,2.5)),matGlassPlate);
 meshGrp.add(meshFr,meshPlate,meshDots);
 W.add(outer,track,pL,pR,meshGrp);

 // Dashed explosion guide lines linking separated layers
 const guideCoords=new Float32Array(8*3*2);
 const guideGeo=trackGeo(new THREE.BufferGeometry());
 guideGeo.setAttribute('position',new THREE.BufferAttribute(guideCoords,3));
 const guides=new THREE.LineSegments(guideGeo,mDash);
 W.add(guides);

 // Crisp ground footprint line (replaces blurred circle shadow)
 const footG=trackGeo(new THREE.EdgesGeometry(trackGeo(new THREE.BoxGeometry(4.4,0.001,0.9)),25));
 const foot=new THREE.LineSegments(footG,mLo);foot.position.y=-1.82;W.add(foot);

 const st={p:0,mx:0};const E=gsap.parseEase('power2.inOut'),seg=(p,a,b)=>E(Math.min(1,Math.max(0,(p-a)/(b-a))));
 function setGuides(e){
  mDash.opacity=e*0.85;
  if(e<=0.01)return;
  const pos=guideGeo.attributes.position.array;
  const zOut=outer.position.z,zL=sL.position.z,zR=sR.position.z,zGL=sL.userData.gl.position.z,zGR=sR.userData.gl.position.z,zM=meshGrp.position.z;
  const lines=[
   [[-1.98,1.46,zOut],[-1.98,1.46,zL]],[[1.98,1.46,zOut],[1.98,1.46,zR]],
   [[-1.98,-1.46,zOut],[-1.98,-1.46,zL]],[[1.98,-1.46,zOut],[1.98,-1.46,zR]],
   [[-1.82,1.24,zL],[-1.82,1.24,zGL]],[[1.82,1.24,zR],[1.82,1.24,zGR]],
   [[0.12,1.28,zOut],[0.12,1.28,zM]],[[1.82,-1.28,zOut],[1.82,-1.28,zM]],
  ];
  let idx=0;
  for(const [a,b] of lines){pos[idx++]=a[0];pos[idx++]=a[1];pos[idx++]=a[2];pos[idx++]=b[0];pos[idx++]=b[1];pos[idx++]=b[2]}
  guideGeo.attributes.position.needsUpdate=true;
  guides.computeLineDistances();
 }

 function upd(){
  const p=st.p,e=seg(p,.2,.4)-seg(p,.5,.6),sl=seg(p,.55,.7)-seg(p,.7,.74),cs=seg(p,.74,.82)-seg(p,.88,.94);
  const zoom=THREE.MathUtils.lerp(1,1.08,seg(p,0,.2))-e*0.22;
  C.zoom=zoom;C.updateProjectionMatrix();
  W.rotation.y=-0.12+seg(p,0,.2)*0.22-e*0.26+seg(p,.9,1)*0.08+st.mx*0.14;
  W.rotation.x=-0.02+e*0.05;
  outer.position.z=-1.45*e;track.position.set(0,-1.05*e,-0.55*e);
  sL.position.z=0.06+0.48*e;sR.position.z=-0.06+0.88*e;
  sL.userData.gl.position.z=0.88*e;sR.userData.gl.position.z=1.45*e;
  pL.position.x=-1.95;pR.position.x=1.95-sl*1.02;pL.rotation.y=-cs*1.15;pR.rotation.y=cs*1.15;pL.position.z=0;pR.position.z=0;
  meshGrp.position.set(0.95,0,-0.45-1.05*e);
  meshGrp.visible=e>0.01;mMeshDots.opacity=e*0.9;
  mMeshDots.color.setHex(p>=.22&&p<.52?COL.hi:COL.mid);

  // Hairline Rule 04: one active cobalt highlight follows the current act
  const actBreak=p>=.22&&p<.52,actSlide=p>=.52&&p<.74,actCase=p>=.74&&p<.9;
  outer.userData.setMat(actBreak?mMid:mEdge);
  sL.userData.fr.userData.setMat(actCase?mHi:mEdge);
  sR.userData.fr.userData.setMat(actCase||actSlide||p<.22?mHi:mEdge);
  sL.userData.gl.userData.setMat(actBreak?mMid:mLo);
  sR.userData.gl.userData.setMat(actBreak?mMid:mLo);
  meshFr.userData.setMat(actBreak?mHi:mMid);

  setGuides(e);
  document.querySelectorAll('.cap,.call').forEach(c=>{const[a,b]=c.dataset.r.split(',');c.classList.toggle('on',p>=+a&&p<+b)});
  R.render(S,C);
 }
 function size(){
  const w=innerWidth,h=innerHeight,asp=w/h,isMob=w<820,fh=isMob?9.8:5.6;
  W.scale.setScalar(isMob?0.58:1);
  C.left=-fh*asp/2;C.right=fh*asp/2;C.top=fh/2;C.bottom=-fh/2;
  C.setViewOffset(w,h,isMob?0:-w*0.18,isMob?h*0.24:0,w,h);
  C.updateProjectionMatrix();
  R.setSize(w,h,false);upd();
 }
 addEventListener('resize',size);size();
 if(RM){st.p=.3;upd();return}
 ScrollTrigger.create({trigger:'#story',start:'top top',end:'bottom bottom',scrub:.8,onUpdate:s=>{st.p=s.progress;upd()}});
 gsap.to(st,{p:0,duration:0});
 addEventListener('pointermove',e=>{st.mx=e.clientX/innerWidth-.5;upd()},{passive:true});
 ScrollTrigger.create({trigger:'#story',start:'bottom top',onEnter:()=>cv.style.visibility='hidden',onLeaveBack:()=>cv.style.visibility='visible'});
 gsap.from(W.position,{y:-.45,duration:1.8,ease:'power3.out',onUpdate:upd});

 const disposeThree=()=>{geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose())};
 const prevDispose=R.dispose.bind(R);
 R.dispose=()=>{disposeThree();prevDispose()};
})();

    });
    window.addEventListener = add;
    return () => {
      ac.abort();
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (R) R.dispose();
      document.body.style.overflow = '';
    };
  }, []);
  return null;
}
