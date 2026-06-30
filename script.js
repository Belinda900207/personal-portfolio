const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main section[id]");
const revealTargets = document.querySelectorAll(
  ".hero, .section, .skill-card, .project-card, .contact-card"
);

function removeActiveNav() {
  navLinks.forEach(function (link) {
    link.classList.remove("is-active");
  });
}

function updateActiveNav() {
  const scrollPosition = window.scrollY + 120;

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const currentLink = document.querySelector(
      '.site-nav a[href="#' + sectionId + '"]'
    );

    const isCurrentSection =
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight;

    if (isCurrentSection && currentLink) {
      removeActiveNav();
      currentLink.classList.add("is-active");
    }
  });
}

navLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (!targetSection) {
      return;
    }

    event.preventDefault();

    targetSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

const revealObserver = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealTargets.forEach(function (target) {
  target.classList.add("reveal");
  revealObserver.observe(target);
});

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);