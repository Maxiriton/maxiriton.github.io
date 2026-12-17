// Textes communs à toutes les pages (menu, pied de page, sélecteur de langue).
// Les adresses du menu sont les adresses françaises : le filtre `locale` ajoute /en si besoin.
export default {
  fr: {
    other: "en",
    switchLabel: "EN",
    switchTitle: "English version",
    ogLocale: "fr_FR",
    nav: [
      { url: "/projets.html", label: "Projets" },
      { url: "/formation.html", label: "Formation" },
      { url: "/prestations.html", label: "Prestations" },
      { url: "/contact.html", label: "Contact" },
    ],
    siret: "SIRET : 80128450600020",
  },
  en: {
    other: "fr",
    switchLabel: "FR",
    switchTitle: "Version française",
    ogLocale: "en_GB",
    nav: [
      { url: "/projets.html", label: "Projects" },
      { url: "/formation.html", label: "Training" },
      { url: "/prestations.html", label: "Services" },
      { url: "/contact.html", label: "Contact" },
    ],
    siret: "SIRET: 80128450600020",
  },
};
