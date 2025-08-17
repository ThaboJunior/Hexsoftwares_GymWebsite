function scrollToPlans() {
  document.getElementById("plans").scrollIntoView({ behavior: "smooth" });
}

const sections = document.querySelectorAll('section, header'); 
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveLink() {
  let current = 'home'; // default

  sections.forEach((section, index) => {
    const sectionTop = section.offsetTop - 80; // navbar height offset
    const sectionHeight = section.offsetHeight;

    // Normal sections
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }

    // Last section: make active if we're near the bottom
    if (index === sections.length - 1) {
      const scrollBottom = window.innerHeight + window.pageYOffset;
      const sectionBottom = sectionTop + sectionHeight;
      if (scrollBottom >= sectionBottom - 20) { 
        current = section.getAttribute('id');
      }
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// Highlight active link on scroll
window.addEventListener('scroll', setActiveLink);

// Smooth scroll for nav links
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    const offsetTop = targetSection.offsetTop - 70; //navbar height

    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  });
});


setActiveLink();
