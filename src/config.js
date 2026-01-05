export const CONFIG = {
  // IMPORTANT: mets ton fichier généré ici
  imageTargetSrc: "./assets/targets/card.mind",

  // Optionnel (si tu veux afficher une image "profil" au-dessus)
  assets: {
    profile: "./assets/profile.png",
  },

  contact: {
    name: "CÉLIA SCAMPINI",
    title: "Étudiante en BUT MMI & Licence Info-Com",
    phone: "06 18 33 41 27",
    email: "20230045@webmail.universita.corsica",
    linkedinLabel: "LinkedIn",
    atelierLabel: "Mon Atelier",
  },

  overlays: {
    // Boxicons via SVG CDN (unpkg)
    icons: [
      { key: "phone", label: "Téléphone", pack: "regular", name: "bx-phone" },
      { key: "mail", label: "Mail", pack: "regular", name: "bx-envelope" },
      { key: "linkedin", label: "LinkedIn", pack: "logos", name: "bxl-linkedin-square" },
      { key: "atelier", label: "Atelier", pack: "regular", name: "bx-briefcase" },
    ],

    // réglages overlay
    baseScale: 1.0,
    iconSize: 0.18,
  },
};
