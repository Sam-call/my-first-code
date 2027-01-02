const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050508);
scene.fog = new THREE.Fog(0x050508, 5, 22);

const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 8);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

function box(w,h,d,color,x,y,z){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),
    new THREE.MeshStandardMaterial({color:color}));
  m.position.set(x,y,z);
  scene.add(m);
  return m;
}

box(20,0.2,20, 0x4a3a2c, 0,-0.1,0);    // फ़र्श
box(20,5,0.3, 0x6b7068, 0,2.5,-10);    // दीवारें
box(20,5,0.3, 0x6b7068, 0,2.5,10);
box(0.3,5,20, 0x5c615a, -10,2.5,0);
box(0.3,5,20, 0x5c615a, 10,2.5,0);
box(7,2,0.1, 0x123322, 0,2.2,-9.8);    // ब्लैकबोर्ड

for(let x=-5; x<=5; x+=5)
  for(let z=-5; z<=3; z+=4){
    box(1.8,0.1,1, 0x7a4f2a, x,0.9,z); // डेस्क
    box(1.6,0.9,0.1, 0x4d321b, x,0.45,z);
  }

scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const lamp = new THREE.PointLight(0xffaa66, 60, 30);
lamp.position.set(0,4,0);
scene.add(lamp);

renderer.setAnimationLoop(()=>{
  if(window.movePlayer) movePlayer();
  renderer.render(scene, camera);
});

onresize = ()=>{
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
};
