const lightbox = document.querySelector(".lightbox");
const enlargedPhoto = lightbox.querySelector("img");

document.querySelectorAll(".gallery-item").forEach(button => {
  button.addEventListener("click", () => {
    const photo = button.querySelector("img");
    enlargedPhoto.src = photo.src;
    enlargedPhoto.alt = photo.alt;
    lightbox.showModal();
  });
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
