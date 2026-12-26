import * as THREE from "three";
export function buildWorld(scene){const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const box=(w,h,d,m,x,y,z)=>{let o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o};
scene.background=new THREE.Color(0x9bc5d2);scene.fog=new THREE.Fog(0x9bc5d2,100,330);
let ground=new THREE.Mesh(new THREE.PlaneGeometry(500,500),mat(0x66834a));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
let road=box(14,.12,360,mat(0x70543a),65,.04,0);road.rotation.y=.12;
let track=box(8,.10,150,mat(0x806044),-42,.05,-5);track.rotation.y=-.25;
let river=new THREE.Mesh(new THREE.PlaneGeometry(28,420),new THREE.MeshStandardMaterial({color:0x367f9c,roughness:.22,metalness:.1}));river.rotation.x=-Math.PI/2;river.position.set(115,.12,0);scene.add(river);
for(let i=0;i<50;i++){let x=-180+Math.random()*360,z=-180+Math.random()*360;if(Math.abs(x)<36&&z<-30&&z>-100)continue;let trunk= new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,3,7),mat(0x5c4028));trunk.position.set(x,1.5,z);scene.add(trunk);let crown=new THREE.Mesh(new THREE.SphereGeometry(2.4,8,7),mat(i%3?0x315f35:0x527d3e));crown.position.set(x,4,z);crown.castShadow=true;scene.add(crown)}
// village houses
for(let i=0;i<8;i++){let x=90+(i%4)*13,z=-55+Math.floor(i/4)*22;box(9,5,8,mat(0xd2b98a),x,2.5,z);let roof=new THREE.Mesh(new THREE.ConeGeometry(7,3,4),mat(0x824a35));roof.position.set(x,6.5,z);roof.rotation.y=Math.PI/4;scene.add(roof)}
// fields and crop beds
const rows=[];for(let i=0;i<4;i++){let z=-55+i*7;box(56,.08,5.5,mat(0x65442f),0,.06,z);rows.push({z,mesh:null})}
return {rows,box,mat};}
