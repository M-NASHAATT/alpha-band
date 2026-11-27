
// LANGUAGE SWITCHER
const btn = document.getElementById("lang");

if (btn) {
    let ar = false;

    btn.addEventListener("click", () => {
        ar = !ar;

        document.documentElement.lang = ar ? "ar" : "en";
        document.documentElement.dir = ar ? "rtl" : "ltr";

        btn.textContent = ar ? "English" : "العربية";

        document.querySelectorAll("[data-en]").forEach((el) => {
            el.textContent = ar ? el.dataset.ar : el.dataset.en;
        });
    });
}


// IMAGE LIGHTBOX
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

if (lightbox && lightboxImage && lightboxClose) {

    // Open image
    document.querySelectorAll(".event-img img").forEach((img) => {
        img.addEventListener("click", () => {
            lightboxImage.src = img.src;
            lightbox.classList.add("active");
        });
    });

    // Close using X
    lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
    });

    // Close by clicking outside the image
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
            lightboxImage.src = "";
        }
    });

    // Close using Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            lightbox.classList.remove("active");
            lightboxImage.src = "";
        }
    });

}


// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    ".section-heading, .social-grid, .event, .contact-cards"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach((el) => {
        el.classList.add("reveal-visible");
    });

} else {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach((el, index) => {

        el.classList.add("reveal");

        if (el.classList.contains("event")) {
            const cardIndex = [...document.querySelectorAll(".event")].indexOf(el);
            el.style.setProperty("--reveal-delay", `${cardIndex * 100}ms`);
        }

        revealObserver.observe(el);

    });

}
