const courses = [
  { id: "frontend", name: "Frontend Web Development", category: "development", label: "Development", weeks: 8, price: 85000, level: "Beginner", icon: "</>", art: "code", tagline: "BUILD THE WEB", summary: "Build responsive websites with HTML, CSS, JavaScript, and React.", modules: ["HTML structure and accessible pages", "CSS layouts and responsive design", "JavaScript fundamentals and the DOM", "React components and state", "Portfolio website project"] },
  { id: "uiux", name: "UI/UX Design Essentials", category: "design", label: "Design", weeks: 6, price: 75000, level: "Beginner", icon: "âœ³", art: "design", tagline: "DESIGN WITH INTENT", summary: "Turn user needs into intuitive experiences and polished interfaces.", modules: ["Design thinking and user research", "Personas, journeys, and user flows", "Wireframing and prototyping", "Visual design systems", "Usability testing and a case study"] },
  { id: "analytics", name: "Data Analytics with Excel & Power BI", category: "data", label: "Data & business", weeks: 7, price: 80000, level: "Beginner", icon: "â–¥", art: "data", tagline: "MAKE DATA MATTER", summary: "Find the story in data and turn it into clear, confident decisions.", modules: ["Spreadsheet essentials and data cleaning", "Formulas, pivot tables, and charts", "Data storytelling and KPIs", "Power BI dashboards", "Business insights capstone"] },
  { id: "python", name: "Python Programming", category: "development", label: "Development", weeks: 8, price: 85000, level: "Beginner", icon: "Py", art: "python", tagline: "AUTOMATE WHAT'S NEXT", summary: "Learn the foundations of Python and create useful tools of your own.", modules: ["Python setup and core syntax", "Conditions, loops, and functions", "Working with files and data", "Build a useful automation", "Final project and code review"] },
  { id: "branding", name: "Graphic Design & Branding", category: "design", label: "Design", weeks: 5, price: 65000, level: "Beginner", icon: "Aa", art: "brand", tagline: "A BRAND PEOPLE REMEMBER", summary: "Create memorable visual identities with typography, color, and layout.", modules: ["Design fundamentals and composition", "Color, type, and visual hierarchy", "Logo development and brand systems", "Design tools and production", "Brand identity portfolio project"] },
  { id: "marketing", name: "Digital Marketing", category: "business", label: "Business", weeks: 6, price: 70000, level: "Beginner", icon: "â†—", art: "marketing", tagline: "GROW WITH PURPOSE", summary: "Plan campaigns, grow audiences, and understand what drives results.", modules: ["Audience research and positioning", "Content and social strategy", "Search and paid campaign basics", "Analytics and campaign reporting", "Build an integrated campaign plan"] },
  { id: "product-management", name: "Advanced Product Management", category: "business", label: "Business", weeks: 12, price: 180000, level: "Intermediate", icon: "â—ˆ", art: "data", tagline: "LEAD PRODUCTS FORWARD", summary: "Shape product strategy, prioritize roadmaps, and lead cross-functional teams.", modules: ["Product strategy and market research", "Customer discovery and product metrics", "Roadmapping and prioritization", "Go-to-market and stakeholder leadership", "Product strategy capstone"] },
  { id: "product-design", name: "Product Design", category: "design", label: "Design", weeks: 12, price: 160000, level: "Beginner", icon: "âœ³", art: "design", tagline: "DESIGN PRODUCTS PEOPLE LOVE", summary: "Take digital products from early research through prototyping and usability testing.", modules: ["Product discovery and user research", "Information architecture and user flows", "Wireframes and interactive prototypes", "Design systems and accessibility", "End-to-end product design project"] },
  { id: "project-management", name: "Project Management", category: "business", label: "Business", weeks: 12, price: 150000, level: "Beginner", icon: "âœ“", art: "data", tagline: "MAKE GOOD WORK HAPPEN", summary: "Plan projects, manage delivery, and keep teams aligned with clear goals.", modules: ["Project scope and delivery approaches", "Planning timelines, budgets, and resources", "Team communication and collaboration", "Risk, change, and progress tracking", "Plan and present a project"] },
  { id: "fullstack", name: "Full-Stack Web Development", category: "development", label: "Development", weeks: 24, price: 320000, level: "Beginner", icon: "</>", art: "code", tagline: "BUILD FROM FRONT TO BACK", summary: "Build complete web applications across the front end, server, and database.", modules: ["HTML, CSS, JavaScript, and responsive layouts", "Modern front-end development with React", "Server-side programming and API design", "Databases, authentication, and security basics", "Deploy a full-stack portfolio application"] },
  { id: "ai-automation", name: "AI & Automation", category: "data", label: "Data & AI", weeks: 12, price: 170000, level: "Beginner", icon: "âœ³", art: "python", tagline: "PUT SMART TOOLS TO WORK", summary: "Use practical AI tools and automation to streamline everyday work and build useful workflows.", modules: ["AI concepts, prompting, and responsible use", "Workflow mapping and automation basics", "Connect tools with no-code workflows", "Build AI-assisted work processes", "Present an automation project"] },
  { id: "software-engineering", name: "Software Engineering", category: "development", label: "Development", weeks: 24, price: 320000, level: "Beginner", icon: "{ }", art: "code", tagline: "ENGINEER RELIABLE SOFTWARE", summary: "Learn programming foundations, software design, testing, and collaborative development.", modules: ["Programming foundations and problem solving", "Data structures and object-oriented design", "Git, teamwork, and software workflows", "Testing, APIs, and application architecture", "Design and deliver a software project"] },
  { id: "animation", name: "3D & Cartoon Animation", category: "creative", label: "Creative", weeks: 12, price: 190000, level: "Beginner", icon: "â—‰", art: "brand", tagline: "BRING IDEAS TO LIFE", summary: "Learn the foundations of 3D and cartoon animation, from simple shapes to a finished short scene.", modules: ["Animation principles and visual storytelling", "3D space, modeling, and materials", "Character design and simple rigging", "Keyframes, lighting, and scene building", "Create and present a short animation"] },
  { id: "content-creation", name: "Content Creation & Writing", category: "creative", label: "Creative", weeks: 12, price: 130000, level: "Beginner", icon: "Aa", art: "marketing", tagline: "MAKE EVERY WORD COUNT", summary: "Develop clear content ideas, write for digital audiences, and create a portfolio of publish-ready work.", modules: ["Audience, niche, and content strategy", "Writing clear web and social copy", "Storytelling, editing, and content formats", "Content calendars and creation workflows", "Create a sample content portfolio"] },
  { id: "devops", name: "DevOps Engineering", category: "development", label: "Development", weeks: 16, price: 240000, level: "Intermediate", icon: "âŒ˜", art: "python", tagline: "SHIP WITH CONFIDENCE", summary: "Understand the tools and practices teams use to deploy and operate software.", modules: ["Linux, command line, and Git foundations", "CI/CD pipelines and build automation", "Containers with Docker", "Cloud infrastructure and monitoring basics", "Automate and document a deployment workflow"] },
  { id: "cybersecurity", name: "Cybersecurity", category: "development", label: "Development", weeks: 16, price: 230000, level: "Beginner", icon: "âŒ‘", art: "code", tagline: "BUILD A SAFER DIGITAL WORLD", summary: "Learn security fundamentals, defensive practices, and how to assess common risks.", modules: ["Security principles and common threats", "Networks, endpoints, and access control", "Risk assessment and security hygiene", "Monitoring and incident response basics", "Create a practical security improvement plan"] },
  { id: "mobile-app-development", name: "Mobile App Development (iOS & Android)", category: "development", label: "Development", weeks: 24, price: 290000, level: "Intermediate", icon: "APP", art: "code", tagline: "BUILD FOR EVERY SCREEN", summary: "Create mobile apps for iOS and Android, from interface design through testing and release.", modules: ["Mobile UX and app planning", "Build interfaces for iOS and Android", "App data, APIs, and navigation", "Testing, accessibility, and performance", "Build and present a complete mobile app"] },
  { id: "data-science", name: "Data Science", category: "data", label: "Data & AI", weeks: 24, price: 280000, level: "Intermediate", icon: "â–¥", art: "data", tagline: "TURN DATA INTO DISCOVERY", summary: "Work with Python, statistics, and machine learning to investigate real-world questions.", modules: ["Python for data work", "Statistics and exploratory analysis", "Data preparation and visualization", "Machine learning foundations", "Build and present a data science project"] },
];

