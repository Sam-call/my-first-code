const keys = {};
document.querySelectorAll('button[data-k]').forEach(b=>{
  b.onpointerdown = ()=> keys[b.dataset.k] = true;
  b.onpointerup = b.onpointerleave = b.onpointercancel =
    ()=> keys[b.dataset.k] = false;
});

function movePlayer(){
  if(keys.left) camera.rotation.y += 0.03;
  if(keys.right) camera.rotation.y -= 0.03;
  let s = 0;
  if(keys.up) s = 0.08;
  if(keys.down) s = -0.08;
  const p = camera.position;
  p.x -= Math.sin(camera.rotation.y) * s;
  p.z -= Math.cos(camera.rotation.y) * s;
  p.x = Math.max(-9, Math.min(9, p.x));
  p.z = Math.max(-9, Math.min(9, p.z));
}
const joy = document.getElementById('joy');
const stick = document.getElementById('stick');
const full = document.getElementById('full');
camera.rotation.order = 'YXZ';

let joyId = null, lookId = null, mx = 0, my = 0, lx = 0, ly = 0;

function moveStick(e){
  const r = joy.getBoundingClientRect();
  let x = e.clientX - (r.left + r.width/2);
  let y = e.clientY - (r.top + r.height/2);
  const d = Math.hypot(x,y), max = 45;
  if(d > max){ x = x/d*max; y = y/d*max; }
  stick.style.transform = 'translate('+x+'px,'+y+'px)';
  mx = x/max; my = y/max;
}

addEventListener('pointerdown', e=>{
  if(e.target === full) return;
  if(joy.contains(e.target)){
    joyId = e.pointerId;
    moveStick(e);
  } else if(lookId === null){
    lookId = e.pointerId;
    lx = e.clientX; ly = e.clientY;
  }
});

addEventListener('pointermove', e=>{
  if(e.pointerId === joyId) moveStick(e);
  if(e.pointerId === lookId){
    camera.rotation.y -= (e.clientX - lx) * 0.006;
    camera.rotation.x -= (e.clientY - ly) * 0.006;
    camera.rotation.x = Math.max(-1.2, Math.min(1.2, camera.rotation.x));
    lx = e.clientX; ly = e.clientY;
  }
});

function release(e){
  if(e.pointerId === joyId){
    joyId = null; mx = 0; my = 0;
    stick.style.transform = '';
  }
  if(e.pointerId === lookId) lookId = null;
}
addEventListener('pointerup', release);
addEventListener('pointercancel', release);

full.onclick = async ()=>{
  try{
    await document.documentElement.requestFullscreen();
    await screen.orientation.lock('landscape');
  }catch(e){}
};

function movePlayer(){
  const a = camera.rotation.y, speed = 0.08, p = camera.position;
  p.x += (Math.sin(a)*my + Math.cos(a)*mx) * speed;
  p.z += (Math.cos(a)*my - Math.sin(a)*mx) * speed;
  p.x = Math.max(-9, Math.min(9, p.x));
  p.z = Math.max(-9, Math.min(9, p.z));
}
function movePlayer(){
  const a = camera.rotation.y, speed = 0.1, p = camera.position;
  const nx = p.x + (Math.sin(a)*my + Math.cos(a)*mx) * speed;
  const nz = p.z + (Math.cos(a)*my - Math.sin(a)*mx) * speed;
  if(!blocked(nx, p.z)) p.x = nx;
  if(!blocked(p.x, nz)) p.z = nz;
}
