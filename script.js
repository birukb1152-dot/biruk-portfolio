const root = document.documentElement,
  toast = document.getElementById("toast");
let toastTimer;
function notify(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
document.getElementById("theme").addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem(
    "biruk-theme",
    root.classList.contains("dark") ? "dark" : "light",
  );
});
try {
  if (localStorage.getItem("biruk-theme") === "light")
    root.classList.remove("dark");
} catch (e) {}
const menu = document.getElementById("menu"),
  mobile = document.getElementById("mobileNav");
menu.addEventListener("click", () => {
  const isOpen = mobile.classList.toggle("open");

  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

mobile.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobile.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
  });
});
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".project").forEach((card) => {
      card.style.display =
        btn.dataset.filter === "all" ||
        card.dataset.category === btn.dataset.filter
          ? ""
          : "none";
    });
  }),
);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
document.getElementById("year").textContent = new Date().getFullYear();

const caseStudies = {
  moodflix: {
    eyebrow: "01 / Frontend application · React",
    title: "MoodFlix",
    summary:
      "A mood-based movie discovery experience that helps people explore films by how they feel, then narrow results with search and filters.",
    sections: [
      [
        "The problem",
        "Choosing a movie can feel overwhelming when people have no particular title in mind. MoodFlix organizes discovery around moods and familiar browsing controls.",
      ],
      [
        "What I built",
        "Mood selection for Happy, Sad, Hype, Chill, Romantic, Horror, and Animation; movie discovery and search; rating, release-period, and sorting filters; movie detail views with trailers, credits, and similar titles; and a favorites feature stored in the browser.",
      ],
      [
        "Implementation approach",
        "Built as a React application with Vite and Tailwind CSS. Movie information is retrieved from the TMDB API. The browsing experience uses paginated discovery, duplicate prevention, and request cancellation to support continued loading and changing searches.",
      ],
      [
        "Technical learning",
        "Working with a third-party API, managing asynchronous requests, preventing duplicate results, handling loading states, and persisting favorites with localStorage.",
      ],
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "TMDB API",
      "Axios",
      "React Router",
      "localStorage",
    ],
    status: "Completed · Live Demo Available",
    links: [
      ["Live demo", "https://moodflix-ashy-pi.vercel.app/"],
      [
        "GitHub repository",
        "https://github.com/birukb1152-dot/mood-movie-finder",
      ],
    ],
  },

  education: {
    eyebrow: "02 / Frontend · Dashboard",
    title: "Education Admin Dashboard",
    summary:
      "A responsive education administration dashboard designed to organize academic and administrative information through an intuitive interface and visual data presentation.",

    sections: [
      [
        "Project goal",
        "Create a centralized dashboard where education-related information can be accessed and reviewed through structured navigation, summary views, and organized data presentation.",
      ],
      [
        "Interface and features",
        "A React-based dashboard featuring responsive layouts, a dark visual theme, reusable interface components, and interactive charts for presenting academic and administrative data.",
      ],
      [
        "Implementation approach",
        "Built with React and Vite, styled using Tailwind CSS, and integrated with Recharts for data visualization. The application is deployed as a static website through GitHub Pages.",
      ],
      [
        "Technical learning",
        "Developing component-based interfaces, designing responsive dashboard layouts, integrating data visualization libraries, and deploying frontend applications using GitHub Pages.",
      ],
    ],

    stack: ["React", "Vite", "Tailwind CSS", "Recharts", "GitHub Pages"],

    status: "Completed · Live demo available",

    links: [
      [
        "Live demo",
        "https://birukb1152-dot.github.io/education_admin_dashboard/",
      ],
      [
        "GitHub repository",
        "https://github.com/birukb1152-dot/education_admin_dashboard",
      ],
    ],
  },

  garage: {
    eyebrow: "03 / Full-stack · Business application",
    title: "Abe Garage",
    summary:
      "A database-driven web application designed to organize automotive garage operations and make workshop information easier to manage.",

    sections: [
      [
        "Project goal",
        "Develop a centralized garage-management application that helps organize workshop information and supports more efficient day-to-day operations.",
      ],
      [
        "Project focus",
        "Application architecture, relational database design, structured data management, and translating real-world garage workflows into a practical software solution.",
      ],
      [
        "Implementation approach",
        "The application uses MySQL for relational data storage and Prisma as the ORM for database access and management. The project focuses on organizing application logic and maintaining a structured connection between the application and its database.",
      ],
      [
        "Technical learning",
        "Gaining practical experience in database-driven application development, relational data modeling, ORM integration, backend architecture, and translating business requirements into software.",
      ],
    ],

    stack: ["MySQL", "Prisma", "Web application"],

    status: "Repository available · Development project",

    links: [
      [
        "GitHub repository",
        "https://github.com/birukb1152-dot/Abe_Garage_project",
      ],
    ],
  },

  ulmis: {
    eyebrow: "04 / Full-stack · Public service application",
    title: "ULMIS — Urban Land Management Information System",
    summary:
      "A full-stack platform designed to modernize urban land administration, citizen services, and infrastructure reporting through centralized digital workflows.",
    sections: [
      [
        "Project goal",
        "Develop a centralized information system that helps citizens access urban land-related services and enables municipal officers to manage administrative processes more efficiently.",
      ],
      [
        "Project focus",
        "Citizen service workflows, land allocation requests, infrastructure issue reporting, role-based dashboards, and administrative management.",
      ],
      [
        "Implementation approach",
        "A React-based frontend communicates with a Node.js and Express.js backend, while MongoDB and Mongoose support data storage. JWT authentication and role-based authorization organize access to system functionality.",
      ],
      [
        "Technical learning",
        "Building full-stack applications, designing REST APIs, managing database models, implementing authentication and authorization, and translating public-service workflows into software.",
      ],
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    status: "In development · Repository available",
    links: [["GitHub repository", "https://github.com/birukb1152-dot/ULMIS"]],
  },

  onecard: {
    eyebrow: "05 / University project · Campus technology",
    title: "One Card System",
    summary:
      "A QR-based campus identity and access concept for Kombolcha University, designed to connect student identification with access to essential campus services.",

    sections: [
      [
        "The problem",
        "Campus services need a reliable way to identify eligible students and validate access. Manual verification can make service delivery less efficient and harder to manage.",
      ],
      [
        "Proposed solution",
        "A QR-based campus card workflow that connects student identity verification with access to university services, including the campus meal service. The concept supports free meal access rather than payment processing.",
      ],
      [
        "Technology direction",
        "The proposed system combines a React frontend with a Node.js and MongoDB backend, using QR-code functionality to support student identification and service-access verification.",
      ],
      [
        "Technical learning",
        "Exploring QR-code generation and scanning, digital identity management, frontend-backend integration, and designing technology-supported campus service workflows.",
      ],
    ],

    stack: ["React", "Node.js", "MongoDB", "QR Code"],

    status: "University project · Concept and development",

    links: [],
  },

  smartbus: {
    eyebrow: "06 / Full-stack · In development",
    title: "Smart Bus Booking & Dispatch",
    summary:
      "A PHP and MySQL web application being developed to organize bus ticket booking, vehicle dispatch, and transport operations through role-based workflows.",

    sections: [
      [
        "The problem",
        "Bus transport operations involve multiple responsibilities, including passenger booking, cash collection, vehicle dispatch, and administration. Managing these activities separately can make coordination and information management difficult.",
      ],
      [
        "Current implementation focus",
        "Developing role-based access and dedicated dashboards for administrators, transport officers, cashiers, dispatchers, drivers, and passengers. Authentication, session management, dashboard routing, and authorization are active parts of the implementation.",
      ],
      [
        "Implementation approach",
        "Built locally using PHP and MySQL with an MVC-style application structure. Development includes reusable authentication helpers, role-based authorization middleware, database integration, and testing individual application workflows.",
      ],
      [
        "Next development work",
        "Continue implementing and validating passenger booking, payment handling, vehicle dispatch, and operational workflows. Strengthen authorization testing and complete end-to-end testing before presenting the system as a finished product.",
      ],
    ],

    stack: [
      "PHP",
      "MySQL",
      "MVC Architecture",
      "Sessions",
      "Role-based Access",
    ],

    status: "In development · Local application",

    links: [],
  },
};
const caseModal = document.getElementById("caseModal"),
  caseClose = document.getElementById("caseClose");
function closeCase() {
  caseModal.classList.remove("open");
  caseModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-study]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const item = caseStudies[btn.dataset.study];
    if (!item) return;
    document.getElementById("caseEyebrow").textContent = item.eyebrow;
    document.getElementById("caseTitle").textContent = item.title;
    document.getElementById("caseSummary").textContent = item.summary;
    document.getElementById("caseGrid").innerHTML =
      item.sections
        .map(
          ([heading, body]) =>
            `<article class="case-panel"><h4>${heading}</h4><p>${body}</p></article>`,
        )
        .join("") +
      `<article class="case-panel"><h4>Technology stack</h4><div class="case-stack">${item.stack.map((x) => `<span>${x}</span>`).join("")}</div></article>`;
    document.getElementById("caseStatus").textContent = item.status;
    document.getElementById("caseFooter").innerHTML = item.links
      .map(
        ([label, url]) =>
          `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`,
      )
      .join("");
    caseModal.classList.add("open");
    caseModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    caseClose.focus();
  }),
);
caseClose.addEventListener("click", closeCase);
caseModal.addEventListener("click", (e) => {
  if (e.target === caseModal) closeCase();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && caseModal.classList.contains("open")) closeCase();
});

