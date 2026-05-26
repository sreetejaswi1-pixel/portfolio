// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// Typing Animation

const textArray = [

    "Artificial Intelligence Student",

    "Web Developer",

    "Frontend Designer",

    "Tech Enthusiast"

];

let typingText = document.querySelector(".hero-content h3");

let textIndex = 0;

let charIndex = 0;

let isDeleting = false;

function typeEffect() {

    let currentText = textArray[textIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typingText.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            textIndex++;

            if (textIndex === textArray.length) {

                textIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(

    ".glass-card, .skill-box, .project-card, .edu-box"

);

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll() {

    let windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        let elementTop = element.getBoundingClientRect().top;

        let revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }

    });

}


// Active Navbar Link

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (pageYOffset >= sectionTop - 200) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach((a) => {

        a.classList.remove("active-link");

        if (a.getAttribute("href").includes(current)) {

            a.classList.add("active-link");

        }

    });

});


// Welcome Console Message

console.log("Portfolio Website Loaded Successfully 🚀");


// Floating Cursor Glow

const glow = document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.pageX + "px";

    glow.style.top = e.pageY + "px";

});