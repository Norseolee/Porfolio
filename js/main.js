/* Reveal */
const reveal = () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
};
addEventListener("scroll", reveal);
reveal();
addEventListener("resize", reveal);

/* Mobile nav */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("navMenu");
menuBtn.onclick = () => {
  menuBtn.setAttribute("aria-expanded", String(nav.classList.toggle("show")));
};

/* Projects modal data */
/* Projects modal data */
const data = {
  laterncomix: {
    title: "Later N’ Comix",
    desc: "A digital publishing and creative marketplace for independent creators and readers. Explore comics, manga, manhwa, and novels, discover artwork and open commissions, and visit creator profiles. Role: Full-Stack Web Developer.",
    tech: ["Digital Publishing", "Creative Marketplace", "Full-Stack Development"],
    live: "https://laterncomix.com/",
    carousel_images: ["image/projects/laterncomix-home.png", "image/projects/laterncomix-marketplace.png", "image/projects/laterncomix-comics.png", "image/projects/laterncomix-profile.png"],
  },
  journey: {
    title: "Journey Trails",
    desc: "A travel and tours website built using HTML and CSS only. Fully responsive and visually focused.",
    tech: ["HTML", "CSS", "Bootstrap"],
    live: "https://norseolee.github.io/Mini_project/",
    code: "https://github.com/Norseolee/Mini_project",
    carousel_images: [
      "image/projects/JourneyTrails_2.png",
      "image/projects/JourneyTrails_4.png",
    ],
  },
  am9: {
    title: "AM9 Commercial Electricity Billing System",
    desc: "A billing system inspired by Meralco, built with Node.js, Express, and MySQL.",
    tech: ["HTML", "CSS", "Node", "Express", "MySQL", "API"],
    live: "https://am9-commercial.onrender.com",
    code: "https://github.com/Norseolee/Am9MeralcoConversion",
    carousel_images: [
      "image/projects/Am9CommercialElectricityBillingSystem.png",
    ],
  },
  hotel: {
    title: "Hotel De Luna",
    desc: "Luxury hotel website built by a team using HTML, CSS, JavaScript, and Laravel.",
    tech: ["HTML", "CSS", "JS", "Laravel"],
    live: "https://hoteldelluna.devorbitstudio.com/",
    code: "#",
    carousel_images: [
      "image/projects/Hotel_Del_Luna_1.png",
      "image/projects/Hotel_Del_Luna_2.png",
      "image/projects/Hotel_Del_Luna_Fullpage_1.jpeg",
      "image/projects/Hotel_Del_Luna_FullPage_2.jpeg",
    ],
  },
  hr: {
    title: "HR Connect",
    desc: "HR management platform using Laravel CRUD operations.",
    tech: ["PHP", "Laravel", "JS", "Bootstrap"],
    live: "https://hr-connect.devorbitstudio.com/",
    code: "#",
    carousel_images: [
      "image/projects/hr_connect.png",
      "image/projects/hr_connect_2.jpg",
      "image/projects/hr_connect_3.jpg",
      "image/projects/hr_connect_4.jpg",
    ],
  },
  devorbit: {
    title: "Dev Orbit Studio",
    desc: "web Developer website using React-Laravel CRUD Operations, Tickets",
    tech: ["react", "Laravel", "ShadCn"],
    live: "https://devorbitstudio.com/",
    code: "#",
    carousel_images: [
      "image/projects/devorbitstudio.jpg",
      "image/projects/devorbitstudio_2.jpg",
      "image/projects/devorbitstudio_3.jpg",
      "image/projects/devorbitstudio_4.jpg",
      "image/projects/devorbitstudio_5.jpg",
      "image/projects/devorbitstudio_6.jpg",
    ],
  },
  rentalmanagerhub: {
    title: "RentalManagerHub",
    desc: `RentalManagerHub is the updated and improved version of the AM9 Commercial Billing System. 
  Originally built for one company, it has now been upgraded into a multi-company rental and property management platform.

  The system helps property owners, landlords, and rental businesses manage tenants, properties, rental billing, electricity billing, payments, reports, audit logs, and member accounts in one centralized system.
`,
    tech: [
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "SaaS",
      "Multi-company System",
    ],
    live: "https://rentalmanagerhub.devorbitstudio.com/member/login",
    code: "#",
    images: [
      "image/projects/RentalManagerHub.png",
      "image/projects/RentalManagerHub_2.png",
      "image/projects/RentalManagerHub_Dashboard.png",
      "image/projects/RentalManagerHub_Electricity.png",
      "image/projects/RentalManagerHub_Member.png",
      "image/projects/RentalManagerHub_myProfile.png",
      "image/projects/RentalManagerHub_Payments.png",
      "image/projects/RentalManagerHub_Properties.png",
      "image/projects/RentalManagerHub_Reports.png",
    ],
  },
};

