const galleryLinks = [...document.querySelectorAll(".gallery__item")];
const lightbox = document.querySelector("#lightbox");
const image = lightbox.querySelector("img");
const count = lightbox.querySelector(".lightbox__count");
let activeImage = 0;

function showImage(index) {
  activeImage = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[activeImage];
  image.src = link.href;
  image.alt = link.querySelector("img").alt;
  count.textContent = `${activeImage + 1} / ${galleryLinks.length}`;
}

if (typeof lightbox.showModal === "function") {
  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showImage(index);
      lightbox.showModal();
    });
  });
  lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox__previous").addEventListener("click", () => showImage(activeImage - 1));
  lightbox.querySelector(".lightbox__next").addEventListener("click", () => showImage(activeImage + 1));
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
    if (event.key === "ArrowRight") showImage(activeImage + 1);
  });
}

const mobileNav = document.querySelector(".mobile-nav");
mobileNav.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !mobileNav.open) return;
  mobileNav.open = false;
  mobileNav.querySelector("summary").focus();
});