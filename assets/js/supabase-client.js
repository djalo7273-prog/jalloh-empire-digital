"use strict";

(function () {
  https://umulnresxgbhgsayptto.supabase.co/rest/v1/";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1m7nb_MtYMu1NCEd6A4uVA_g5By0-6u";

  if (
    SUPABASE_URL === "COLOCAR_PROJECT_URL" ||
    SUPABASE_PUBLISHABLE_KEY === "COLOCAR_PUBLISHABLE_KEY"
  ) {
    console.warn("Falta configurar as credenciais públicas do Supabase.");
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = function () {
    window.jallohSupabase = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY
    );

    console.log("JALLOH EMPIRE: cliente Supabase preparado.");
  };

  script.onerror = function () {
    console.error("Não foi possível carregar o Supabase.");
  };

  document.head.appendChild(script);
})();
