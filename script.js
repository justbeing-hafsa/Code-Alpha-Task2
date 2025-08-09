const images = [
  "images/img1.webp",
  "images/img2.jpg",
  "images/img3.webp",
  "images/img4.jpg"
];

let currentIndex = 0;

function showImage(index) {
  const imgElement = document.getElementById("slider-image");
  imgElement.src = images[index];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}
window.onload = function () {
  showImage(currentIndex);
};