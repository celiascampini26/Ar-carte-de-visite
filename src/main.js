import { startAR } from "./ar/startAR.js";

const loadingEl = document.getElementById("loading");

(async () => {
  try {
    await startAR({
      onReady: () => {
        loadingEl?.remove();
      },
      onError: (err) => {
        console.error(err);
        if (loadingEl) {
          loadingEl.innerHTML =
            "<p>Erreur AR. Vérifie l’accès caméra + assets/targets/card.mind</p>";
        }
      },
    });
  } catch (e) {
    console.error(e);
    if (loadingEl) loadingEl.innerHTML = "<p>Erreur AR au démarrage.</p>";
  }
})();
