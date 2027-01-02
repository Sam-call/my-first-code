function pattern(base, draw){
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0,0,256,256);
  draw(g);
  for(let i=0;i<2500;i++){
    g.fillStyle = Math.random()<0.5 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.07)';
    g.fillRect(Math.random()*256, Math.random()*256, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const floorT = pattern('#9a6b43', g=>{
  g.fillStyle = '#5c3d24';
  for(let i=0;i<4;i++){
    g.fillRect(i*64,0,3,256);
    g.fillRect(i*64,(i*97)%256,64,3);
  }
});
const wallT = pattern('#d8c7a6', g=>{
  g.fillStyle = '#b9a582';
  for(let r=0;r<8;r++){
    g.fillRect(0,r*32,256,2);
    for(let x=(r%2)*32;x<256;x+=64) g.fillRect(x,r*32,2,32);
  }
});
const ceilT = pattern('#e8e4da', g=>{
  g.fillStyle = '#c9c4b8';
  g.fillRect(0,0,256,4); g.fillRect(0,0,4,256);
});
const woodT = pattern('#ffffff', g=>{
  g.fillStyle = 'rgba(0,0,0,.18)';
  for(let y=0;y<256;y+=18) g.fillRect(0,y+Math.random()*6,256,3);
});

function skin(m, tex, rx, ry){
  const t = tex.clone();
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  m.material.map = t;
}
const wood = [0x4a2c17,0x6b4423,0x4d321b,0x3b2a1a,0x3d2413,0x5c3a21,0x8a6a3a,0x77592f];

scene.children.forEach(m=>{
  if(!m.isMesh) return;
  const p = m.geometry.parameters;
  const c = m.material.color.getHex();
  const len = Math.max(p.width, p.depth);
  if(c === 0x5a4332){ skin(m, floorT, 15, 10); m.material.color.set(0xffffff); }
  else if(c === 0x3b3832){ skin(m, ceilT, 20, 14); m.material.color.set(0xffffff); }
  else if(c === 0x8a8577){ skin(m, wallT, len/3, p.height/3); m.material.color.set(0xffffff); }
  else if(wood.includes(c)) skin(m, woodT, 1, 1);
});

// तेज़ रोशनी
[-20,0,20].forEach(x=>[0,-20].forEach(z=>{
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(1.5,0.1,1.5),
    new THREE.MeshBasicMaterial({color:0xfff6d5}));
  bulb.position.set(x,4.95,z);
  scene.add(bulb);
  const l = new THREE.PointLight(0xffe2b0, 40, 20);
  l.position.set(x,4,z);
  scene.add(l);
}));
scene.fog = new THREE.Fog(0x050508, 20, 60);
