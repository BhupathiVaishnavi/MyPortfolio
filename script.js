// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.textContent = "✕";
    } else {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }
});

// Close the mobile menu after selecting a section
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Dark and light theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "☾";
        localStorage.setItem("portfolioTheme", "light");
    } else {
        themeToggle.textContent = "☼";
        localStorage.setItem("portfolioTheme", "dark");
    }
});

// Keep the selected theme after refreshing the page
if (localStorage.getItem("portfolioTheme") === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
}

// Typing effect for areas of interest
const interests = [
    "RF & Microwave Engineering",
    "Circuit Design",
    "Hardware Development",
    "Antenna & Beamforming Networks"
];

const typingText = document.getElementById("typingText");
let interestIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeInterest() {
    const currentInterest = interests[interestIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentInterest.substring(0, characterIndex);

    let speed = deleting ? 45 : 85;

    if (!deleting && characterIndex === currentInterest.length) {
        deleting = true;
        speed = 1300;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        interestIndex = (interestIndex + 1) % interests.length;
        speed = 350;
    }

    setTimeout(typeInterest, speed);
}

typeInterest();

// Filter project cards
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedFilter = button.getAttribute("data-filter");

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(function (card) {
            const category = card.getAttribute("data-category");

            if (selectedFilter === "all" || selectedFilter === category) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
});

// Reading progress bar
window.addEventListener("scroll", function () {
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / pageHeight) * 100;

    document.getElementById("scrollProgress").style.width = progress + "%";
});

// Highlight the current navigation section
const pageSections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
    let currentSection = "";

    pageSections.forEach(function (section) {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationItems.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});
