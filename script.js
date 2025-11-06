// JAVASCRIPT FOR FESTIVAL WEBSITE //

// COUNTDOWN TIMER - FESTIVAL STARTS 5TH JUNE 2026 //

const festivalDate = new Date("2026-06-05T12:00:00").getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = festivalDate - now;

    if (distance < 0) {
      clearInterval(timer);
      document.getElementById("countdown").innerHTML = "Festival Started!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
      `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);

// MAKE A SLIDESHOW //

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll("#schedule .slideshow img");
  let index = 0;
  let autoSlide = true;
  let interval;

  if (slides.length > 0) slides[0].classList.add("active");

  const startSlideshow = () => {
    interval = setInterval(() => {
      if (autoSlide) {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
      }
    }, 4000);
  };

  slides.forEach((img, i) => {
    img.addEventListener("click", () => {
      if (!img.classList.contains("fullscreen")) {
        autoSlide = false;
        clearInterval(interval);
        slides.forEach(s => s.classList.remove("fullscreen"));
        img.classList.add("fullscreen");
        index = i;
        showArrows(true);
      } else {
        img.classList.remove("fullscreen");
        autoSlide = true;
        showArrows(false);
        startSlideshow();
      }
    });
  });

  const showNext = () => {
    slides[index].classList.remove("active", "fullscreen");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active", "fullscreen");
  };

  const showPrev = () => {
    slides[index].classList.remove("active", "fullscreen");
    index = (index - 1 + slides.length) % slides.length;
    slides[index].classList.add("active", "fullscreen");
  };

  const leftArrow = document.createElement("div");
  const rightArrow = document.createElement("div");
  leftArrow.className = "arrow left";
  rightArrow.className = "arrow right";
  leftArrow.innerHTML = "&#10094;"; // ‹
  rightArrow.innerHTML = "&#10095;"; // ›

  document.body.appendChild(leftArrow);
  document.body.appendChild(rightArrow);

  const showArrows = (visible) => {
    const display = visible ? "flex" : "none";
    leftArrow.style.display = display;
    rightArrow.style.display = display;
  };
  showArrows(false);

  leftArrow.addEventListener("click", (e) => {
    e.stopPropagation();
    showPrev();
  });

  rightArrow.addEventListener("click", (e) => {
    e.stopPropagation();
    showNext();
  });

  startSlideshow();
});

// FAQS //

document.addEventListener("DOMContentLoaded", () => {
  const faqs = document.querySelectorAll(".faq-item");

  faqs.forEach(item => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      faqs.forEach(f => {
        if (f !== item) f.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });
});

// CONFETTI //

const confettiContainer = document.getElementById('confetti-container');
  const colors = ['#ff61e6', '#FFD700', '#6A0DAD', '#00FFFF', '#FF6600'];

  for (let i = 0; i < 80; i++) { 
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.width = Math.random() * 8 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.animationDuration = 4 + Math.random() * 3 + 's';
    confetti.style.animationDelay = Math.random() * 3 + 's';
    confettiContainer.appendChild(confetti);
  }