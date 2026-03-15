// Logo scroll effect
const logoText = document.getElementById("logo-text");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    logoText.textContent = "BM Coffee Roastery & Cafe";
    logoText.style.fontSize = "15px";
  } else {
    logoText.textContent = "សុំស្វាគមន៍មកកាន់";
    logoText.style.fontSize = "";
  }
});

// Slide data - fixed image paths
const slideData = [
  {
    img: "/{images,assets}/1.png",
    title: "ខាងក្រៅហាង",
    desc: "ហាងស្រស់ស្អាត ក្នុចំណោមដើមឈើធំ ស្ងប់ស្ងាត់",
  },
  {
    img: "/{images,assets}/2.png",
    title: "ខាងក្នុងហាង",
    desc: "បរិយាកាសកក់ក្តៅ ជាមួយការតុបតែងបែបប្រពៃណីខ្មែរ",
  },
  {
    img: "/{images,assets}/3.png",
    title: "សួនអង្គុយក្រៅ",
    desc: "ច្រើនកៅអីក្រោមដើមឈើ ជាមួយភ្លើងតុក្កតា",
  },
  {
    img: "/{images,assets}/4.png",
    title: "កាហ្វេអ្នកស្រស់ស្រស់",
    desc: "ផ្តល់ជូនដោយប្រើគ្រាប់កាហ្វេដែលដាំដុះក្នុងប្រទេស",
  },
];

// Slideshow class
class Slideshow {
  constructor(slidesEl, dotsEl, data, interval = 5000) {
    this.slidesEl = slidesEl;
    this.dotsEl = dotsEl;
    this.data = data;
    this.currentSlide = 0;
    this.intervalTime = interval;
    this.timer = null;
    this.slides = [];
    this.dots = [];
    this.init();
  }

  init() {
    this.renderSlides();
    this.renderDots();
    this.showSlide(0);
    this.startAutoScroll();
    this.addEvents();
  }

  renderSlides() {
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
    this.slides = this.slidesEl.querySelectorAll(".slide");
  }

  renderDots() {
    this.dotsEl.innerHTML = this.data
      .map(
        (_, i) =>
          `<span class="dot" data-index="${i}" role="button" tabindex="0" aria-label="Go to slide ${i + 1}"></span>`,
      )
      .join("");
    this.dots = this.dotsEl.querySelectorAll(".dot");
  }

  showSlide(n) {
    if (this.slides.length) {
      this.slides.forEach((s, i) => s.classList.toggle("active", i === n));
      this.dots.forEach((d, i) => d.classList.toggle("active", i === n));
      this.currentSlide = n;
    }
  }

  nextSlide() {
    if (this.slides.length) {
      this.showSlide((this.currentSlide + 1) % this.slides.length);
    }
  }

  prevSlide() {
    if (this.slides.length) {
      this.showSlide(
        (this.currentSlide - 1 + this.slides.length) % this.slides.length,
      );
    }
  }

  startAutoScroll() {
    this.timer = setInterval(() => this.nextSlide(), this.intervalTime);
  }

  resetAutoScroll() {
    clearInterval(this.timer);
    this.startAutoScroll();
  }

  addEvents() {
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        this.nextSlide();
        this.resetAutoScroll();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        this.prevSlide();
        this.resetAutoScroll();
      });
    }

    this.dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        if (index !== undefined) {
          this.showSlide(parseInt(index));
          this.resetAutoScroll();
        }
      });

      // Keyboard support
      dot.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const index = e.target.dataset.index;
          if (index !== undefined) {
            this.showSlide(parseInt(index));
            this.resetAutoScroll();
          }
        }
      });
    });
  }
}

// Initialize slideshow when DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const slideshowEl = document.getElementById("slideshow");
  const dotsEl = document.getElementById("dots");
  if (slideshowEl && dotsEl) {
    new Slideshow(slideshowEl, dotsEl, slideData, 5000);
  }
});
window.addEventListener("DOMContentLoaded", (event) => {
  const promo = document.getElementById("promo-popup");

  // កំណត់ពេល 1.5 វិនាទី ដើម្បីបិទ
  setTimeout(() => {
    promo.classList.add("promo-hidden");

    // លុបវាចេញពី System ទាំងស្រុងក្រោយពេលបាត់ (Animation ចប់)
    setTimeout(() => {
      promo.style.display = "none";
    }, 500); // ត្រូវតែសម្របសម្រួលជាមួយរយៈពេល CSS animation
  }, 2800);
});