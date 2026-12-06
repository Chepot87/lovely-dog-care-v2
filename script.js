const lightbox = document.querySelector(".lightbox");
const enlargedPhoto = lightbox.querySelector("img");

document.querySelectorAll('.gallery-entry[data-photo-status="ready"]').forEach(entry => {
  const button = document.importNode(entry.querySelector("template").content.firstElementChild, true);
  const photo = button.querySelector("img");
  photo.decode().then(() => {
    entry.querySelector(".pending-photo").replaceWith(button);
  }).catch(() => {
    // Keep the placeholder if the original is missing or unreadable.
  });
});

document.querySelector(".gallery-grid").addEventListener("click", event => {
  const button = event.target.closest(".gallery-item");
  if (!button) return;

  const photo = button.querySelector("img");
  enlargedPhoto.src = photo.src;
  enlargedPhoto.alt = photo.alt;
  lightbox.showModal();
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll(".reveal").forEach(section => {
    section.classList.add("reveal-pending");
    observer.observe(section);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