/* Modal logic */
/* Modal logic */
const modal = document.getElementById("projectModal");
const carouselInner = document.getElementById("carouselInner");
let carouselInstance;
let activeProject;
const closeProject = () => {
  modal.classList.remove("show");
  document.body.style.overflow = "";
  activeProject?.focus({ preventScroll: true });
};

document.querySelectorAll(".project-card").forEach((card) => {
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${data[card.dataset.project].title} project`);
  card.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.click(); } };
  card.onclick = () => {
    activeProject = card;
    const p = data[card.dataset.project];
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalTech").innerHTML = p.tech
      .map((t) => `<span>${t}</span>`)
      .join("");
    document.getElementById("modalLive").href = p.live;
    document.getElementById("modalCode").href = p.code || "#";
    document.getElementById("modalCode").hidden = !p.code || p.code === "#";

    // Populate carousel
    carouselInner.innerHTML = "";
    const images = p.carousel_images || p.images || [];

    images.forEach((src, i) => {
      const div = document.createElement("div");
      div.className = "carousel-item" + (i === 0 ? " active" : "");
      div.innerHTML = `<img src="${src}" class="d-block w-100 rounded" alt="${p.title}" />`;
      carouselInner.appendChild(div);
    });

    // Destroy previous carousel instance if exists
    if (carouselInstance) {
      carouselInstance.dispose();
    }

    // Initialize new carousel instance (no auto-slide)
    const carouselElement = document.getElementById("projectCarousel");
    carouselInstance = new bootstrap.Carousel(carouselElement, {
      interval: false,
      ride: false,
      pause: "hover", // stops on hover
      wrap: true,
    });

    // Show modal
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
    document.querySelector(".close").focus();
  };
});

document.querySelector(".close").onclick = () => {
  closeProject();
};

window.onclick = (e) => {
  if (e.target === modal) closeProject();
};

document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("show")) closeProject(); });

nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { nav.classList.remove("show"); menuBtn.setAttribute("aria-expanded", "false"); }));

modal.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const focusable = [...modal.querySelectorAll("button, a[href]")].filter(el => el.getClientRects().length);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* Creative work: all samples in a keyboard-accessible bento gallery. */
const creativeModal = document.getElementById("creativeModal");
const creativeOpen = document.getElementById("creativeOpen");
const creativeClose = document.getElementById("creativeClose");
const closeCreative = () => {
  creativeModal.classList.remove("show");
  document.body.style.overflow = "";
  creativeOpen.focus({ preventScroll: true });
};
creativeOpen.addEventListener("click", () => {
  creativeModal.classList.add("show");
  document.body.style.overflow = "hidden";
  creativeClose.focus();
});
creativeClose.addEventListener("click", closeCreative);
creativeModal.addEventListener("click", e => { if (e.target === creativeModal) closeCreative(); });
creativeModal.addEventListener("keydown", e => {
  if (e.key === "Escape") closeCreative();
  if (e.key !== "Tab") return;
  const items = [...creativeModal.querySelectorAll("button, a[href]")];
  const first = items[0], last = items.at(-1);
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* Floating navigation and the sliding active-section bubble. */
const header = document.querySelector("header.nav");
const navLinks = [...nav.querySelectorAll("a")];
const bubble = document.createElement("span");
bubble.className = "nav-bubble";
bubble.setAttribute("aria-hidden", "true");
nav.prepend(bubble);
const updateNavigation = () => {
  header.classList.toggle("scrolled", scrollY > 45);
  let active = navLinks[0];
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= innerHeight * .36) active = link;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link === active);
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  bubble.style.width = `${active.offsetWidth}px`;
  bubble.style.height = `${active.offsetHeight}px`;
  bubble.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
};
addEventListener("scroll", updateNavigation, { passive: true });
addEventListener("resize", updateNavigation);
header.addEventListener("transitionend", updateNavigation);
updateNavigation();

/* Lightweight stars and a glowing pointer, paused for reduced motion. */
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(pointer: fine)");
const ring = document.querySelector(".cursor"), pointerDot = document.querySelector(".cursor-dot");
addEventListener("pointermove", e => {
  if (e.pointerType === "touch") return;
  document.body.classList.add("cursor-ready");
  [ring, pointerDot].forEach(el => { el.style.left = `${e.clientX}px`; el.style.top = `${e.clientY}px`; el.classList.add("visible"); });
  ring.classList.toggle("hovering", !!e.target.closest("a,button,input,textarea,[role=button]"));
});
document.documentElement.addEventListener("pointerleave", () => {
  document.body.classList.remove("cursor-ready");
  [ring, pointerDot].forEach(el => el.classList.remove("visible"));
});
motionPreference.addEventListener("change", () => document.body.classList.remove("cursor-ready"));
const starsCanvas = document.getElementById("particles"), starContext = starsCanvas.getContext("2d");
let stars = [], starFrame = null;
let galaxyPaused = false;
const sizeStars = () => {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  starsCanvas.width = innerWidth * ratio; starsCanvas.height = innerHeight * ratio;
  starsCanvas.style.width = `${innerWidth}px`; starsCanvas.style.height = `${innerHeight}px`;
  starContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(240, Math.round(innerWidth / 6)) }, () => ({ x: Math.random()*innerWidth, y: Math.random()*innerHeight, size: Math.random()*1.4+.35, speed: Math.random()*.025+.012, phase: Math.random()*Math.PI*2 }));
};
const drawStars = time => {
  starFrame = null;
  if (galaxyPaused || document.hidden) return;
  starContext.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach((s,i) => {
    const alpha = .25 + (Math.sin(time*.0012+s.phase)+1)*.32;
    const color = i%4 === 0 ? "196,180,255" : i%3 === 0 ? "167,236,217" : "230,242,255";
    const x = (s.x + time*s.speed*.4)%innerWidth;
    const y = (s.y + time*s.speed)%innerHeight;
    starContext.fillStyle = `rgba(${color},${alpha})`;
    starContext.shadowBlur = i%5 === 0 ? 12 : 4;
    starContext.shadowColor = `rgba(${color},.8)`;
    starContext.beginPath(); starContext.arc(x,y,s.size,0,Math.PI*2); starContext.fill();
    if (i%7 === 0) {
      starContext.strokeStyle = `rgba(${color},${alpha*.85})`;
      starContext.lineWidth = .8;
      const ray = s.size*3.5;
      starContext.beginPath();starContext.moveTo(x-ray,y);starContext.lineTo(x+ray,y);starContext.moveTo(x,y-ray);starContext.lineTo(x,y+ray);starContext.stroke();
    }
    starContext.shadowBlur = 0;
  });
  starFrame = requestAnimationFrame(drawStars);
};
const resumeStars = () => { if (starFrame !== null) cancelAnimationFrame(starFrame); starFrame = null; if (!galaxyPaused && !document.hidden) starFrame = requestAnimationFrame(drawStars); };
sizeStars(); resumeStars();
addEventListener("resize", sizeStars);
document.addEventListener("visibilitychange", resumeStars);
const galaxyToggle = document.getElementById("galaxyToggle");
galaxyToggle.addEventListener("click", () => {
  galaxyPaused = !galaxyPaused;
  galaxyToggle.textContent = galaxyPaused ? "Play galaxy" : "Pause galaxy";
  galaxyToggle.setAttribute("aria-pressed", String(galaxyPaused));
  resumeStars();
});

// A stationary glass shell; only the active link bubble moves inside it.
const stationaryShell = document.querySelector(".nav-inner");
const shellSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
shellSvg.classList.add("nav-film");
shellSvg.setAttribute("aria-hidden", "true");
shellSvg.innerHTML = `<defs><linearGradient id="stationaryRim"><stop stop-color="#a7ecd9"/><stop offset=".5" stop-color="#c4b4ff"/><stop offset="1" stop-color="#e3bce9"/></linearGradient></defs><rect class="stationary-glass"/><path class="stationary-glint"/>`;
stationaryShell.prepend(shellSvg);
const sizeShell = () => {
  const w=stationaryShell.clientWidth, h=stationaryShell.clientHeight;
  shellSvg.setAttribute("viewBox",`0 0 ${w} ${h}`);
  const rect=shellSvg.querySelector("rect");
  rect.setAttribute("x","0");rect.setAttribute("y","0");rect.setAttribute("width",w);rect.setAttribute("height",h);rect.setAttribute("rx",h/2);
  shellSvg.querySelector("path").setAttribute("d",`M 8 ${h/2} A ${h/2-8} ${h/2-8} 0 0 1 ${h/2} 8`);
};
new ResizeObserver(sizeShell).observe(stationaryShell);
sizeShell();
// Disable the browser context menu throughout the portfolio.
document.addEventListener("contextmenu", event => event.preventDefault());
