// =========carousal===============
const tabs = document.querySelectorAll('.tab');
const products = document.querySelectorAll('.product');
const track = document.querySelector('.carousel-track');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {

    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    products.forEach(product => {
      product.style.display = 'none';
      product.style.opacity = '0';

      if (filter === 'all' || product.classList.contains(filter)) {
        product.style.display = 'block';
        setTimeout(() => {
          product.style.opacity = '1';
        }, 100);
      }
    });
  });
});

// ============Home2 banner==============


const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[i].classList.add("active");
  dots[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

/* Auto slide */
setInterval(nextSlide, 6000);


// ==================video=============================


  function openVideo() {
    document.getElementById("videoPopup").style.display = "flex";

    // 🔴 ADD YOUR VIDEO LINK HERE
    document.getElementById("videoFrame").src =
      "https://www.youtube.com/embed/VIDEO_ID?autoplay=1";
  }

  function closeVideo() {
    document.getElementById("videoPopup").style.display = "none";
    document.getElementById("videoFrame").src = "";
  }


  // ===================slider service=================
  const track1 = document.querySelector('.slider-track');
const items = document.querySelectorAll('.slider-item');

// Clone items for infinite effect
items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
});

let scrollAmount = 0;
const step = 1; // Speed of the loop

function autoScroll() {
    // Only scroll if the user is NOT hovering
    if (!track.matches(':hover')) {
        scrollAmount -= step;
        
        // Reset when the first set of images has fully passed
        if (Math.abs(scrollAmount) >= track.scrollWidth / 2) {
            scrollAmount = 0;
        }
        
        track.style.transform = `translateX(${scrollAmount}px)`;
    }
    requestAnimationFrame(autoScroll);
}

// Start the loop
autoScroll();

// ==================testimonial==================



// Manual Dot Navigation
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentIdx = i;
    updateSlider(currentIdx);
    
    // Reset timer on manual click to prevent skipping
    clearInterval(autoPlay);
    autoPlay = setInterval(nextSlide, slideInterval);
  });
});


// ===============home1 3 sec===============
document.addEventListener("DOMContentLoaded", function() {
    const featureCards = document.querySelectorAll('.feature-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.2 });

    featureCards.forEach(card => {
        observer.observe(card);
    });
});



// =============Login page===================================
// Select elements
const signinBtn = document.getElementById('signin-btn');
const signupBtn = document.getElementById('signup-btn');
const signinForm = document.getElementById('signin-form');
const signupForm = document.getElementById('signup-form');
const toSignup = document.getElementById('to-signup');
const toSignin = document.getElementById('to-signin');

// Tab buttons
signinBtn.addEventListener('click', () => {
  signinForm.classList.add('active');
  signupForm.classList.remove('active');
  signinBtn.classList.add('active');
  signupBtn.classList.remove('active');
});

signupBtn.addEventListener('click', () => {
  signupForm.classList.add('active');
  signinForm.classList.remove('active');
  signupBtn.classList.add('active');
  signinBtn.classList.remove('active');
});

// Text toggles
toSignup.addEventListener('click', () => signupBtn.click());
toSignin.addEventListener('click', () => signinBtn.click());

// Form submissions (demo only)
signinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = signinForm.querySelector('input[type="email"]').value;
  alert(`Signed in as ${email}`);
  signinForm.reset();
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = signupForm.querySelector('input[type="text"]').value;
  const email = signupForm.querySelector('input[type="email"]').value;
  alert(`Account created for ${name} (${email})`);
  signupForm.reset();
  signinBtn.click(); // Switch to Sign In after signup
});

// ===============Signup==============/
// Wait for the DOM to load before selecting elements
document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signup-form');

  if (!signupForm) {
    console.error("Signup form not found! Make sure the ID matches.");
    return;
  }

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent actual form submission

    const nameInput = signupForm.querySelector('input[type="text"]');
    const emailInput = signupForm.querySelector('input[type="email"]');

    const name = nameInput ? nameInput.value : '';
    const email = emailInput ? emailInput.value : '';

    if (name && email) {
      alert(`Account created for ${name} (${email})!`);
      signupForm.reset(); // reset form
    } else {
      alert('Please fill out all fields.');
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const signinForm = document.getElementById('signin-form');

  if (!signinForm) {
    console.error("Sign-in form not found! Make sure the ID matches.");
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

// ======admin page===========

// Smooth scroll for sidebar links
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({behavior: 'smooth'});
  });
});

// Logout function
function logout() {
  window.location.href = 'index.html'; // redirect to home page
}

// Charts
const salesCtx = document.getElementById('salesChart').getContext('2d');
new Chart(salesCtx, {
  type: 'line',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{
      label: 'Sales ($)',
      data: [120, 150, 180, 90, 200, 170, 220],
      backgroundColor: 'rgba(210,105,30,0.2)',
      borderColor: '#d2691e',
      borderWidth: 2,
      tension: 0.3
    }]
  },
  options: { responsive: true }
});

const productsCtx = document.getElementById('productsChart').getContext('2d');
new Chart(productsCtx, {
  type: 'bar',
  data: {
    labels: ['Espresso', 'Latte', 'Cappuccino', 'Mocha', 'Americano'],
    datasets: [{
      label: 'Units Sold',
      data: [50, 75, 60, 40, 30],
      backgroundColor: '#d2691e'
    }]
  },
  options: { responsive: true }
});