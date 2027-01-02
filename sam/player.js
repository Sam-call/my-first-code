function movePlayer(){
  const a = camera.rotation.y, speed = 0.1, p = camera.position;
  const nx = p.x + (Math.sin(a)*my + Math.cos(a)*mx) * speed;
  const nz = p.z + (Math.cos(a)*my - Math.sin(a)*mx) * speed;
  if(!blocked(nx, p.z)) p.x = nx;
  if(!blocked(p.x, nz)) p.z = nz;
}
