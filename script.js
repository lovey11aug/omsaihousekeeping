// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

mobileMenu.addEventListener('click', () => {
    navList.classList.toggle('active');
});

function closeMenu() {
    navList.classList.remove('active');
}

// Scroll Animation (Fade In)
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}
// Trigger on page load
reveal();

// Lightbox Gallery
function openLightbox(element) {
    var modal = document.getElementById("myLightbox");
    var modalImg = document.getElementById("img01");
    modal.style.display = "block";
    modalImg.src = element.src;
}

function closeLightbox() {
    document.getElementById("myLightbox").style.display = "none";
}

// Form Simulation
function submitForm(e) {
    e.preventDefault();
    alert("Thank you! Rajesh Mahadik will contact you shortly.");
    e.target.reset();
}