const categoryNames = { development: "Development", design: "Design", data: "Data & AI", business: "Business", creative: "Creative" };
const courseGrid = document.querySelector(".course-grid");
const categoryBar = document.querySelector(".filter-row");
const searchInput = document.querySelector("#course-search");
const finderInput = document.querySelector("#finder-search");
const categoryFilter = document.querySelector("#finder-category");
const enrollmentChoice = document.querySelector("#course-choice");
const money = amount => amount == null ? "Ask admissions" : `\u20A6${amount.toLocaleString("en-NG")}`;
const duration = weeks => weeks % 4 === 0 ? `${weeks / 4} months` : `${weeks} weeks`;
let activeCategory = "all";

function courseCard(course) {
  return `<article class="course-card" data-id="${course.id}" data-category="${course.category}">
    <div class="course-visual visual-${course.art}"><span class="course-icon">${course.icon}</span><div class="visual-lines"><i></i><i></i><i></i><i></i></div><span class="visual-label">${course.tagline}</span></div>
    <div class="course-content"><div class="course-meta"><span>${course.label.toUpperCase()}</span><span>${duration(course.weeks).toUpperCase()}</span></div>
      <h3>${course.name}</h3><p>${course.summary}</p><div class="course-bottom"><div class="price"><strong>${money(course.price)}</strong>${course.price ? `<del>\u20A6${Math.round(course.price * 1.2).toLocaleString("en-NG")}</del>` : ""}</div><button class="course-link" type="button" data-preview="${course.id}" aria-label="View ${course.name} curriculum">&#8599;</button></div>
      <div class="course-actions"><button class="text-button" type="button" data-preview="${course.id}">View curriculum</button><button class="add-button" type="button" data-add="${course.id}">Apply now</button></div>
    </div></article>`;
}

