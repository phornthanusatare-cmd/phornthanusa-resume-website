const progress = document.getElementById("scrollProgress");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const projectData = {
  asset: {
    eyebrow: "01 / ASSET LIFECYCLE",
    title: "Asset Management",
    description: "QA experience validating enterprise asset lifecycle workflows across registration, transfers, and inventory counting.",
    points: ["Validated registration and asset data workflows.", "Tested inter-location transfer and status transitions.", "Checked inventory counting reconciliation and SQL data consistency."]
  },
  maintenance: {
    eyebrow: "02 / SERVICE OPERATIONS",
    title: "Maintenance & Work Order Management",
    description: "Testing maintenance processes and their connected work order workflows.",
    points: ["Tested maintenance scheduling and work order creation.", "Validated task assignment, status tracking, and resource logging.", "Reviewed cross-module impacts."]
  },
  technician: {
    eyebrow: "03 / FIELD SERVICE",
    title: "External Technician Management",
    description: "QA coverage for third-party technician workflows connected to internal maintenance records.",
    points: ["Verified technician onboarding and job assignment permissions.", "Tested progress updates.", "Checked API synchronization with internal maintenance records."]
  },
  approval: {
    eyebrow: "04 / BUSINESS WORKFLOW",
    title: "Approval & Notification Workflows",
    description: "Testing rule-driven approval and notification behavior across web UI and backend APIs.",
    points: ["Tested multi-tier approval hierarchies.", "Validated conditional routing rules and status triggers.", "Checked automated notifications across UI and backend APIs."]
  }
};

const detail = document.getElementById("projectDetail");
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const data = projectData[card.dataset.project];
    document.getElementById("detailEyebrow").textContent = data.eyebrow;
    document.getElementById("detailTitle").textContent = data.title;
    document.getElementById("detailDescription").textContent = data.description;
    const list = document.getElementById("detailPoints");
    list.replaceChildren(...data.points.map(point => {
      const li = document.createElement("li");
      li.textContent = point;
      return li;
    }));
    detail.classList.add("open");
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
document.getElementById("detailClose").addEventListener("click", () => detail.classList.remove("open"));
