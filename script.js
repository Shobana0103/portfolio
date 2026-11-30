// Initialize AOS (Animate On Scroll)
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 750,
            once: true,
            offset: 60
        });
    }

    // Dynamic Footer Year
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    initTypingEffect();
    initThemeToggle();
    initMobileMenu();
    initContactForm();
});

// =========================================
// 1. Dynamic Hero Typing Effect
// =========================================
function initTypingEffect() {
    const typingEl = document.getElementById("typing-text");
    if (!typingEl) return;

    const roles = [
        "B.E. Computer Science Student",
        "District-Level Tamil Orator",
        "Generative AI Enthusiast",
        "Creative Visual Designer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typingEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentRole.length) {
            delay = 1600;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 350;
        }

        setTimeout(typeLoop, delay);
    }

    typeLoop();
}

// =========================================
// 2. Dark / Light Theme Switcher
// =========================================
function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    if (!toggleBtn || !themeIcon) return;

    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }

    toggleBtn.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-theme");
        if (isLight) {
            themeIcon.classList.replace("fa-sun", "fa-moon");
            localStorage.setItem("portfolio-theme", "light");
        } else {
            themeIcon.classList.replace("fa-moon", "fa-sun");
            localStorage.setItem("portfolio-theme", "dark");
        }
    });
}

// =========================================
// 3. Mobile Navigation Menu
// =========================================
function initMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}

// =========================================
// 4. Interactive Project Case Study Modal
// =========================================
const projectData = {
    "green-energy": {
        category: "Hardware + Bio-Tech Prototype",
        title: "Secret Green Energy Revealed (P-MFC)",
        description:
            "Developed collaboratively with Team Bio Watt 5 during first-year engineering at KPRIET. The working model demonstrates sustainable bio-electricity generation from living plant root exudates and soil microbes.",
        highlights: [
            "Utilized zinc and copper electrodes embedded in a living plant-soil cell to capture electron flow.",
            "Demonstrated sustainable low-power energy harvesting for rural and indoor sensor applications.",
            "Authored technical documentation and presented the working prototype to faculty evaluators."
        ],
        tags: ["Plant-Microbial Fuel Cell", "Sustainable Energy", "Team Bio Watt 5", "Working Prototype"]
    },
    "cybersecurity": {
        category: "Security & Digital Safety",
        title: "Cybersecurity & Digital Resilience",
        description:
            "A comprehensive seminar and visual guide created with teammates Sowmiya and Nethra to raise awareness about everyday digital vulnerabilities and mobile/laptop security.",
        highlights: [
            "Covered social engineering defense, strong authentication hygiene, and lock-screen power-off security.",
            "Designed structured visual slides translating complex security protocols into actionable student checklists.",
            "Delivered a collaborative peer presentation emphasizing digital resilience."
        ],
        tags: ["Cyber Hygiene", "Device Security", "Visual Communication", "Team Presentation"]
    },
    "civic-tech": {
        category: "Design Thinking & Civic Tech",
        title: "Civic Transparency & Smart Transit Systems",
        description:
            "Applied the 10g, 100g, and 1000g scalable design-thinking methodology to formulate problem statements around public service transparency and campus mobility.",
        highlights: [
            "Analyzed rural governance transparency workflows inspired by the Meri Panchayat portal.",
            "Mapped real-time campus navigation and public bus route tracking concepts.",
            "Structured iterative user-centered problem definitions and low-friction digital interfaces."
        ],
        tags: ["Design Thinking", "Civic Accountability", "Smart Transit", "Problem Formulation"]
    }
};

function openProjectModal(projectId) {
    const data = projectData[projectId];
    const modal = document.getElementById("project-modal");
    if (!data || !modal) return;

    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-description").textContent = data.description;

    const listEl = document.getElementById("modal-list");
    listEl.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");

    const tagsEl = document.getElementById("modal-tags");
    tagsEl.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("modal-close-btn")?.addEventListener("click", closeProjectModal);
document.getElementById("project-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") {
        closeProjectModal();
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeProjectModal();
    }
});

// =========================================
// 5. Copy Email & Contact Form Preview
// =========================================
function initContactForm() {
    const copyBtn = document.getElementById("copy-email-btn");
    const emailText = document.getElementById("email-text");
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    if (copyBtn && emailText) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(emailText.textContent.trim());
                copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
                }, 2000);
            } catch {
                copyBtn.textContent = "Copied";
            }
        });
    }

    if (form && feedback) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("sender-name").value.trim();
            feedback.textContent = `Thank you, ${name}! Your message preview has been prepared.`;
            form.reset();
        });
    }
}