function buildCatalog() {
  categoryBar.innerHTML = `<button class="filter-chip active" type="button" data-filter="all" aria-pressed="true">All courses</button>${Object.entries(categoryNames).map(([key, name]) => `<button class="filter-chip" type="button" data-filter="${key}" aria-pressed="false">${name}</button>`).join("")}`;
  categoryFilter.insertAdjacentHTML("beforeend", Object.entries(categoryNames).map(([key, name]) => `<option value="${key}">${name}</option>`).join(""));
  document.querySelector("#course-suggestions").innerHTML = courses.map(course => `<option value="${course.name}"></option>`).join("");
  enrollmentChoice.insertAdjacentHTML("beforeend", courses.map(course => `<option value="${course.name}">${course.name}</option>`).join(""));
  courseGrid.innerHTML = courses.map(courseCard).join("");
}

function updateCatalog({ scroll = false } = {}) {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const level = document.querySelector("#level-filter")?.value || "all";
  const length = document.querySelector("#length-filter").value;
  const sort = document.querySelector("#sort-courses").value;
  const visible = courses.filter(course => {
    const matchesCategory = activeCategory === "all" || activeCategory === course.category;
    const matchesSearch = !query || `${course.name} ${course.label} ${course.summary}`.toLocaleLowerCase().includes(query);
    const matchesLength = length === "all" || (length === "short" ? course.weeks <= 12 : length === "medium" ? course.weeks >= 12 && course.weeks <= 24 : course.weeks > 24);
    return matchesCategory && matchesSearch && matchesLength && (level === "all" || level === course.level);
  });
  if (sort === "price-low") visible.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === "price-high") visible.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  if (sort === "duration") visible.sort((a, b) => a.weeks - b.weeks);
  courseGrid.innerHTML = visible.map(courseCard).join("");
  document.querySelector(".results-count").textContent = `${visible.length} ${visible.length === 1 ? "course" : "courses"} to explore`;
  document.querySelector(".empty-state").hidden = visible.length > 0;
  if (scroll) document.querySelector("#courses").scrollIntoView({ behavior: "smooth", block: "start" });
  return visible;
}

