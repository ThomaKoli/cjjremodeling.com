// ============================================ //
//              MOBILE NAVIGATION               //
// ============================================ //
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // For hamburger animation
    navToggle.classList.toggle('nav-open');
});


// ============================================ //
//         DYNAMIC YEAR FOR FOOTER              //
// ============================================ //
const currentYearSpan = document.getElementById('current-year');
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}


// ============================================ //
//         PLACEHOLDER IMAGE SETUP              //
// ============================================ //
// NOTE: You do not need to edit this.
// This is a reminder that you need to create placeholder images.
// In your 'images' folder, create the following files:
// - placeholder-hero-kitchen.jpg (e.g., 1920x1080px)
// - placeholder-bathroom.jpg (e.g., 800x600px)
// - placeholder-kitchen.jpg (e.g., 800x600px)
// - placeholder-flooring.jpg (e.g., 800x600px)
// - placeholder-family.jpg (e.g., 800x600px)
// You can use a service like https://placeholder.com to generate these.
// For example: https://via.placeholder.com/1920x1080/525455/FFFFFF?text=Stunning+Kitchen