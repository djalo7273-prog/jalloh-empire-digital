
"use strict";

const modules = document.querySelectorAll(".module");

const moduleLinks = {
  "BUSINESS CONTROL": "business-control.html",
  "STOCK CONTROL": "stock-control.html",
  "FINANCIAL CONTROL": "financial-control.html",
"ACADEMY CONTROL": "academy-control.html",
"COURSES CONTROL": "courses-control.html"
};

modules.forEach((module) => {
  const title = module.querySelector("h3")?.textContent.trim();

  module.setAttribute("tabindex", "0");
  module.setAttribute("role", "button");
  module.style.cursor = "pointer";

  function openModule() {
    const destination = moduleLinks[title];

    if (destination) {
      window.location.href = destination;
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
