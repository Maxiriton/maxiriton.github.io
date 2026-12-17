// Configuration Eleventy du site.
// - Les pages sont dans src/ ; le site généré sort dans _site/ (c'est lui qui est publié).
// - Le français reste à la racine, l'anglais vit dans /en/ avec les mêmes noms de fichiers.
// - Images, vidéos, CSS et JS restent à la racine du dépôt et sont copiés tels quels.

const SITE_URL = "https://www.henri-hebeisen.com";

export default function (eleventyConfig) {
  // Fichiers copiés sans transformation
  for (const path of [
    "assets", "img", "videos",
    "favicon.ico", "favicon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
    "site.webmanifest", "robots.txt", "CNAME",
  ]) {
    eleventyConfig.addPassthroughCopy(path);
  }

  // Chaque page garde une adresse en .html : src/formation.njk -> /formation.html
  eleventyConfig.addGlobalData("permalink", "{{ page.filePathStem }}.html");
  // Date d'une page = date de son dernier commit (sert au <lastmod> du sitemap)
  eleventyConfig.addGlobalData("date", "git Last Modified");
  eleventyConfig.addGlobalData("site", { url: SITE_URL, cssVersion: "2026-12-17c" });

  // --- Langues -------------------------------------------------------------
  // Retire /en du début d'une adresse : on obtient l'adresse française.
  const toFrench = (url) => url.replace(/^\/en(\/|$)/, "/");

  // Adresse de la même page dans une langue donnée : "/formation.html" | locale("en") -> "/en/formation.html"
  eleventyConfig.addFilter("locale", (url, lang) => {
    const fr = toFrench(url);
    return lang === "en" ? "/en" + fr : fr;
  });

  // Adresse « propre » : /index.html et /en/index.html deviennent / et /en/
  eleventyConfig.addFilter("pretty", (url) => url.replace(/(^|\/)index\.html$/, "$1"));

  // Adresse absolue, pour canonical, hreflang, Open Graph et sitemap
  eleventyConfig.addFilter("absolute", (url) => (/^https?:/.test(url) ? url : SITE_URL + url));

  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
