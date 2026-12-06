document.getElementById("year").textContent = new Date().getFullYear();

// Keep bookmarks to sections of the former one-page site working.
if (document.getElementById("inicio")) {
  const pages = new Map([
    ["#gallery", "galeria.html"],
    ["#services", "servicios.html"],
    ["#booking", "contacto.html"],
    ["#contact", "contacto.html"],
  ]);
  const page = pages.get(window.location.hash);
  if (page) window.location.replace(page);
}
