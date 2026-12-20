// Shared by the homepage and the privacy policy. The inline script in each page's <head>
// defines themeKey, preference and applyPalette.
const toggle = document.getElementById("theme");
const dialog = document.querySelector("dialog");
const large = document.getElementById("large");
// The viewer steps through the feature screenshots of the language being shown.
const gallery = Array.from(document.querySelectorAll('.gallery .shot[lang="' + document.documentElement.lang + '"]'));
let active = 0;

function displayScreen(index) {
  active = (index + gallery.length) % gallery.length;
  const link = gallery[active];
  large.src = link.href;
  large.alt = link.querySelector("img").alt;
  document.getElementById("image-title").textContent = active + 1 + " / " + gallery.length;
}

if (dialog && dialog.showModal) {
  document.querySelectorAll(".shot").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      displayScreen(Math.max(gallery.findIndex((item) => item.href === link.href), 0));
      dialog.showModal();
    });
  });
  document.getElementById("previous").addEventListener("click", () => displayScreen(active - 1));
  document.getElementById("next").addEventListener("click", () => displayScreen(active + 1));
  document.getElementById("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") displayScreen(active - 1);
    if (event.key === "ArrowRight") displayScreen(active + 1);
  });
}

function updateTheme() {
  const dark = applyPalette();
  toggle.setAttribute("aria-pressed", String(dark));
  const icon = "assets/wayledger" + (dark ? "-dark" : "") + ".webp";
  for (const node of document.querySelectorAll('.brand img, link[rel="icon"]')) {
    const attribute = node.tagName === "LINK" ? "href" : "src";
    node.setAttribute(attribute, node.getAttribute(attribute).replace(/assets\/wayledger(-dark)?\.webp/, icon));
  }
}

updateTheme();
toggle.hidden = false;
toggle.addEventListener("click", () => {
  preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  updateTheme();
  try {
    localStorage.setItem(themeKey, preference);
  } catch {
    // Browsers that block storage still switch for this visit.
  }
});
systemTheme.addEventListener("change", updateTheme);
