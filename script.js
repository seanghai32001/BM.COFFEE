/**
 * BM Coffee Roastery & Cafe
 * Unified Script
 */

// 1. Slide Data
// Using the exact literal folder name from your VS Code screenshot
const slideData = [
  {
    img: "{images,assets}/1.png",
    title: "ខាងក្រៅហាង",
    desc: "ហាងស្រស់ស្អាត ក្នុចំណោមដើមឈើធំ ស្ងប់ស្ងាត់",
  },
  {
    img: "{images,assets}/2.png",
    title: "ខាងក្នុងហាង",
    desc: "បរិយាកាសកក់ក្តៅ ជាមួយការតុបតែងបែបប្រពៃណីខ្មែរ",
  },
  {
    img: "{images,assets}/bm.png", // Replaced 3.png with bm.png since I saw it in your screenshot
    title: "សួនអង្គុយក្រៅ",
    desc: "ច្រើនកៅអីក្រោមដើមឈើ ជាមួយភ្លើងតុក្កតា",
  },
  {
    img: "{images,assets}/1.png", // Placeholder for 4th slide
    title: "កាហ្វេអ្នកស្រស់ស្រស់",
    desc: "ផ្តល់ជូនដោយប្រើគ្រាប់កាហ្វេដែលដាំដុះក្នុងប្រទេស",
  },
];

// 2. Slideshow Logic Class
class Slideshow {
  constructor(slidesEl, dotsEl, data, interval = 5000) {
    if (!slidesEl || !dotsEl || !data.length) return;
    this.slidesEl = slidesEl;
    this.dotsEl = dotsEl;
    this.data = data;
    this.currentSlide = 0;
    this.intervalTime = interval;
    this.timer = null;
    this.init();
  }

  init() {
    this.render();
    this.showSlide(0);
    this.startAutoScroll();
    this.addEvents();
  }

  render() {
    // Render Slides
    this.slidesEl.innerHTML = this.data
      .map(
        (slide) => `
      <div class="slide">
        <div class="slide-bg"><img src="${slide.img}" alt="${slide.title}" loading="lazy"></div>
        <div class="slide-overlay"></div>
        <div class="slide-caption">
          <h3>${slide.title}</h3>
          <p>${slide.desc}</p>
        </div>
      </div>
    `,
      )
      .join("");

    // Render Dots
    this.dotsEl.innerHTML = this.data
      .map(
        (_, i) => `
      <span class="dot" data-index="${i}" role="button" tabindex="0" aria-label="Slide ${i + 1}"></span>
    `,
      )
      .join("");

    this.slides = this.slidesEl.querySelectorAll(".slide");
    this.dots = this.dotsEl.querySelectorAll(".dot");
  }

  showSlide(n) {
    if (!this.slides.length) return;
    this.slides.forEach((s, i) => s.classList.toggle("active", i === n));
    this.dots.forEach((d, i) => d.classList.toggle("active", i === n));
    this.currentSlide = n;
  }

  nextSlide() {
    this.showSlide((this.currentSlide + 1) % this.slides.length);
  }

  startAutoScroll() {
    this.timer = setInterval(() => this.nextSlide(), this.intervalTime);
  }

  resetAutoScroll() {
    clearInterval(this.timer);
    this.startAutoScroll();
  }

  addEvents() {
    this.dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        this.showSlide(parseInt(dot.dataset.index));
        this.resetAutoScroll();
      });
    });
  }
}

// 3. Initialize everything when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // --- Logo Scroll Effect ---
  const logoText = document.getElementById("logo-text");
  if (logoText) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        logoText.textContent = "BM Coffee Roastery & Cafe";
        logoText.style.fontSize = "15px";
      } else {
        logoText.textContent = "សុំស្វាគមន៍មកកាន់";
        logoText.style.fontSize = "";
      }
    });
  }

  // --- Slideshow Init ---
  const slideshowEl = document.getElementById("slideshow");
  const dotsEl = document.getElementById("dots");
  if (slideshowEl && dotsEl) {
    new Slideshow(slideshowEl, dotsEl, slideData, 5000);
  }

  // --- Promo Popup ---
  const promo = document.getElementById("promo-popup");
  if (promo) {
    setTimeout(() => {
      promo.classList.add("promo-hidden");
      setTimeout(() => {
        promo.style.display = "none";
      }, 500);
    }, 2800);
  }
});
