/* Main 3D procédurale (poignet, paume, 4 doigts à 3 phalanges, pouce),
   utilisée par le modèle de démonstration du projet « Main, étude ». */
import { THREE } from './three-load.js';
export function buildHand(opts={}){
  const skin=new THREE.MeshPhysicalMaterial({color:opts.skin||0xC98A6C,roughness:.55,clearcoat:.08,clearcoatRoughness:.7,envMapIntensity:.45});
  const nailMat=new THREE.MeshPhysicalMaterial({color:0xD9A095,roughness:.35,clearcoat:.4,envMapIntensity:.5});
  const tipMat=new THREE.MeshStandardMaterial({color:0xC96A5E,roughness:.6});
  const root=new THREE.Group();
  const add=(parent,geo,mat,pos,scale,rot)=>{const m=new THREE.Mesh(geo,mat);if(pos)m.position.set(...pos);if(scale)m.scale.set(...scale);if(rot)m.rotation.set(...rot);m.castShadow=true;parent.add(m);return m};
  const sph=new THREE.SphereGeometry(1,48,32);

  // Avant-bras + poignet
  const fl=opts.forearm||3;
  add(root,new THREE.CylinderGeometry(.36,.3,fl,40,1,!opts.forearm),skin,[0,.4+fl/2,0],[1,1,.7]);
  add(root,sph,skin,[0,.42,0],[.34,.3,.215]);
  // Paume (dos visible côté +z)
  // Paume : super-ellipsoïde (boîte très arrondie d'un seul tenant), plus large aux jointures
  const pg=new THREE.SphereGeometry(1,72,48), pp=pg.attributes.position;
  const sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
  for(let i=0;i<pp.count;i++){
    const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);
    const Y=sp(y,.55)*.53, taper=1+.1*(-Y/.53);
    pp.setXYZ(i,sp(x,.55)*.43*taper,Y,sp(z,.85)*.16*(1-.25*Math.max(0,-Y/.53)*0));
  }
  pg.computeVertexNormals();
  add(root,pg,skin,[0,-.04,0]);
  add(root,sph,skin,[.33,.05,-.06],[.2,.32,.15]); // éminence du pouce

  const fingers={};
  const spec=[
    {n:'index', x:.29, y:-.5, len:[.44,.27,.21], r:.108,  splay:.07},
    {n:'middle',x:.095,y:-.54,len:[.48,.3,.22],  r:.112,splay:.01},
    {n:'ring',  x:-.11,y:-.52,len:[.45,.28,.21], r:.105,splay:-.05},
    {n:'pinky', x:-.3, y:-.45,len:[.34,.21,.18], r:.09,splay:-.13}
  ];
  spec.forEach(s=>{
    const base=new THREE.Group(); base.position.set(s.x,s.y,0); base.rotation.z=s.splay; root.add(base);
    add(base,sph,skin,[0,0,.01],[s.r*1.25,s.r*1.1,s.r*1.15]); // articulation
    let parent=base, r=s.r; const joints=[];
    s.len.forEach((L,i)=>{
      const j=new THREE.Group(); parent.add(j); joints.push(j);
      add(j,new THREE.CapsuleGeometry(r,L,8,20),skin,[0,-L/2,0],[1,1,.9]);
      if(i===2){
        add(j,sph,nailMat,[0,-L*.62,r*.72],[r*.72,L*.42,r*.22]);
        add(j,sph,tipMat,[0,-L-r*.55,-r*.1],[r*.7,r*.38,r*.7]);
      }
      const nj=new THREE.Group(); nj.position.y=-L; j.add(nj); parent=nj; r*=.92;
    });
    fingers[s.n]=joints;
  });

  // Pouce
  const tb=new THREE.Group(); tb.position.set(.4,-.12,-.05); root.add(tb);
  const thumb=[]; let par=tb, tr=.12;
  [.34,.28,.22].forEach((L,i)=>{
    const j=new THREE.Group(); par.add(j); thumb.push(j);
    add(j,new THREE.CapsuleGeometry(tr,L,8,20),skin,[0,-L/2,0],[1,1,.9]);
    if(i===2) add(j,sph,nailMat,[0,-L*.6,tr*.74],[tr*.7,L*.4,tr*.22]);
    const nj=new THREE.Group(); nj.position.y=-L; j.add(nj); par=nj; tr*=.9;
  });
  fingers.thumb=thumb; fingers.thumbBase=tb;

  // Point lumineux au bout de l'index
  const tip=new THREE.Object3D(); fingers.index[2].children.find(c=>c.isGroup&&!c.isMesh).add(tip); tip.position.y=-.12;
  root.userData={fingers,tip};
  return root;
}

const lerp=(a,b,t)=>a+(b-a)*t;
/* t=0 : main détendue qui « tombe » ; t=1 : index pointé vers le bas */
export function poseHand(hand,t){
  const F=hand.userData.fingers;
  const relaxed=[.28,.32,.22], fist=[1.5,1.7,1.15];
  F.index.forEach((j,i)=>j.rotation.x=lerp(relaxed[i],[.04,.05,.03][i],t));
  ['middle','ring','pinky'].forEach((n,k)=>F[n].forEach((j,i)=>j.rotation.x=lerp(relaxed[i]+k*.04,fist[i]+k*.05,t)));
  F.thumbBase.rotation.set(lerp(.15,.9,t),lerp(-.3,-1.35,t),lerp(.55,-.4,t));
  F.thumb.forEach((j,i)=>j.rotation.x=lerp([.1,.2,.15][i],[.35,.5,.45][i],t));
}
