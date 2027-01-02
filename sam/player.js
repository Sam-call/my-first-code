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
  } else {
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
  const a = camera.rotation.y, speed = 0.1, p = camera.position;
  const nx = p.x + (Math.sin(a)*my + Math.cos(a)*mx) * speed;
  const nz = p.z + (Math.cos(a)*my - Math.sin(a)*mx) * speed;
  if(!blocked(nx, p.z)) p.x = nx;
  if(!blocked(p.x, nz)) p.z = nz;
}
