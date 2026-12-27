"use strict";
const diagnostico = document.getElementById("diagnostico");
if (diagnostico) diagnostico.textContent = "JavaScript carregado!";
(function () {
  const SUPABASE_URL =
    "https://umulnresxgbhgsayptto.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_1m7nb_MtYMu1NCEd6A4uVA_g5By0-6u";

  window.JALLOH_SUPABASE_URL = SUPABASE_URL;
  window.JALLOH_SUPABASE_PUBLISHABLE_KEY = SUPABASE_PUBLISHABLE_KEY;

  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    console.error("Configuração do Supabase incompleta.");
    return;
  }

  if (window.jallohSupabase) {
    console.log("Supabase já está ligado.");
    return;
  }

  const script = document.createElement("script");

  script.src =
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

  script.onload = function () {
    window.jallohSupabase =
      window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
      );

    console.log(
      "JALLOH EMPIRE DIGITAL: Supabase preparado."
    );

    window.dispatchEvent(
      new Event("jalloh-supabase-ready")
    );
  };

  script.onerror = function () {
    console.error(
      "Erro ao carregar a biblioteca Supabase."
    );
  };

  document.head.appendChild(script);
})();
