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
