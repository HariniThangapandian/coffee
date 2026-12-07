
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("testimonialTrack");
  const total = track.children.length;
  let index = 0;

  console.log("testimonial js running");

  setInterval(() => {
    index = (index + 1) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
  }, 3000);
});


document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("testimonialTrack");
  const total = track.children.length;
  let index = 0;

  setInterval(() => {
    index = (index + 1) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
  }, 3000);
});

// ================================signyo========================
document.addEventListener('DOMContentLoaded', () => {
  const signinForm = document.getElementById('signin-form');

  if (!signinForm) {
    console.error("Sign-in form not found!");
    return;
  }

  signinForm.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent actual submission
    const emailInput = signinForm.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value : '';

    if(email) {
      alert(`Signed in as ${email}`);
      signinForm.reset(); // reset form
    } else {
      alert('Please enter your email.');
    }
  });
});
// ==============header==========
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


























const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.dots');
const nextBtn = document.querySelector('.arrow.right');
const prevBtn = document.querySelector('.arrow.left');

let currentIndex = 0;
let interval;

/* Create dots */
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dots span');

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');

  currentIndex = index;
}

function nextSlide() {
  let index = currentIndex + 1;
  if (index >= slides.length) index = 0; // LOOP
  showSlide(index);
}

function prevSlide() {
  let index = currentIndex - 1;
  if (index < 0) index = slides.length - 1; // LOOP
  showSlide(index);
}

function goToSlide(index) {
  showSlide(index);
  resetAutoSlide();
}

function startAutoSlide() {
  interval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(interval);
  startAutoSlide();
}

nextBtn.addEventListener('click', () => {
  nextSlide();
  resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
  prevSlide();
  resetAutoSlide();
});

/* Start */
startAutoSlide();


// ====================videosec=====================
function openVideo() {
  document.getElementById("videoModal").style.display = "flex";

  // 🔴 ADD YOUR VIDEO LINK HERE
  document.getElementById("videoFrame").src =
    "https://www.youtube.com/embed/VIDEO_ID?autoplay=1";
}

function closeVideo() {
  document.getElementById("videoModal").style.display = "none";
  document.getElementById("videoFrame").src = "";
}


// ============testimonial=================


  