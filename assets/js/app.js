
"use strict";

const modules = document.querySelectorAll(".module");

const moduleLinks = {
  "AI CONTROL": "ai-control.html",
  "BUSINESS CONTROL": "business-control.html",
  "STOCK CONTROL": "stock-control.html",
  "FINANCIAL CONTROL": "financial-control.html",
  "ACADEMY CONTROL": "academy-control.html",
  "COURSES CONTROL": "courses-control.html",
  "PAYMENTS CONTROL": "payments-control.html",
  "REPORTS CONTROL": "reports-control.html",
  "PROJECT CONTROL": "project-control.html",
  "ADMIN CONTROL": "admin-control.html",
  "EXECUTIVE PANEL": "executive-panel.html",
"BACKUP CONTROL": "backup-control.html"
};

modules.forEach((module) => {
  const heading = module.querySelector("h3");

  if (!heading) return;

  const title = heading.textContent
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();

  module.setAttribute("tabindex", "0");
  module.setAttribute("role", "button");
  module.style.cursor = "pointer";

  function openModule() {
    const destination = moduleLinks[title];

    if (destination) {
      window.location.assign(destination);
      return;
    }

    alert(
      title + "\n\n" +
      "Módulo em desenvolvimento.\n\n" +
      "JALLOH EMPIRE DIGITAL"
    );
  }

  module.addEventListener("click", openModule);

  module.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModule();
    }
  });
});

console.log("JALLOH EMPIRE DIGITAL: navegação ativa.");
