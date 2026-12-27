import * as T from './three.js';
const $=s=>document.querySelector(s),D=$('dialog'),S=new T.Scene(),C=new T.PerspectiveCamera(34,1,.05,160),R=renderer();
document.body.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,1.6));
S.background=new T.Color(0x102347);S.fog=new T.FogExp2(0x193766,.012);
function resize(){let w=innerWidth,h=innerHeight;C.aspect=w/h;C.fov=w<=750?Math.max(41,Math.min(82,38*h/w)):35;C.position.set(w<=750?-.95:-1.73,1.49,5.8);C.lookAt(w<=750?-.25:-.55,1.19,-3);C.setViewOffset(w,h,w>750?-w*.12:0,0,w,h);C.updateProjectionMatrix();R.setSize(w,h)}
resize();addEventListener('resize',resize);
S.add(new T.HemisphereLight(0xf4faff,0x95b4ae,1.85));
for(let x of [-9,9]){let l=new T.DirectionalLight(0xfffaff,1.65);l.position.set(x,12,x);S.add(l)}
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>add(p,new T.Group,...a),mat=c=>typeof c=='object'?c:new T.MeshStandardMaterial({color:c,roughness:.84}),mesh=(p,g,c,...a)=>add(p,new T.Mesh(g,mat(c)),...a),box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z),oval=(p,c,x,y,z,w,h,d)=>{let o=mesh(p,new T.SphereGeometry(1,10,7),c,x,y,z);o.scale.set(w,h,d);return o};
function tex(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
const flat=(c,t)=>new T.MeshBasicMaterial({color:c,map:t||null,side:T.DoubleSide,transparent:true});
function plane(p,m,x,y,z,w,h){return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z)}
const grass=tex(1024,1024,(g,w,h)=>{g.fillStyle='#287046';g.fillRect(0,0,w,h);for(let i=0;i<190000;i++){g.fillStyle=Math.random()<.5?'#002a2666':'#9ec65159';g.fillRect(Math.random()*w,Math.random()*h,1,5)}});
grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(9,7);grass.anisotropy=8;
plane(S,new T.MeshStandardMaterial({map:grass}),0,0,-22,80,64).rotation.x=-Math.PI/2;
for(let i=-1;i<6;i++){let m=flat(0x033e37);m.opacity=.2;plane(S,m,0,.003,-i*10,80,5).rotation.x=-Math.PI/2}
const white=0xf5ffff;
function stripe(x,z,w,d){box(S,white,x,.01,z,w,.009,d)}
stripe(0,0,66,.12);for(let [w,d] of [[18.32,5.5],[40.32,16.5]]){stripe(0,-d,w,.11);for(let k of [-1,1])stripe(k*w/2,-d/2,.11,d)}
mesh(S,new T.RingGeometry(9.05,9.16,80,.0+1,.65,1.84),white,0,.02,-11).rotation.x=-Math.PI/2;
const crowd=tex(2048,256,(g,w,h)=>{g.fillStyle='#091530';g.fillRect(0,0,w,h);for(let j=0;j<19;j++)for(let i=0;i<260;i++){let x=i*8+Math.random()*4,y=j*14;g.fillStyle=['#203c65','#2563aa','#a1aed1','#1b2850','#b13952','#121e36'][Math.floor(Math.random()*6)];g.fillRect(x,y,6,9);g.fillStyle='#ad9387';g.fillRect(x+1,y-4,4,4);if(Math.random()<.025){g.fillStyle='white';g.fillRect(x,y,3,3)}}});
const glow=tex(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#ffffff');a.addColorStop(.18,'#99cbffa0');a.addColorStop(1,'#438aff00');g.fillStyle=a;g.fillRect(0,0,128,128)});
const ad=tex(1024,64,g=>{g.fillStyle='#10204c';g.fillRect(0,0,1024,64);g.font='italic 900 40px Arial';g.fillStyle='#cbff42';g.fillText('HARRY YUE      /      SOFTWARE ENGINEERING',35,47)});
for(let i=-6;i<=6;i++){let a=i*Math.PI/12,p=group(S,44*Math.sin(a),0,-13-44*Math.cos(a));p.rotation.y=-a;
for(let j=0;j<3;j++){let y=3+j*4.2;plane(p,flat(white,crowd),0,y,-j*2,13.5,3.9).rotation.x=-.38;box(p,0x122041,0,y+2,-j*2,14,.4,1);box(p,flat(0x5194f9),0,y+1.84,-j*2+.55,14,.085,.1)}
plane(p,flat(white,ad),0,.63,1,12,1.1);box(p,0x0a152a,0,14,-2,14,.55,7);
if(i%2){for(let k=-5;k<=5;k++){for(let j=0;j<2;j++)box(p,flat(white),k*.59,13.6-j*.49,1.65,.5,.4,.1);if(k%2===0)plane(p,flat(white,glow),k*.62,13.4,1.8,9,9)}}
}
const net=tex(128,128,g=>{g.strokeStyle='#ffffffac';g.lineWidth=6;g.strokeRect(0,0,128,128)});
function grid(w,h,x,y,z,axis){let t=net.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/.16,h/.16);let o=plane(S,flat(white,t),x,y,z,w,h);o.rotation[axis]=Math.PI/2}
for(let k of [-1,1]){mesh(S,new T.CylinderGeometry(.061,.061,2.5,24),white,3.66*k,1.25,0);grid(2.2,2.44,3.66*k,1.22,1.1,'y')}
grid(7.32,2.2,0,2.48,1.1,'x');mesh(S,new T.CylinderGeometry(.061,.061,7.44,24),white,0,2.5,0).rotation.z=Math.PI/2;
const shadowMap=tex(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#000c');a.addColorStop(1,'#0000');g.fillStyle=a;g.fillRect(0,0,128,128)});
function shadow(w,d){let o=plane(S,flat(white,shadowMap),0,.025,0,w,d);o.rotation.x=-Math.PI/2;return o}
function player(n,x,z,kit,skin,keeper=false){
let p=group(S,x,.95,z),sh=shadow(1.65,.85),arms=[],legs=[],dark=0x111b30,hair=0x211813,shorts=keeper?dark:white;
function segment(parent,c,r,s,h,y=0){return mesh(parent,new T.CylinderGeometry(r,s,h,12),c,0,y-h/2,0)}
let torso=group(p);let shirt=segment(torso,kit,.265,.19,.54,.57);shirt.scale.z=.58;
oval(torso,kit,0,.508,0,.275,.105,.15);oval(p,shorts,0,0,0,.218,.135,.142);
segment(torso,skin,.081,.083,.15,.699);segment(torso,dark,.105,.115,.035,.607);
let head=group(torso,0,.775,.015);oval(head,skin,0,0,0,.123,.158,.135);oval(head,hair,0,.075,-.018,.132,.109,.139);oval(head,skin,0,-.013,.13,.023,.036,.025);
for(let k of [-1,1]){
oval(head,skin,k*.12,0,0,.023,.032,.022);oval(head,hair,k*.05,.019,.122,.013,.009,.01);
let arm=group(torso,k*.241,.5,0),elbow=group(arm,0,-.307,0);
oval(arm,kit,0,0,0,.093,.087,.105);segment(arm,kit,.095,.074,.31);segment(arm,dark,.082,.08,.035,-.15);segment(elbow,keeper?kit:skin,.076,.052,.29);
oval(elbow,keeper?white:skin,0,-.33,0,.069,.098,.063);if(keeper)segment(elbow,dark,.073,.073,.066,-.238);arms.push([arm,elbow]);
let leg=group(p,k*.116,0,0),knee=group(leg,0,-.431,0);
segment(leg,skin,.105,.075,.44);segment(leg,shorts,.116,.105,.28);segment(leg,kit,.11,.108,.029,-.247);oval(knee,skin,0,0,0,.077,.078,.078);segment(knee,keeper?dark:kit,.083,.049,.407,-.036);segment(knee,white,.084,.083,.038,-.067);oval(knee,dark,0,-.43,.053,.075,.065,.151);oval(knee,keeper?0xff7022:0xcaff3e,0,-.47,.053,.074,.027,.15);legs.push([leg,knee])
}
let label=tex(256,256,g=>{g.fillStyle=keeper?'#111827':'white';g.font='bold 39px Arial';g.textAlign='center';g.fillText(keeper?'YUE':'',128,45);g.font='900 190px Arial';g.fillText(n,128,212)});
let badge=plane(torso,flat(white,label),0,.334,keeper?-.156:.156,.33,.37);if(keeper){badge.rotation.y=Math.PI;p.rotation.y=Math.PI}
return {p,sh,arms,legs,torso,x,z,keeper}}
const staticCount=S.children.length;const K=player(1,.1,-.1,0xffb71c,0xa76544,true),A=player(9,-.63,-14.2,0xe22941,0x8b5039);
let players=[K,A];for(let [i,x] of [-8,-5.8,5.6,7.8].entries())players.push(player(i+3,x,-19.5,i%2?0xe22941:0x2360d4,i%2?0xe2a67d:0x743b28));
let ball=group(S,0,.12,-11),bs=shadow(.48,.34);
oval(ball,white,0,0,0,.114,.114,.114);
for(let v of new T.IcosahedronGeometry(1).attributes.position.array.reduce((a,v,i)=>{if(i%3===0)a.push([]);a.at(-1).push(v);return a},[]).filter((v,i,a)=>a.findIndex(x=>String(x)===String(v))===i)){let o=mesh(ball,new T.CircleGeometry(.041,5),0x0b1424,...v.map(x=>x*.111));o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...v))}
const names=['Home','Projects','Experience','About','Contact'],icons=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M3 5H10L12 8H21V20H3Z','M3 7H21V20H3ZM8 7V4H16V7M3 12H21','M4 21Q4 13 12 13T20 21M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7','M2 5H22V19H2ZM2 5L12 13L22 5'];
let start=-100,choice=0,dir=1,save=false,goals=0,saves=0,scored=false,busy=false,seq=0;
const buttons=names.map((name,i)=>{let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+name;b.onclick=()=>shoot(i);$('nav').append(b);return b});
function select(i){buttons.forEach((b,j)=>b.classList.toggle('active',i===j))}
select(0);const msg=$('#hint div');
const target=$('#target'),aim=$('#aim'),practice=$('#replay'),idle=msg.textContent;
let shot,goalie,commit=0,side=1;
const ray=new T.Raycaster(),goalPlane=new T.Plane(new T.Vector3(0,0,1),.1);
function point(x,y){
 C.updateMatrixWorld();ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},C);
 let v=ray.ray.intersectPlane(goalPlane,new T.Vector3());
 v.x=T.MathUtils.clamp(v.x,-3.42,3.42);v.y=T.MathUtils.clamp(v.y,.23,2.23);return v
}
function mark(el,v){
 let a=v.clone().project(C);el.style.left=(1+a.x)*50+'%';el.style.top=(1-a.y)*50+'%';el.hidden=false
}
function shoot(i){
 if(busy||D.open)return;
 choice=i;select(Math.max(i,0));busy=true;scored=save=false;goalie=null;practice.disabled=true;
 const w=innerWidth,h=innerHeight,mobile=w<=750;
 const left=mobile?42:$('aside').getBoundingClientRect().right+45,right=w-45;
 const x=left+(right-left)*(Math.random()<.5?.08+.21*Math.random():.71+.21*Math.random());
 const top=Math.max(116,h*.22),bottom=Math.max(top+5,Math.min(h*.72,h-(mobile?200:112)));
 shot=point(x,top+Math.random()*(bottom-top));dir=Math.sign(shot.x)||1;
 start=performance.now()/1000;msg.textContent='GET READY · CLICK THE GREEN RING';
}
R.domElement.addEventListener('pointerdown',e=>{
 if(e.button!==0||D.open||scored&&busy)return;
 if(!busy)shoot(-1);
 let time=performance.now()/1000-start;
 if(time>=2.12)return;
 goalie=point(e.clientX,e.clientY);side=Math.sign(goalie.x-.1)||1;
 if(aim.hidden)commit=Math.max(.98,time);
 mark(aim,goalie);msg.textContent='DIVE SET · CLICK TO ADJUST';
});
practice.onclick=()=>shoot(-1);
function closePanel(){
 if(D.classList.contains('out'))return;
 D.classList.add('out');setTimeout(()=>{D.close();D.classList.remove('out')},matchMedia('(prefers-reduced-motion: reduce)').matches?0:270)
}
$('dialog button').onclick=closePanel;D.onclose=()=>select(0);D.oncancel=e=>{e.preventDefault();closePanel()};D.onclick=e=>{if(e.target===D)closePanel()};
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>clamp(v)**2*(3-2*clamp(v));
function frame(now){
if(!busy&&frame.last&&now-frame.last<70){requestAnimationFrame(frame);return}frame.last=now;let t=now*.001,u=busy?t-start:0,run=clamp(u/1.08),kick=u-1.08,fly=clamp(kick/1.04),dive=busy&&goalie?clamp((u-commit)/Math.max(.09,2.12-commit)):0,reach=smooth(dive),swing=Math.sin(run*4*Math.PI),jump=Math.sin(dive*Math.PI),step=Math.sin(run*5*Math.PI);
if(busy&&u>.78&&!scored){mark(target,shot);if(!goalie)msg.textContent='CLICK THE GREEN RING TO DIVE'}
let dx=(goalie?.x??.1)-.1,lean=Math.min(1,Math.abs(dx)/1.32),height=goalie?.y??1;
for(let [idx,q] of players.entries()){
let {p,arms,legs,torso,x,z,keeper,sh}=q,isA=q===A,sway=.012*Math.sin(t*3+idx),r=keeper?reach:0;
p.position.set(x+(keeper?(dx-side*.78*lean)*r:isA?.81*run:0),.926+sway+(keeper?-.075+.36*jump+(Math.max(.29,height-.96+.72*lean)-.851)*r:isA?.041*Math.abs(step):0),z+(isA?2.97*run+.31*smooth(kick/.5):0));
p.rotation.z=keeper?side*lean*(1.61-.23*height)*r:isA?-.19*Math.exp(-kick*kick*16):0;
torso.rotation.x=keeper?.23*(1-r):isA?.16*run:.04;
sh.position.set(p.position.x,.025,p.position.z);sh.material.opacity=1-.55*jump;
for(let j=0;j<2;j++){
let k=j*2-1,[a,e]=arms[j],[l,m]=legs[j];
a.rotation.z=k*(keeper?.68+1.82*r:isA?.28+run*.65:.25);a.rotation.x=keeper?-.45:isA?k*.6*swing:0;e.rotation.x=keeper?-.58+.5*r:-.45;
l.rotation.z=k*(keeper?.39-.24*r:.12);l.rotation.x=keeper?-.37*(1-r):0;m.rotation.x=keeper?.72*(1-r):.08;
if(isA){l.rotation.x=k*swing*.63;m.rotation.x=.12+.8*Math.max(0,k*swing);if(!j){l.rotation.x+=.55*smooth((kick+.32)/.15)-1.45*smooth((kick+.17)/.24)+.86*smooth((kick-.07)/.39);m.rotation.x+=.95*smooth((kick+.36)/.2)-.99*smooth((kick+.16)/.16)}}
}}
if(busy&&kick>=1.04&&!scored){
 scored=true;save=!!goalie&&goalie.distanceTo(shot)<.64;
 save?saves++:goals++;msg.textContent=save?'SAVED!':'GOAL!';
 target.hidden=aim.hidden=true;document.querySelectorAll('b').forEach((b,i)=>b.textContent=String(i?saves:goals).padStart(2,'0'))
}
let extra=Math.max(0,kick-1.04);
ball.position.set((shot?.x||0)*fly+(save?dir*extra*3:0),.12+((shot?.y||.12)-.12)*fly+.92*fly*(1-fly)+(save?extra*1.2:0)-extra*extra*3,-11+10.9*fly+(save?-6:2.6)*extra);
ball.position.y=Math.max(.12,ball.position.y);ball.rotation.x=fly*18;ball.rotation.y=fly*dir*8;bs.position.set(ball.position.x,.026,ball.position.z);
if(busy&&u>2.82){busy=false;practice.disabled=false;msg.textContent=idle;if(choice>0){$('main').replaceChildren($('template').content.children[choice-1].cloneNode(true));D.showModal();D.scrollTop=0}}
R.render(S,C);requestAnimationFrame(frame)}
requestAnimationFrame(frame)
function renderer(){
let canvas=document.createElement('canvas');
if(canvas.getContext('webgl2',{antialias:true})||canvas.getContext('webgl',{antialias:true}))return new T.WebGLRenderer({canvas,antialias:true});
let g=canvas.getContext('2d'),bg=document.createElement('canvas'),w,h,dirty=true;
function stadium(){
let b=bg.getContext('2d'),sky=b.createLinearGradient(0,0,0,h*.5);sky.addColorStop(0,'#050d23');sky.addColorStop(1,'#31508e');b.fillStyle=sky;b.fillRect(0,0,w,h);
let project=(x,y,z)=>{let v=new T.Vector3(x,y,z).project(C);return [(1+v.x)*w/2,(1-v.y)*h/2]};
let line=(a,d,c,l)=>{b.beginPath();b.moveTo(...project(...a));b.lineTo(...project(...d));b.strokeStyle=c;b.lineWidth=l;b.stroke()};
let Y=project(0,0,-53)[1],top=Y-h*.267;
for(let j=0;j<3;j++){let y=top+j*.08*h;for(let i=0;i<w;i+=h*.61)b.drawImage(crowd.image,i,y,h*.61,h*.08+1);b.fillStyle='#446da7';b.fillRect(0,y,w,2);b.fillStyle='#101e39';b.fillRect(0,y+2,w,5)}
for(let i=0;i<w;i+=h*.48)b.drawImage(ad.image,i,Y-h*.028,h*.48,h*.029);
b.fillStyle='#0b162e';b.fillRect(0,top-h*.04,w,h*.04);
for(let i=w*.62-h*2;i<w+h;i+=h*.8){for(let k=0;k<10;k++){let x=i+k*h*.015;b.drawImage(glow.image,x-h*.1,top-h*.12,h*.2,h*.2);b.fillStyle='white';b.fillRect(x,top-h*.035,h*.011,h*.022)}}
b.fillStyle=b.createPattern(grass.image,'repeat');b.fillRect(0,Y,w,h-Y);
for(let j=-1;j<5;j++){b.fillStyle='#001a2150';let y=project(0,0,-10*j-5)[1];b.fillRect(0,y,w,project(0,0,-10*j)[1]-y)}
let grad=b.createLinearGradient(0,Y,0,h);grad.addColorStop(0,'#4ead7340');grad.addColorStop(1,'#03141973');b.fillStyle=grad;b.fillRect(0,Y,w,h-Y);
line([-34,0,0],[34,0,0],'white',h*.023);for(let d of [5.5,16.5]){line([-d-3.66,0,-d],[d+3.66,0,-d],'#edf7ee',h*.035/d);for(let k of [-1,1])line([k*(d+3.66),0,-d],[k*(d+3.66),0,0],'white',3)}
for(let j=0;j<=14;j++){let z=j*.15;line([-3.66,2.48,z],[3.66,2.48,z],'#dae4fb88',1.5);for(let k of [-3.66,3.66])line([k,0,z],[k,2.48,z],'#dae4fb88',1.5)}
for(let x=-3.66;x<3.67;x+=.15)line([x,2.48,0],[x,2.48,2.15],'#dae4fb88',1.5);
for(let k of [-3.66,3.66]){for(let y=0;y<2.48;y+=.15)line([k,y,0],[k,y,2.15],'#dae4fb88',1.5);line([k,0,0],[k,2.5,0],'#eaf0ff',h*.031)}
line([-3.66,2.5,0],[3.66,2.5,0],'#f5faff',h*.032)
}
let vec=new T.Vector3(),matrix=new T.Matrix4(),vp=new T.Matrix4();
return {domElement:canvas,setPixelRatio(){},setSize(x,y){bg.width=canvas.width=w=x;bg.height=canvas.height=h=y;dirty=true},render(){
C.updateMatrixWorld();S.updateMatrixWorld();if(dirty){stadium();dirty=false}g.drawImage(bg,0,0);vp.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);
let objects=[];
for(let root of S.children.slice(staticCount))root.traverse(o=>{if(!o.geometry)return;vec.setFromMatrixPosition(o.matrixWorld).project(C);objects.push([o,vec.z])});
objects.sort((a,b)=>b[1]-a[1]);
for(let [o,z] of objects){
let geo=o.geometry,m=o.material;matrix.multiplyMatrices(vp,o.matrixWorld);
if(m.map){vec.set(0,0,0).applyMatrix4(matrix);let x=(1+vec.x)*w/2,y=(1-vec.y)*h/2;let width=Math.abs((vec.set(geo.parameters.width/2,0,0).applyMatrix4(matrix).x+1)*w-2*x),height=width*(m.map===shadowMap?.24:1);g.drawImage(m.map.image,x-width/2,y-height/2,width,height);continue}
let pos=geo.attributes.position,idx=geo.index.array,pts=[];
for(let i=0;i<pos.count;i++){vec.fromBufferAttribute(pos,i).applyMatrix4(matrix);pts.push([(vec.x+1)*w/2,(1-vec.y)*h/2,vec.z])}
let col=m.color.clone().convertLinearToSRGB();
for(let j=0;j<idx.length;j+=3){let a=pts[idx[j]],b=pts[idx[j+1]],c=pts[idx[j+2]],dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],area=dy*ex-dx*ey;if(area<=0)continue;
let light=.76+.25*Math.sin(Math.atan2((b[2]-a[2])*ex-(c[2]-a[2])*dx,area*.00004));
g.strokeStyle=g.fillStyle='rgb('+[col.r,col.g,col.b].map(v=>Math.round(v*light*285)).join(',')+')';g.lineWidth=.7;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.closePath();g.fill();g.stroke()
}
}
}}
}
