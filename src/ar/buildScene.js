export function buildScene({ THREE, scene }) {
  const ambient = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambient);

  const dir = new THREE.DirectionalLight(0xffffff, 0.65);
  dir.position.set(1, 2, 1);
  scene.add(dir);
}
