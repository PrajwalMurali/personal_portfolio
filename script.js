/* =========================================================
   PRAJWAL MURALI — 3D SCROLL-DRIVEN AVATAR & HUD ENGINE
   ========================================================= */

// 1. Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("myNavMenu");

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("responsive");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("responsive");
        });
    });
}

// 2. Header Scroll State + Top Progress Bar + Active HUD Dot
const navHeader = document.getElementById("header");
const progressBar = document.getElementById("scrollProgressBar");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const hudDots = document.querySelectorAll(".hud-dot");

function updateScrollTelemetry() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (progressBar) {
        progressBar.style.width = `${progress.toFixed(2)}%`;
    }
    if (navHeader) {
        navHeader.classList.toggle("scrolled", scrollY > 40);
    }

    let currentId = "home";
    sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        const height = sec.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
            currentId = sec.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${currentId}`);
    });
    hudDots.forEach((dot) => {
        dot.classList.toggle("active", dot.dataset.section === currentId);
    });
}

window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
updateScrollTelemetry();

// 3. Typing Effect (Data Science & AI Persona)
if (typeof Typed !== "undefined") {
    new Typed(".typedText", {
        strings: [
            "M.Sc Data Science Student",
            "AI & Computer Vision Builder",
            "Data Analytics & ML Enthusiast",
            "Media & Visual Storyteller"
        ],
        loop: true,
        typeSpeed: 65,
        backSpeed: 42,
        backDelay: 1800
    });
}

// 4. Three.js 3D Cyber-Analyst Avatar + Neural Particle Field
(function initThreeScene() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.3, 8.5);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting (Electric Blue + Cyber Cyan)
    const ambientLight = new THREE.AmbientLight(0x60a5fa, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x00d4ff, 2.4, 30);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x2563eb, 2.2, 30);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    // Build Stylized 3D Cyber-Gaming Avatar (Holo-Analyst Bot)
    const avatarGroup = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x0f2557,
        metalness: 0.72,
        roughness: 0.25
    });
    const accentMat = new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x0099ff,
        emissiveIntensity: 0.9,
        metalness: 0.5,
        roughness: 0.2
    });
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    // Head Group (tracks mouse)
    const headGroup = new THREE.Group();
    headGroup.position.y = 1.05;

    const helmet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 1), bodyMat);
    headGroup.add(helmet);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.2, 0.36), visorMat);
    visor.position.set(0, 0.04, 0.38);
    headGroup.add(visor);

    // Halo Antenna Ring
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.025, 12, 48), accentMat);
    halo.rotation.x = Math.PI / 2.2;
    halo.position.y = 0.25;
    headGroup.add(halo);

    avatarGroup.add(headGroup);

    // Torso & Glowing Data Core
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.3, 1.05, 8), bodyMat);
    torso.position.y = 0.05;
    avatarGroup.add(torso);

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
    core.position.set(0, 0.15, 0.38);
    avatarGroup.add(core);

    // Floating Shoulders / Thrusters (Three.js r128 compatible)
    const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.65, 10), bodyMat);
    leftArm.position.set(-0.72, 0.12, 0);
    leftArm.rotation.z = 0.22;
    avatarGroup.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.65, 10), bodyMat);
    rightArm.position.set(0.72, 0.12, 0);
    rightArm.rotation.z = -0.22;
    avatarGroup.add(rightArm);

    // Orbiting Holographic Data Rings around Avatar
    const orbitRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.018, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.65 })
    );
    orbitRing1.rotation.x = 1.1;
    avatarGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.62, 0.014, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.45 })
    );
    orbitRing2.rotation.y = 0.8;
    avatarGroup.add(orbitRing2);

    // Initial Hero Position (right side behind/beside portrait)
    avatarGroup.position.set(3.2, -0.2, -1.2);
    avatarGroup.scale.setScalar(0.95);
    scene.add(avatarGroup);

    // Neural Particle Field
    const particleCount = 420;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
        pPos[i] = (Math.random() - 0.5) * 26;
        pPos[i + 1] = (Math.random() - 0.5) * 18;
        pPos[i + 2] = (Math.random() - 0.5) * 14 - 4;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.065,
        transparent: true,
        opacity: 0.72
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse & Scroll State
    const mouse = { x: 0, y: 0 };
    window.addEventListener("mousemove", (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }, { passive: true });

    // Scroll-Driven Avatar Target Keyframes per Section
    const targetPose = { x: 3.2, y: -0.2, z: -1.2, rotY: -0.35, scale: 0.95 };

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        const poses = {
            home:       { x: 3.2,  y: -0.2, z: -1.2, rotY: -0.35, scale: 0.95 },
            about:      { x: -3.4, y: 0.1,  z: -1.0, rotY: 0.55,  scale: 0.92 },
            experience: { x: 3.4,  y: 0.0,  z: -0.8, rotY: -0.65, scale: 0.96 },
            projects:   { x: -3.1, y: -0.1, z: -0.6, rotY: 0.45,  scale: 1.05 },
            skills:     { x: 3.3,  y: 0.15, z: -1.0, rotY: -0.5,  scale: 0.95 },
            contact:    { x: 0.0,  y: 1.55, z: -2.2, rotY: 0.0,   scale: 0.85 }
        };

        Object.entries(poses).forEach(([id, pose]) => {
            const el = document.getElementById(id);
            if (!el) return;
            ScrollTrigger.create({
                trigger: el,
                start: "top 60%",
                end: "bottom 40%",
                onEnter: () => gsap.to(targetPose, { ...pose, duration: 1.2, ease: "power3.out" }),
                onEnterBack: () => gsap.to(targetPose, { ...pose, duration: 1.2, ease: "power3.out" })
            });
        });

        // Reveal Animations for Cards
        gsap.utils.toArray(".reveal-up").forEach((el) => {
            gsap.from(el, {
                y: 40, opacity: 0, duration: 0.85, ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top 85%", once: true }
            });
        });
        gsap.utils.toArray(".reveal-left").forEach((el) => {
            gsap.from(el, {
                x: -45, opacity: 0, duration: 0.85, ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top 85%", once: true }
            });
        });
        gsap.utils.toArray(".reveal-right").forEach((el) => {
            gsap.from(el, {
                x: 45, opacity: 0, duration: 0.85, ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top 85%", once: true }
            });
        });
    }

    // Animation Loop
    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Smoothly interpolate Avatar toward scroll target
        const isMobile = window.innerWidth < 900;
        const xMult = isMobile ? 0.35 : 1;

        avatarGroup.position.x += (targetPose.x * xMult - avatarGroup.position.x) * 0.06;
        avatarGroup.position.y += (targetPose.y + Math.sin(t * 2.1) * 0.16 - avatarGroup.position.y) * 0.08;
        avatarGroup.position.z += (targetPose.z - avatarGroup.position.z) * 0.06;
        avatarGroup.rotation.y += (targetPose.rotY + mouse.x * 0.25 - avatarGroup.rotation.y) * 0.07;

        const s = targetPose.scale * (isMobile ? 0.72 : 1);
        avatarGroup.scale.setScalar(avatarGroup.scale.x + (s - avatarGroup.scale.x) * 0.06);

        // Head tracks mouse cursor
        headGroup.rotation.y += (mouse.x * 0.45 - headGroup.rotation.y) * 0.1;
        headGroup.rotation.x += (-mouse.y * 0.25 - headGroup.rotation.x) * 0.1;

        // Spin Core & Orbit Rings
        core.rotation.y = t * 1.6;
        core.rotation.x = t * 0.9;
        orbitRing1.rotation.z = t * 0.7;
        orbitRing2.rotation.z = -t * 0.5;
        orbitRing2.rotation.x = Math.sin(t * 0.6) * 0.5;

        // Subtle Arm Hover
        leftArm.position.y = 0.12 + Math.sin(t * 2.5) * 0.06;
        rightArm.position.y = 0.12 - Math.sin(t * 2.5) * 0.06;

        // Drift Particles
        particles.rotation.y = t * 0.03 + mouse.x * 0.05;
        particles.rotation.x = mouse.y * 0.04;

        renderer.render(scene, camera);
    }
    animate();

    // Responsive Resize
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();

// 5. Floating 3D Scroll-Companion Avatar of Prajwal (Moves & Tilts on Scroll + Mouse)
(function initCompanionAvatar() {
    const companion = document.getElementById("prajwal-avatar-3d");
    const rig = document.getElementById("avatar3dRig");
    const speech = document.getElementById("avatarSpeech");
    const modal = document.getElementById("avatarModal");
    const backdrop = document.getElementById("avatarModalBackdrop");
    const backBtn = document.getElementById("avatarBackBtn");
    if (!companion || !rig) return;

    function openAvatarModal() {
        if (!modal) return;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        companion.classList.add("is-hidden");
        if (window.location.hash !== "#avatar-profile") {
            history.pushState({ avatarOpen: true }, "", "#avatar-profile");
        }
    }

    function closeAvatarModal(fromPopState = false) {
        if (!modal || !modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        companion.classList.remove("is-hidden");
        if (!fromPopState && window.location.hash === "#avatar-profile") {
            history.back();
        }
    }

    companion.addEventListener("click", openAvatarModal);
    if (backBtn) backBtn.addEventListener("click", () => closeAvatarModal(false));
    if (backdrop) backdrop.addEventListener("click", () => closeAvatarModal(false));

    document.querySelectorAll(".modal-nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            if (modal) {
                modal.classList.remove("open");
                modal.setAttribute("aria-hidden", "true");
                companion.classList.remove("is-hidden");
            }
        });
    });

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAvatarModal(false);
    });

    window.addEventListener("popstate", () => {
        if (modal && modal.classList.contains("open")) {
            closeAvatarModal(true);
        }
    });

    // Keep floating avatar cleanly above the footer when scrolled to bottom
    const footerEl = document.querySelector("footer");
    function keepAvatarAboveFooter() {
        if (!footerEl) return;
        const baseBottom = window.innerWidth <= 768 ? 10 : 28;
        const rect = footerEl.getBoundingClientRect();
        const overlap = window.innerHeight - rect.top;
        if (overlap > 0) {
            companion.style.bottom = `${baseBottom + overlap + 16}px`;
        } else {
            companion.style.bottom = `${baseBottom}px`;
        }
    }
    window.addEventListener("scroll", keepAvatarAboveFooter, { passive: true });
    window.addEventListener("resize", keepAvatarAboveFooter, { passive: true });
    keepAvatarAboveFooter();

    // 3D mouse & touch tilt on Prajwal's avatar medallion
    function updateTilt(clientX, clientY) {
        const nx = (clientX / window.innerWidth) * 2 - 1;
        const ny = (clientY / window.innerHeight) * 2 - 1;
        rig.style.transform = `rotateY(${nx * 22}deg) rotateX(${-ny * 16}deg)`;
    }
    window.addEventListener("mousemove", (e) => updateTilt(e.clientX, e.clientY), { passive: true });
    window.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
            updateTilt(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        function getMobileLeftX() {
            const w = companion.offsetWidth || 64;
            return -(window.innerWidth - w - 20);
        }

        const sectionMoves = {
            home:       { x: 0,       y: 0,   side: "right", msg: "HI! I'M PRAJWAL" },
            about:      { x: "-72vw", y: -20, side: "left",  msg: "M.SC DATA SCIENCE" },
            experience: { x: 0,       y: -30, side: "right", msg: "EDUNET AI INTERN" },
            projects:   { x: "-72vw", y: -15, side: "left",  msg: "NAMMA RASTE // YOLOv8" },
            skills:     { x: 0,       y: -25, side: "right", msg: "PYTHON • SQL • ML" },
            contact:    { x: "-36vw", y: -10, side: "right", msg: "LET'S CONNECT!" }
        };

        function moveCompanion(cfg) {
            const isSmall = window.innerWidth <= 768;
            const targetX = isSmall ? (cfg.side === "left" ? getMobileLeftX() : 0) : cfg.x;
            const targetY = isSmall ? 0 : cfg.y;
            gsap.to(companion, {
                x: targetX,
                y: targetY,
                duration: 0.9,
                ease: "power3.out"
            });
            if (speech) speech.textContent = cfg.msg;
        }

        Object.entries(sectionMoves).forEach(([id, cfg]) => {
            const el = document.getElementById(id);
            if (!el) return;
            ScrollTrigger.create({
                trigger: el,
                start: "top 55%",
                end: "bottom 45%",
                onEnter: () => moveCompanion(cfg),
                onEnterBack: () => moveCompanion(cfg)
            });
        });

        const imaginisEl = document.getElementById("imaginis-studio");
        if (imaginisEl && speech) {
            ScrollTrigger.create({
                trigger: imaginisEl,
                start: "top 60%",
                end: "bottom 40%",
                onEnter: () => { speech.textContent = "IMAGINIS STUDIOS // 4K"; },
                onEnterBack: () => { speech.textContent = "IMAGINIS STUDIOS // 4K"; },
                onLeaveBack: () => { speech.textContent = sectionMoves.projects.msg; }
            });
        }
    }
})();

// 6. Contact Form Handler (Static-Safe Mailto Dispatch)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const msg = document.getElementById("senderMessage").value.trim();

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
        window.location.href = `mailto:prajwalm2027@gmail.com?subject=${subject}&body=${body}`;

        if (formStatus) {
            formStatus.textContent = "Opening your email client to send to prajwalm2027@gmail.com...";
        }
        contactForm.reset();
    });
}
