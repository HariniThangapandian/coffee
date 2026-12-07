/* CLICK POPUP */
const popup = document.querySelector('.popup');
const popupImg = document.querySelector('.popup-img');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    popup.classList.add('active');
    popupImg.src = item.dataset.img;
  });
});

closeBtn.onclick = () => popup.classList.remove('active');
popup.onclick = e => e.target === popup && popup.classList.remove('active');

/* SCROLL REVEAL */
const items = document.querySelectorAll('.gallery-item');

window.addEventListener('scroll', () => {
  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
});


// ===============

document.querySelectorAll('.slide').forEach(slide => {
  slide.addEventListener('click', () => {
    alert('Navigate to detail page');
    // window.location.href = "details.html";
  });
});


// =============section222================

const menuItems = document.querySelectorAll('.menu-item');

window.addEventListener('scroll', () => {
  menuItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
});

// ============after banner=================

const animatedItems = document.querySelectorAll('.animate-left, .animate-right');

window.addEventListener('scroll', () => {
  animatedItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      item.classList.add('show');
    }
  });
});

// ============product blog==================

const coffeeCards = document.querySelectorAll('.coffee-card');

window.addEventListener('scroll', () => {
  coffeeCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      card.classList.add('show');
    }
  });
});

// =======blog button==============

const revealItems = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  revealItems.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      item.classList.add('show');
    }
  });
});
// =============HEADER===========

const hamburger = document.getElementById("hamburger");
const navbar = document.querySelector(".navbar");

hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll(".dropdown > a").forEach(item => {

    item.addEventListener("click", function(e){

        if(window.innerWidth <= 768){
            e.preventDefault();
            this.parentElement.classList.toggle("active");
        }

    });

});












