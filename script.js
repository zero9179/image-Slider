const imageData = [
  "./images/download (1).jpg",
  "./images/download (2).jpg",
  "./images/download (3).jpg",
  "./images/download.jpg"
];

const imgContainer = document.getElementById("main-image");
const indicators = document.querySelectorAll("span");

// Initialize
let currentIndex = 0;
imgContainer.src = imageData[currentIndex];
updateIndicators();

let interval = setInterval(nextSlide, 3000);

// Slide functions
function prevSlide() {
  currentIndex = (currentIndex - 1 + imageData.length) % imageData.length;
  updateSlide();
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % imageData.length;
  updateSlide();
}

function goToSlide(index) {
  currentIndex = index;
  updateSlide();
}

// Update image and indicators
function updateSlide() {
  imgContainer.src = imageData[currentIndex];
  updateIndicators();
}

function updateIndicators() {
  indicators.forEach((ind, idx) => {
    ind.classList.toggle("bg-white", idx === currentIndex);
    ind.classList.toggle("bg-white/50", idx !== currentIndex);
  });
}

// Interval control
function stopInterval() {
  clearInterval(interval);
  interval = null;
}

function resumeInterval() {
  if (!interval) {
    interval = setInterval(nextSlide, 3000);
  }
}
