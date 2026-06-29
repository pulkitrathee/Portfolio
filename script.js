const canvas = document.getElementById("scroll-bg");
const ctx = canvas.getContext("2d");
const navLinks = document.querySelectorAll(".nav-items a[href^='#']");
const scrollButtons = document.querySelectorAll("[data-scroll-target]");
const revealItems = document.querySelectorAll(".reveal");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const navItems = document.querySelector(".nav-items");
const year = document.getElementById("year");

let width = 0;
let height = 0;
let particles = [];
let scrollY = window.scrollY;
let lastScrollY = scrollY;
let scrollVelocity = 0;

year.textContent = new Date().getFullYear();

function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = Math.min(90, Math.max(42, Math.floor(width / 18)));
    particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.4 + 0.7,
        speed: Math.random() * 0.45 + 0.15,
        drift: Math.random() * 0.6 - 0.3,
        hue: Math.random() > 0.55 ? 214 : 164
    }));
}

function drawBackground() {
    scrollY = window.scrollY;
    scrollVelocity += (scrollY - lastScrollY) * 0.015;
    scrollVelocity *= 0.9;
    lastScrollY = scrollY;

    ctx.clearRect(0, 0, width, height);

    const pulse = Math.sin(Date.now() * 0.001) * 0.5 + 0.5;
    const scrollShift = scrollY * 0.04;

    particles.forEach((particle) => {
        particle.y += particle.speed + Math.abs(scrollVelocity) * 0.08;
        particle.x += particle.drift + scrollVelocity * 0.08;

        if (particle.y > height + 20) particle.y = -20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.x < -20) particle.x = width + 20;

        const glow = particle.size + pulse * 1.2 + Math.min(Math.abs(scrollVelocity), 8) * 0.08;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y + Math.sin((scrollShift + particle.x) * 0.01) * 8, glow, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 82%, 62%, 0.34)`;
        ctx.fill();
    });

    for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
            const first = particles[i];
            const second = particles[j];
            const dx = first.x - second.x;
            const dy = first.y - second.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.moveTo(first.x, first.y);
                ctx.lineTo(second.x, second.y);
                ctx.strokeStyle = `rgba(127, 176, 255, ${0.13 - distance / 1000})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(drawBackground);
}

function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    navItems.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

scrollButtons.forEach((button) => {
    button.addEventListener("click", () => scrollToTarget(button.dataset.scrollTarget));
});

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        scrollToTarget(link.getAttribute("href"));
    });
});

document.querySelector(".nav-logo").addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTarget("#home");
});

menuToggle.addEventListener("click", () => {
    const isOpen = navItems.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.18 });

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-40% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

window.addEventListener("resize", resizeCanvas);
window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 24);
});

resizeCanvas();
drawBackground();
