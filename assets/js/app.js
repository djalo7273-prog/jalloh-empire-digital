
const modules = document.querySelectorAll(".module");

modules.forEach((module) => {
  const title = module.querySelector("h3")?.textContent.trim();

  module.setAttribute("tabindex", "0");
  module.setAttribute("role", "button");
  module.setAttribute("aria-label", `Abrir ${title}`);
  module.style.cursor = "pointer";

  function openModule() {
    alert(
      `${title}\n\n` +
      "Módulo em desenvolvimento.\n\n" +
      "A sua função será integrada nas próximas etapas do JALLOH EMPIRE DIGITAL."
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

console.log("JALLOH EMPIRE DIGITAL: módulos preparados.");
