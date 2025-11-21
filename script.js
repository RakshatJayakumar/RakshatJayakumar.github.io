function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

const container = document.querySelector(".experience-details-container");
const dots = document.querySelectorAll(".dot");

container.addEventListener("scroll", () => {
    const cardWidth = container.querySelector(".details-container").offsetWidth + 16;

    // FIX: Use floor instead of round
    const index = Math.floor(container.scrollLeft / cardWidth);

    dots.forEach(dot => dot.classList.remove("active"));

    if (dots[index]) {
        dots[index].classList.add("active");
    }
});

container.style.scrollBehavior = "smooth";