function openPreview(course) {
  document.querySelector("#preview-title").textContent = course.name;
  document.querySelector("#preview-summary").textContent = `${course.summary} This ${duration(course.weeks)} ${course.level.toLowerCase()} course includes guided lessons and a practical project.`;
  document.querySelector("#preview-price").textContent = course.price == null ? "Fee confirmed by admissions" : money(course.price);
  document.querySelector("#preview-modules").innerHTML = course.modules.map(module => `<li>${module}</li>`).join("");
  const applyButton = document.querySelector("#preview-add");
  applyButton.dataset.add = course.id;
  applyButton.textContent = "Add course & apply â†’";
  showOverlay(preview);
}

buildCatalog();
updateCatalog();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  navigation.classList.toggle("is-open", open);
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}));

categoryBar.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeCategory = button.dataset.filter;
  categoryBar.querySelectorAll("[data-filter]").forEach(item => {
    const selected = item === button;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  categoryFilter.value = activeCategory;
  updateCatalog();
});
categoryFilter.addEventListener("change", () => {
  activeCategory = categoryFilter.value;
  categoryBar.querySelectorAll("[data-filter]").forEach(item => {
    const selected = item.dataset.filter === activeCategory;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  updateCatalog();
});
searchInput.addEventListener("input", () => updateCatalog());
document.querySelector("#length-filter").addEventListener("change", () => updateCatalog());
document.querySelector("#sort-courses").addEventListener("change", () => updateCatalog());

const preview = document.createElement("div");
preview.className = "overlay";
preview.hidden = true;
preview.innerHTML = `<section class="dialog-panel preview-panel" role="dialog" aria-modal="true" aria-labelledby="preview-title"><button class="close-button" type="button" data-close-preview aria-label="Close course preview">Ã—</button><p class="eyebrow">COURSE CURRICULUM</p><h2 id="preview-title"></h2><p id="preview-summary"></p><h3>What you will cover</h3><ol id="preview-modules"></ol><div class="preview-footer"><strong id="preview-price"></strong><button class="button button-dark" id="preview-add" type="button">Add course &amp; apply â†’</button></div></section>`;
document.body.append(preview);

const cart = document.createElement("div");
cart.className = "overlay cart-overlay";
cart.hidden = true;
cart.innerHTML = `<aside class="dialog-panel cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-heading"><div><p class="eyebrow">YOUR SELECTION</p><h2 id="cart-title">Course cart <span class="cart-count">0</span></h2></div><button class="close-button" type="button" data-close-cart aria-label="Close cart">Ã—</button></div><div class="cart-items"></div><div class="cart-empty"><span>âœ³</span><h3>Your next move starts here.</h3><p>Add a course and it will show up in your cart.</p><button class="button button-dark" type="button" data-close-cart>Explore courses</button></div><div class="cart-summary" hidden><div><span>Estimated tuition</span><strong></strong></div><p>Course fees for new programs and any payment plan will be confirmed by admissions.</p><button class="button button-lime" type="button" data-checkout>Continue to enrollment â†’</button></div></aside>`;
document.body.append(cart);
let cartItems = [];

function renderCart() {
  const counts = document.querySelectorAll(".cart-count");
  counts.forEach(element => { element.textContent = cartItems.length; });
  cart.querySelector(".cart-items").innerHTML = cartItems.map(course => `<article class="cart-item"><div><strong>${course.name}</strong><span>${money(course.price)} Â· ${duration(course.weeks)}</span></div><button type="button" data-remove="${course.id}" aria-label="Remove ${course.name}">Remove</button></article>`).join("");
  cart.querySelector(".cart-empty").hidden = cartItems.length > 0;
  cart.querySelector(".cart-summary").hidden = cartItems.length === 0;
  const pricedItems = cartItems.filter(course => course.price != null);
  const feeUnknown = cartItems.some(course => course.price == null);
  const subtotal = pricedItems.reduce((total, course) => total + course.price, 0);
  cart.querySelector(".cart-summary strong").textContent = `${feeUnknown ? "From " : ""}${money(subtotal)}${feeUnknown ? " + fees to confirm" : ""}`;
}

function showOverlay(element) {
  element.hidden = false;
  document.body.classList.add("overlay-open");
  element.querySelector(".close-button")?.focus();
}
function closeOverlay(element) {
  element.hidden = true;
  if (preview.hidden && cart.hidden) document.body.classList.remove("overlay-open");
}
function addCourse(id) {
  const course = courses.find(item => item.id === id);
  if (course && !cartItems.some(item => item.id === id)) cartItems.push(course);
  renderCart();
  closeOverlay(preview);
  showOverlay(cart);
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const previewButton = event.target.closest("[data-preview]");
  const removeButton = event.target.closest("[data-remove]");
  if (addButton) { addCourse(addButton.dataset.add); return; }
  if (previewButton) {
    const course = courses.find(item => item.id === previewButton.dataset.preview);
    if (course) openPreview(course);
    return;
  }
  if (event.target.closest("[data-open-cart]")) { renderCart(); showOverlay(cart); }
  if (event.target.closest("[data-close-preview]") || event.target === preview) closeOverlay(preview);
  if (event.target.closest("[data-close-cart]") || event.target === cart) closeOverlay(cart);
  if (removeButton) { cartItems = cartItems.filter(course => course.id !== removeButton.dataset.remove); renderCart(); }
  if (event.target.closest("[data-checkout]")) {
    const course = cartItems[0];
    closeOverlay(cart);
    if (course) enrollmentChoice.value = course.name;
    document.querySelector("#enroll").scrollIntoView({ behavior: "smooth" });
    document.querySelector("#full-name").focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeOverlay(preview); closeOverlay(cart); }
});

function findExactCourse(query) {
  const normalized = query.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  return courses.find(course => course.name.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() === normalized) || null;
}

function findCourseMatch(query) {
  const normalized = query.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  if (!normalized) return null;
  const exact = courses.find(course => course.name.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() === normalized);
  if (exact) return exact;
  const matches = courses.filter(course => course.name.toLocaleLowerCase().includes(normalized));
  return matches.length === 1 ? matches[0] : null;
}

let lastAutoOpenedCourse = "";
function openTypedCourse(query) {
  const course = findExactCourse(query);
  if (!course) { lastAutoOpenedCourse = ""; return; }
  if (lastAutoOpenedCourse === course.id) return;
  lastAutoOpenedCourse = course.id;
  searchInput.value = course.name;
  activeCategory = "all";
  categoryFilter.value = "all";
  updateCatalog({ scroll: true });
  openPreview(course);
}
finderInput.addEventListener("input", () => openTypedCourse(finderInput.value));
searchInput.addEventListener("input", () => openTypedCourse(searchInput.value));

document.querySelector("#finder-form").addEventListener("submit", event => {
  event.preventDefault();
  const query = finderInput.value.trim();
  const category = categoryFilter.value;
  if (category !== "all") activeCategory = category;
  categoryBar.querySelectorAll("[data-filter]").forEach(button => {
    const selected = button.dataset.filter === activeCategory;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const course = findCourseMatch(query);
  if (course) {
    activeCategory = "all";
    categoryFilter.value = "all";
    categoryBar.querySelectorAll("[data-filter]").forEach(button => {
      const selected = button.dataset.filter === "all";
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    searchInput.value = course.name;
    updateCatalog({ scroll: true });
    openPreview(course);
    return;
  }
  searchInput.value = query;
  updateCatalog({ scroll: true });
});

document.querySelector("#enroll-form").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  message.textContent = "Thanks for reaching out. The TM-Tech Academy team will be in touch with enrollment details.";
  message.classList.add("success-message");
  event.currentTarget.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
