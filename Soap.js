// Testimonials
const TESTIMONIALS = [
  { quote: "These soaps are gentle and smell amazing!", author: "— Aisha R." },
  { quote: "Eco-friendly and refreshing, love it!", author: "— Rahul K." },
  { quote: "My skin feels soft and hydrated.", author: "— Priya M." },
  { quote: "The charcoal bar cleared my skin fast.", author: "— Daniel L." }
];
let currentIndex = 0;
const container = document.getElementById("testimonial-container");
const dotsContainer = document.getElementById("slider-dots");

function renderTestimonial(index) {
  container.innerHTML = `
    <div class="testimonial-card">
      <p>“${TESTIMONIALS[index].quote}”</p>
      <div class="author">${TESTIMONIALS[index].author}</div>
    </div>
  `;
  renderDots(index);
}
function renderDots(activeIndex) {
  dotsContainer.innerHTML = "";
  TESTIMONIALS.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === activeIndex ? " active" : "");
    dot.addEventListener("click", () => {
      currentIndex = i;
      renderTestimonial(currentIndex);
    });
    dotsContainer.appendChild(dot);
  });
}
setInterval(() => {
  currentIndex = (currentIndex + 1) % TESTIMONIALS.length;
  renderTestimonial(currentIndex);
}, 5000);
renderTestimonial(currentIndex);

// Tips
const SOAP_TIPS = [
  "Let your soap dry between uses to last longer.",
  "Keep bars in a cool, dry spot to preserve fragrance.",
  "Use exfoliating bars twice a week, gentle bars daily.",
  "Cut large bars in half for easier grip.",
  "Rotate scents to keep your shower refreshing."
];
let seed = new Date().getDate();
const tipText = document.getElementById("tip-text");
function showTip() {
  tipText.textContent = SOAP_TIPS[seed % SOAP_TIPS.length];
}
document.getElementById("new-tip").addEventListener("click", () => {
  seed++;
  showTip();
});
setInterval(() => {
  seed++;
  showTip();
}, 7000);
showTip();

// Contact Form
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msgBox = document.getElementById("form-msg");

  if (!name || !email || !message) {
    msgBox.textContent = "Please fill all fields.";
    msgBox.style.color = "red";
    return;
  }
  msgBox.textContent = "Thanks! We'll reply soon 🌸";
  msgBox.style.color = "green";
  e.target.reset();
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

//Scroll Animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".hidden").forEach(section => {
  observer.observe(section);
});

// Smooth scroll with offset for navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    const offset = 70; // adjust if navbar is taller
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});  

// Active nav highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80; // offset for navbar
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Scroll-to-top button logic
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Navbar shrink + blur on scroll
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinksContainer.classList.toggle("show");
});

// Close menu when link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("show");
  });
});
// Theme toggle
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  // Save preference
  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
});

// Cart logic
let cartCount = 0;
const cartCountSpan = document.getElementById("cart-count");

document.querySelector("#productModal button").addEventListener("click", () => {
  cartCount++;
  cartCountSpan.textContent = cartCount;
  modal.style.display = "none"; // close modal after adding
});

// Quick View Modal
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".modal .close");

document.querySelectorAll(".quick-view-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    modalImg.src = card.querySelector("img").src;
    modalName.textContent = card.dataset.name;
    modalDesc.textContent = card.dataset.desc;
    modalPrice.textContent = card.dataset.price;
    modal.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});


(function () {
  const smallWidth = 600;
  const video = document.getElementById('bg-video');
  const source = video.querySelector('source');

  try {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent) || window.innerWidth <= smallWidth;
    if (isMobile) {
      // load the mobile-optimized video or keep poster only
      source.src = 'videos/bg1.mp4';
      video.load();
      // keep it muted; playsinline attribute helps iOS autoplay muted videos in-page
    } else {
      source.src = 'videos/bg2.mp4';
      video.load();
    }
  } catch (e) {
    // if anything fails, the poster image will remain visible
    console.warn('Video load script error:', e);
  }
})();
