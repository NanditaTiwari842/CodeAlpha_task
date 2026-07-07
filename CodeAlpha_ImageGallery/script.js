// Get all images and buttons
const images = document.querySelectorAll(".gallery img");
const buttons = document.querySelectorAll(".filter-btn");

let currentIndex = 0;

// Filter images by category
function filterImages(category) {

  // Show/hide images based on category
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.classList.remove("hide");
    } else {
      img.classList.add("hide");
    }
  });

  // Highlight the active button
  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}

// Open lightbox when an image is clicked
function openLightbox(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  // Find the index of the clicked image among visible images
  const visibleImages = Array.from(images).filter(i => !i.classList.contains("hide"));
  currentIndex = visibleImages.indexOf(img);

  lightboxImg.src = img.src;
  lightbox.style.display = "flex";
}

// Close the lightbox
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Go to next/previous image
function changeImage(direction) {
  const visibleImages = Array.from(images).filter(i => !i.classList.contains("hide"));

  currentIndex = currentIndex + direction;

  if (currentIndex >= visibleImages.length) {
    currentIndex = 0;
  }
  if (currentIndex < 0) {
    currentIndex = visibleImages.length - 1;
  }

  document.getElementById("lightbox-img").src = visibleImages[currentIndex].src;
}