const contactForm = document.getElementById("contactForm");
const submitButton = document.getElementById("submitButton");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!contactForm.reportValidity()) return;

  // Prevent duplicate submissions.
  if (submitButton.disabled) return;

  // Honeypot spam protection.
  const honeypot = contactForm.querySelector('[name="_gotcha"]');
  if (honeypot.value.trim() !== "") {
    contactForm.reset();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  formStatus.textContent = "Please wait while your message is being sent.";
  formStatus.className = "form-status";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      let errorMessage = "Unable to send your message. Please try again.";

      try {
        const result = await response.json();

        if (result.errors?.length) {
          errorMessage = result.errors.map((error) => error.message).join(" ");
        }
      } catch (error) {
        // Use the default error message.
      }

      throw new Error(errorMessage);
    }

    contactForm.reset();
    formStatus.textContent =
      "Your message was sent successfully! Thank you for contacting me.";
    formStatus.className = "form-status success";
  } catch (error) {
    formStatus.textContent =
      error.message || "Something went wrong. Please try again.";
    formStatus.className = "form-status error";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send message ↗";
  }
});

const capCards = document.querySelectorAll("[data-cap-card]");

capCards.forEach((card) => {
  card.addEventListener("pointerenter", () => {
    capCards.forEach((item) => item.classList.remove("is-featured"));
    card.classList.add("is-featured");
  });
});

