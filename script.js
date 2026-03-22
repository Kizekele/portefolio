// Initialisation des animations
AOS.init({ duration: 1000, once: true });

// Effet Typewriter (Écriture automatique)
const textElement = document.querySelector(".typewriter");
const words = ["Développeur Flutter", "Spécialiste Réseaux", "Certifié CCNA", "Créateur d'AlertKuluna"];
let wordIndex = 0, charIndex = 0;

function type() {
    if (charIndex < words[wordIndex].length) {
        textElement.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    }
}
type();

// Liste des projets
const myProjects = [
    { title: "Chat Offline P2P", tech: "Flutter / Bluetooth", desc: "Communication de proximité sans internet." },
    { title: "Dashboard SQL", tech: "Python / SQL", desc: "Analyse et visualisation de données sécurisées." },
    { title: "Network Monitor", tech: "Cisco / Packet Tracer", desc: "Simulation d'une infrastructure réseau sécurisée." }
];

const projectList = document.getElementById("project-list");
myProjects.forEach(p => {
    projectList.innerHTML += `
        <div class="project-card" data-aos="fade-up">
            <span style="color:var(--primary-color); font-size:0.7rem; font-weight:bold">${p.tech}</span>
            <h3 style="margin: 10px 0;">${p.title}</h3>
            <p style="font-size: 0.9rem; opacity: 0.8;">${p.desc}</p>
        </div>
    `;
});

// Mode Sombre
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
    const body = document.body;
    const isDark = body.getAttribute("data-theme") === "dark";
    body.setAttribute("data-theme", isDark ? "light" : "dark");
    themeBtn.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});