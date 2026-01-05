import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { MindARThree } from "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-three.prod.js";

import { CONFIG } from "../config.js";
import { buildScene } from "./buildScene.js";
import { buildOverlays } from "./buildOverlays.js";

export async function startAR({ onReady, onError } = {}) {
  try {
    const mindarThree = new MindARThree({
      container: document.querySelector("#app"),
      imageTargetSrc: CONFIG.imageTargetSrc,
      uiLoading: false,
      uiScanning: true,
      uiError: true,
    });

    const { renderer, scene, camera } = mindarThree;

    // Scene lights etc.
    buildScene({ THREE, scene });

    // Target index 0 = ta carte
    const anchor = mindarThree.addAnchor(0);

    // Build overlays attachés au anchor
    const overlayRoot = await buildOverlays({ THREE, anchor });

    // Start AR
    await mindarThree.start();
    onReady?.();

    // Render loop
    renderer.setAnimationLoop(() => {
      // rotation micro pour donner vie (facultatif)
      overlayRoot.rotation.z += 0.0015;

      renderer.render(scene, camera);
    });

    window.addEventListener("resize", () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  } catch (err) {
    onError?.(err);
    throw err;
  }
}
