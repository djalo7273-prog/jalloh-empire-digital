"use strict";

(function () {
  const protectedPages = new Set([
    "academy-control.html",
    "admin-control.html",
    "backup-control.html",
    "courses-control.html",
    "executive-panel.html",
    "financial-control.html",
    "payments-control.html",
    "project-control.html",
    "reports-control.html",
    "stock-control.html"
  ]);
  const pageName = window.location.pathname.split("/").pop();

  if (!protectedPages.has(pageName)) return;

  document.body.hidden = true;
  let finished = false;

  function showConnectionError(message) {
    if (finished) return;
    finished = true;
    document.body.hidden = false;
    document.body.replaceChildren();

    const main = document.createElement("main");
    const heading = document.createElement("h1");
    heading.textContent = "Não foi possível verificar o acesso";
    const detail = document.createElement("p");
    detail.textContent = message;
    const retry = document.createElement("a");
    retry.href = window.location.href;
    retry.textContent = "Tentar novamente";

    main.append(heading, detail, retry);
    document.body.appendChild(main);
  }

  async function checkSession() {
    if (finished) return;
    if (!window.jallohSupabase) return;

    try {
      const {data, error} = await window.jallohSupabase.auth.getSession();
      if (error) throw error;
      if (!data.session) {
        const next = pageName;
        window.location.replace(
          "business-control.html?next=" + encodeURIComponent(next)
        );
        return;
      }

      finished = true;
      document.body.hidden = false;
    } catch (error) {
      showConnectionError("Erro ao verificar a sessão: " + error.message);
    }
  }

  window.addEventListener("jalloh-supabase-ready", checkSession, {once:true});
  window.setTimeout(() => {
    if (!window.jallohSupabase) {
      showConnectionError("A ligação ao Supabase não respondeu. Verifica a ligação e tenta novamente.");
    }
  }, 12000);
  checkSession();
})();
