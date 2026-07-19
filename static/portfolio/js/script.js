// Typing Effect

const roles = [
    "Python Developer",
    "Django Developer",
    "Full Stack Web Developer",
    "IT Engineering Student"
];

let index = 0;
let charIndex = 0;
let current = "";
let isDeleting = false;

function typeEffect() {

    const element = document.querySelector(".typing");

    if (!element) return;

    if (!isDeleting) {

        current = roles[index].substring(0, charIndex++);
        element.textContent = current;

        if (charIndex > roles[index].length) {
            isDeleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        current = roles[index].substring(0, charIndex--);
        element.textContent = current;

        if (charIndex < 0) {
            isDeleting = false;
            index = (index + 1) % roles.length;
        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


// Navbar Shadow

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    } else {

        navbar.style.boxShadow = "none";

    }

});