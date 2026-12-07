
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let current = 0;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  setInterval(nextSlide, 4000);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      current = index;
      showSlide(current);
    });
  });

//   =============menu==================

  const items = document.querySelectorAll(".menu-item");

  function animateMenu() {
    items.forEach(item => {
      const top = item.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) {
        item.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", animateMenu);
  animateMenu();
// ===============HEADER============
// Create a hamburger button dynamically since your HTML doesn't have it
const nav = document.querySelector('.top-nav');
const menu = nav.querySelector('.menu');

const hamburger = document.createElement('div');
hamburger.classList.add('menu-toggle');
hamburger.innerHTML = `<span></span><span></span><span></span>`;
nav.insertBefore(hamburger, menu);

// Toggle menu on mobile
hamburger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Mobile dropdown toggle
document.querySelectorAll('.menu li.has-dropdown > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if(window.innerWidth <= 1024){
      e.preventDefault();
      const dropdown = link.nextElementSibling;
      dropdown.style.display = dropdown.style.display === 'flex' ? 'none' : 'flex';
    }
  });
});







