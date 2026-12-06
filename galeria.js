const grid = document.querySelector(".gallery-grid");
const lightbox = document.querySelector(".lightbox");
const enlargedPhoto = lightbox.querySelector(".lightbox-photo");
const caption = lightbox.querySelector(".lightbox-caption");
const position = lightbox.querySelector(".lightbox-position");
let currentButton;

grid.querySelectorAll('.gallery-entry[data-photo-status="ready"]').forEach(entry => {
  const button = document.importNode(entry.querySelector("template").content.firstElementChild, true);
  button.querySelector("img").decode().then(() => {
    entry.querySelector(".pending-photo").replaceWith(button);
  }).catch(() => {
    // Keep the placeholder if the original is missing or unreadable.
  });
});

function showPhoto(button, offset = 0) {
  // Only rendered buttons are navigable. Pending originals live in inert templates.
  const photos = Array.from(grid.querySelectorAll("button.gallery-item"));
  const index = (photos.indexOf(button) + offset + photos.length) % photos.length;
  currentButton = photos[index];
  const photo = currentButton.querySelector("img");
  enlargedPhoto.src = photo.currentSrc || photo.src;
  enlargedPhoto.alt = photo.alt;
  caption.textContent = currentButton.closest("figure")?.querySelector("figcaption")?.textContent || "";
  caption.hidden = !caption.textContent;
  position.textContent = `Foto ${index + 1} de ${photos.length}`;
}

grid.addEventListener("click", event => {
  const button = event.target.closest(".gallery-item");
  if (button) {
    showPhoto(button);
    lightbox.showModal();
  }
});

lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(currentButton, -1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(currentButton, 1));
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(currentButton, event.key === "ArrowLeft" ? -1 : 1);
  }
});
