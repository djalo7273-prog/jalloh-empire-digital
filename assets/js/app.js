
const modules = document.querySelectorAll(".module");

modules.forEach((module) => {
  const title = module.querySelector("h3")?.textContent.trim();

  module.setAttribute("tabindex", "0");
  module.setAttribute("role", "button");
  module.style.cursor = "pointer";

  function openModule() {
  if (title === "BUSINESS CONTROL") {
  window.location.href = "business-control.html";
  return;
}

if (title === "STOCK CONTROL") {
  window.location.href = "stock-control.html";
  return;
}
    

    alert(
      `${title}\n\n` +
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