// =========================================
// ACTIVE NAVBAR LINK & SCROLL DEPTH
// =========================================
const siteHeader = document.querySelector("header");
const navAnchors = Array.from(
  document.querySelectorAll('.navlinks a[href^="#"], .mobile-nav a[href^="#"]'),
);
const observedSections = navAnchors
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActiveNav(hash) {
  navAnchors.forEach((a) => {
    const match = a.getAttribute("href") === hash;
    a.classList.toggle("active", match);
    if (match) {
      a.setAttribute("aria-current", "page");
    } else {
      a.removeAttribute("aria-current");
    }
  });
}

// 1. Highlight immediately on click
navAnchors.forEach((a) => {
  a.addEventListener("click", () => {
    setActiveNav(a.getAttribute("href"));
  });
});

// 2. Sync active link with section in viewport
let ticking = false;
function updateActiveFromScroll() {
  ticking = false;

  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  }

  // Near the bottom of the page, lock onto the last section (e.g. #contact)
  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 40;
  if (nearBottom && observedSections.length) {
    setActiveNav(`#${observedSections[observedSections.length - 1].id}`);
    return;
  }

  const offset = (siteHeader ? siteHeader.offsetHeight : 76) + 120;
  let currentId = "";

  for (const sec of observedSections) {
    const top = sec.getBoundingClientRect().top;
    if (top <= offset) {
      currentId = sec.id;
    }
  }

  if (currentId) {
    setActiveNav(`#${currentId}`);
  } else {
    navAnchors.forEach((a) => {
      a.classList.remove("active");
      a.removeAttribute("aria-current");
    });
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActiveFromScroll);
    }
  },
  { passive: true },
);

// Initial state on load / hash navigation
if (window.location.hash) {
  setActiveNav(window.location.hash);
}
updateActiveFromScroll();
