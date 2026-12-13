
// ==============================
// MOBILE NAVIGATION
// ==============================

const nav = document.querySelector(".navbar nav");
const navbar = document.querySelector(".navbar");

const menuButton = document.createElement("button");
menuButton.className = "menu-toggle";
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

navbar.insertBefore(menuButton, nav);

menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuButton.innerHTML = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});


// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

const revealElements = document.querySelectorAll(
    ".experience-card, .project-card, .skill-card, .education-card, .certification-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}


// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==============================
// FOOTER YEAR
// ==============================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} By Vignesh S`;
}

console.log("Vignesh Portfolio loaded successfully!");
