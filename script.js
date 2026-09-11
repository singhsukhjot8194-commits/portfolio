// ====== PARTICLES INIT ======
particlesJS("particles-js", {
  particles: {
    number: { value: 70, density: { enable: true, value_area: 900 } },
    color: { value: ["#6c63ff", "#a78bfa", "#ffffff"] },
    shape: { type: "circle" },
    opacity: {
      value: 0.4,
      random: true,
      anim: { enable: true, speed: 1, opacity_min: 0.1 },
    },
    size: {
      value: 3,
      random: true,
      anim: { enable: true, speed: 3, size_min: 0.5 },
    },
    line_linked: {
      enable: true,
      distance: 140,
      color: "#6c63ff",
      opacity: 0.2,
      width: 1,
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
    },
    modes: {
      grab: { distance: 160, line_linked: { opacity: 0.5 } },
      push: { particles_nb: 3 },
    },
  },
  retina_detect: true,
});

// ====== TYPING EFFECT FOR SUKHJOT SINGH ======
var typedEl = document.getElementById("typed-text");
var roles = [
  "Full Stack Developer",
  "React.js Developer",
  "Node.js Developer",
  "Python Developer",
  "Problem Solver",
];
var rIdx = 0,
  cIdx = 0,
  deleting = false;

function type() {
  var role = roles[rIdx];
  if (!deleting) {
    typedEl.textContent = role.slice(0, ++cIdx);
    if (cIdx === role.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = role.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ====== NAVBAR SCROLL EFFECT ======
window.addEventListener("scroll", function () {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// ====== MOBILE MENU TOGGLE ======
var hamburger = document.getElementById("hamburger");
var navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  function closeMobileMenu() {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function toggleMobileMenu() {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  hamburger.addEventListener("click", function (event) {
    event.stopPropagation();
    toggleMobileMenu();
  });

  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      closeMobileMenu();
    });
  });

  document.addEventListener("click", function (e) {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}

// ====== AOS ANIMATION INIT ======
AOS.init({ once: true, offset: 60 });

// ====== ANIMATED SKILL BARS ON SCROLL ======
var skillObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        document.querySelectorAll(".skill-fill").forEach(function (bar) {
          bar.style.width = bar.dataset.width + "%";
        });
        skillObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 },
);

var skillsSec = document.getElementById("skills");
if (skillsSec) skillObserver.observe(skillsSec);

// ====== CONTACT FORM SUBMISSION =====
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var btn = this.querySelector("button[type='submit']");
  var msg = document.getElementById("formMsg");

  btn.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Sending...";
  btn.disabled = true;

  setTimeout(function () {
    btn.innerHTML = "<i class='fas fa-check'></i> Sent!";
    btn.style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
    msg.style.display = "block";
    msg.style.color = "#22c55e";
    msg.textContent =
      "Thank you Sukhjot! Message has been submitted successfully.";
    document.getElementById("contactForm").reset();

    setTimeout(function () {
      btn.innerHTML = "<i class='fas fa-paper-plane'></i> Send Message";
      btn.style.background = "";
      btn.disabled = false;
      msg.style.display = "none";
    }, 4000);
  }, 1500);
});

// ====== 3D TILT EFFECT & MOUSE SPOTLIGHT ENGINE ======
(function init3DEffects() {
  var cursorGlow = document.getElementById("cursor-glow");
  if (cursorGlow && window.innerWidth > 768) {
    document.addEventListener("mousemove", function (e) {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.transform =
        "translate3d(" + e.clientX + "px, " + e.clientY + "px, 0)";
    });
    document.addEventListener("mouseleave", function () {
      cursorGlow.style.opacity = "0";
    });
  }

  var tiltCards = document.querySelectorAll(
    "[data-tilt], .project-card, .skill-category, .stat-card, .timeline-card, .about-img",
  );

  tiltCards.forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      var centerX = rect.width / 2;
      var centerY = rect.height / 2;

      var rotateX = ((y - centerY) / centerY) * -10;
      var rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform =
        "perspective(1000px) rotateX(" +
        rotateX.toFixed(2) +
        "deg) rotateY(" +
        rotateY.toFixed(2) +
        "deg) scale3d(1.02, 1.02, 1.02)";
      card.style.setProperty(
        "--mouse-x",
        ((x / rect.width) * 100).toFixed(1) + "%",
      );
      card.style.setProperty(
        "--mouse-y",
        ((y / rect.height) * 100).toFixed(1) + "%",
      );
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
})();
