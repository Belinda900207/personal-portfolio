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
  const isPageBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  if (isPageBottom && navLinks.length) {
    removeActiveNav();
    navLinks[navLinks.length - 1].classList.add("is-active");
    return;
  }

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

    removeActiveNav();
    link.classList.add("is-active");

    targetSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

document.querySelectorAll(".project-card").forEach(function (card) {
  const projectImage = card.querySelector(".project-image");
  const projectLink = card.querySelector(".project-links a[href]");

  if (!projectImage || !projectLink || projectLink.getAttribute("href") === "#") {
    return;
  }

  projectImage.classList.add("is-clickable");
  projectImage.setAttribute("role", "link");
  projectImage.setAttribute("tabindex", "0");
  projectImage.setAttribute(
    "aria-label",
    "開啟「" + card.querySelector("h3").textContent.trim() + "」展示連結"
  );

  function openProjectLink() {
    window.open(projectLink.href, "_blank", "noopener,noreferrer");
  }

  projectImage.addEventListener("click", openProjectLink);
  projectImage.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectLink();
    }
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
