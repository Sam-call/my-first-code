const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050508);
scene.fog = new THREE.Fog(0x050508, 8, 35);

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

const walls = [];
function blocked(x,z){
  return walls.some(k=>
    Math.abs(x-k.x) < k.w/2+0.4 && Math.abs(z-k.z) < k.d/2+0.4);
}
function wall(x1,x2,z1,z2){
  const w = x2-x1 || 0.3, d = z2-z1 || 0.3;
  const x = (x1+x2)/2, z = (z1+z2)/2;
  box(w,5,d, 0x8a8577, x,2.5,z);
  walls.push({x,z,w,d});
}
// सामान: चौड़ाई, ऊँचाई, गहराई, रंग, x, z, ज़मीन से ऊँचाई
function item(w,h,d,color,x,z,y=0){
  box(w,h,d,color, x,y+h/2,z);
  if(y < 1.5) walls.push({x,z,w,d});
}

box(60,0.2,40, 0x5a4332, 0,-0.1,-10);  // फ़र्श
box(60,0.2,40, 0x2b2925, 0,5.1,-10);   // छत

// बाहर की दीवारें
wall(-30,30,10,10);
wall(-30,30,-30,-30);
wall(-30,-30,-30,10);
wall(30,30,-30,10);

// अंदर की दीवारें और दरवाज़े
[[-30,-22],[-18,-2],[2,18],[22,30]].forEach(s=>wall(s[0],s[1],-10,-10));
[[-30,-22],[-18,-2],[2,10]].forEach(s=>{
  wall(-10,-10,s[0],s[1]);
  wall(10,10,s[0],s[1]);
});
// दरवाज़ों के ऊपर का हिस्सा
[-20,0,20].forEach(x=>box(4,1.5,0.3, 0x5c3a21, x,4.25,-10));
[-10,10].forEach(x=>[0,-20].forEach(z=>box(0.3,1.5,4, 0x5c3a21, x,4.25,z)));

// हॉल: सोफ़ा, मेज़, टीवी, अलमारी
item(4,0.8,1.5, 0x7a1f1f, -6,-7);
item(4,1,0.4, 0x5e1717, -6,-8, 0.8);
item(2,0.6,1.2, 0x6b4423, -6,-4.5);
item(4,1,1, 0x3b2a1a, 6,-9);
item(3,1.7,0.2, 0x050505, 6,-9.5, 1.3);
item(1.5,3.5,2.5, 0x4a2c17, 9,6);

// बेडरूम: पलंग, तकिया, अलमारी
item(4,0.8,6, 0x2f4a6b, -26,-6);
item(3,0.3,1.2, 0xdddddd, -26,-8, 0.8);
item(1.5,1,1.5, 0x6b4423, -23,-8.5);
item(1.5,3.5,4, 0x4a2c17, -29,6);

// रसोई: प्लेटफ़ॉर्म, फ़्रिज, खाने की मेज़
item(1.5,1.2,12, 0x777777, 29,0);
item(2,3.2,1.5, 0xdfe6e8, 27,-8.8);
item(3,1.1,2, 0x6b4423, 16,5);
[14,18].forEach(x=>item(0.9,0.7,0.9, 0x4d321b, x,5));

// पढ़ाई का कमरा: किताबों की रैक, मेज़, कुर्सी
[-6,6].forEach(x=>{
  item(4,3.5,1, 0x4d321b, x,-29);
  [0.8,1.8,2.8].forEach(y=>item(3.6,0.5,0.2, 0x8c3b2b, x,-28.4, y));
});
item(3,1.1,1.5, 0x6b4423, 0,-24);
item(1,0.7,1, 0x333333, 0,-22);

// स्टोर: पेटियाँ और बड़ी अलमारी
[[-28,-28],[-26,-28],[-28,-26],[-14,-27],[-13,-15]].forEach(p=>
  item(1.8,1.8,1.8, 0x8a6a3a, p[0],p[1]));
item(1.8,1.8,1.8, 0x77592f, -28,-28, 1.8);
item(4,3.5,1.5, 0x3d2413, -20,-29);

// बाथरूम: टब, बेसिन, टॉयलेट
item(5,1,2.5, 0xe8e8e8, 26,-27.5);
item(1,1.2,2, 0xffffff, 29.2,-15);
item(1.2,0.9,1.5, 0xffffff, 14,-28.8);

// रोशनी
[-20,0,20].forEach(x=>[0,-20].forEach(z=>{
  box(1,0.1,1, 0xfff2cc, x,4.95,z);
  const lamp = new THREE.PointLight(0xffd9a0, 50, 22);
  lamp.position.set(x,4,z);
  scene.add(lamp);
}));
scene.add(new THREE.AmbientLight(0xffffff, 0.7));

renderer.setAnimationLoop(()=>{
  if(window.movePlayer) movePlayer();
  renderer.render(scene, camera);
});

const cv = renderer.domElement;
cv.style.position = 'fixed';
cv.style.left = '0';
cv.style.top = '0';

function fit(){
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
function refit(){ fit(); setTimeout(fit,300); setTimeout(fit,1000); }

addEventListener('resize', refit);
addEventListener('orientationchange', refit);
document.addEventListener('fullscreenchange', refit);
cv.addEventListener('webglcontextlost', ()=>setTimeout(()=>location.reload(),500));
