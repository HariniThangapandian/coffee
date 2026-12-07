
const dashBtn = document.getElementById("dashBtn");
const dashMenu = document.getElementById("dashMenu");

dashBtn.addEventListener("click", () => {
  dashMenu.style.display =
    dashMenu.style.display === "block" ? "none" : "block";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dashboard-menu")) {
    dashMenu.style.display = "none";
  }
});

// =============HEADER============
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







