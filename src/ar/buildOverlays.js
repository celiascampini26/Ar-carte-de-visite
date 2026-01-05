import { CONFIG } from "../config.js";
import { loadBoxiconTexture } from "../services/boxiconsService.js";
import { loadTexture } from "../utils/loaders.js";
import { makeTextSprite } from "../utils/textSprite.js";

export async function buildOverlays({ THREE, anchor }) {
  const root = new THREE.Group();
  root.scale.setScalar(CONFIG.overlays.baseScale);

  // Bandeau titre
  const title = makeTextSprite(THREE, "AirCard — Contact enrichi", { fontSize: 46 });
  title.position.set(0, 0.55, 0);
  root.add(title);

  // (Optionnel) Image profil
  if (CONFIG.assets?.profile) {
    try {
      const profileTex = await loadTexture(THREE, CONFIG.assets.profile);
      const profileMat = new THREE.MeshBasicMaterial({ map: profileTex, transparent: true });
      const profileGeo = new THREE.PlaneGeometry(0.55, 0.55);
      const profile = new THREE.Mesh(profileGeo, profileMat);
      profile.position.set(-0.6, 0.05, 0);
      root.add(profile);
    } catch (e) {
      // pas bloquant si image absente
      console.warn("profile.png introuvable, skip.");
    }
  }

  // Nom + titre
  const header = makeTextSprite(
    THREE,
    `${CONFIG.contact.name}\n${CONFIG.contact.title}`,
    { fontSize: 36, maxWidth: 780 }
  );
  header.position.set(0.15, 0.18, 0);
  root.add(header);

  // Icônes Boxicons
  const iconTextures = await Promise.all(
    CONFIG.overlays.icons.map((i) => loadBoxiconTexture(THREE, i).catch(() => null))
  );

  const iconMeshes = iconTextures.map((tex) => {
    if (!tex) return null;

    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    const geo = new THREE.PlaneGeometry(CONFIG.overlays.iconSize, CONFIG.overlays.iconSize);
    return new THREE.Mesh(geo, mat);
  }).filter(Boolean);

  // Placement icônes
  const startX = -0.25;
  const gap = 0.28;
  iconMeshes.forEach((m, i) => {
    m.position.set(startX + i * gap, -0.35, 0);
    root.add(m);
  });

  // Détails
  const details = makeTextSprite(
    THREE,
    `${CONFIG.contact.phone}  •  ${CONFIG.contact.email}\n${CONFIG.contact.linkedinLabel}  •  ${CONFIG.contact.atelierLabel}`,
    { fontSize: 30, maxWidth: 900 }
  );
  details.position.set(0.12, -0.58, 0);
  root.add(details);

  // Halo léger
  const ringGeo = new THREE.RingGeometry(0.35, 0.42, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(0.75, 0.1, 0);
  root.add(ring);

  // Animation douce
  let t = 0;
  root.onBeforeRender = () => {
    t += 0.02;
    ring.rotation.z += 0.02;
    iconMeshes.forEach((m, i) => {
      m.position.y = -0.35 + Math.sin(t + i) * 0.03;
    });
  };

  // Attach
  anchor.group.add(root);
  return root;
}
