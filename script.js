const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const form = document.getElementById('contactForm');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');

function toggleMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function closeMenu() {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
}

hamburger.addEventListener('click', toggleMenu);

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    popup.style.display = 'flex';
    form.reset();
});

closePopup.addEventListener('click', () => {
    popup.style.display = 'none';
});

popup.addEventListener('click', e => {
    if (e.target === popup) popup.style.display = 'none';
});