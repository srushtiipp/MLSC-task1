// ======== THEME TOGGLE ========
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  if (currentTheme === "dark") {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

// ======== SLIDER ========
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const slidesContainer = document.querySelector(".slides");
const totalSlides = slides.length;

document.querySelector(".arrow.left").addEventListener("click", () => {
  currentSlide = (currentSlide === 0) ? totalSlides - 1 : currentSlide - 1;
  updateSlide();
});

document.querySelector(".arrow.right").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlide();
});

function updateSlide() {
  slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// ======== CART COUNTER MOCK ========
let count = 0;
const cartCount = document.getElementById("cart-count");

document.getElementById("login-btn").addEventListener("click", () => {
  count++;
  cartCount.textContent = count;
});
