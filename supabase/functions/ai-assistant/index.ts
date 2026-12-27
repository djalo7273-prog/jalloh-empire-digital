import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://djalo7273-prog.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
]);

const metricNames = [
  "companiesCount",
  "salesTotal",
  "projectsCount",
  "ongoingProjects",
  "completedProjects",
  "pendingProjects",
  "expenseTotal",
  "studentsCount",
  "paymentsTotal",
  "productsCount",
] as const;

function responseHeaders(origin: string) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
    Vary: "Origin",
  };
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin") ?? "";

  if (!allowedOrigins.has(origin)) {
    return new Response("Origin not allowed", { status: 403 });
  }

  const headers = responseHeaders(origin);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers,
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const openAiApiKey = Deno.env.get("OPENAI_API_KEY");
  const openAiModel = Deno.env.get("OPENAI_MODEL") ?? "gpt-4o-mini";

  if (!supabaseUrl || !supabaseAnonKey || !openAiApiKey) {
    console.error("AI function is missing required server configuration.");
    return new Response(
      JSON.stringify({ error: "O serviço de IA ainda não está configurado." }),
      { status: 503, headers },
    );
  }

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Authentication required" }), {
      status: 401,
      headers,
    });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userData, error: authError } = await supabase.auth.getUser();
  if (authError || !userData.user) {
    return new Response(JSON.stringify({ error: "Invalid session" }), {
      status: 401,
      headers,
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers,
    });
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("message" in body) ||
    typeof body.message !== "string" ||
    !body.message.trim() ||
    body.message.length > 4000
  ) {
    return new Response(
      JSON.stringify({ error: "A pergunta deve ter entre 1 e 4000 caracteres." }),
      { status: 400, headers },
    );
  }

  const historyValue = "history" in body ? body.history : [];
  if (!Array.isArray(historyValue) || historyValue.length > 10) {
    return new Response(
      JSON.stringify({ error: "O histórico da conversa é inválido." }),
      { status: 400, headers },
    );
  }

  const history: Array<{ role: "user" | "assistant"; content: string }> = [];
  for (const entry of historyValue) {
    if (
      !entry ||
      typeof entry !== "object" ||
      !("role" in entry) ||
      (entry.role !== "user" && entry.role !== "assistant") ||
      !("content" in entry) ||
      typeof entry.content !== "string" ||
      !entry.content.trim() ||
      entry.content.length > 4000
    ) {
      return new Response(
        JSON.stringify({ error: "O histórico da conversa contém uma mensagem inválida." }),
        { status: 400, headers },
      );
    }

    history.push({ role: entry.role, content: entry.content.trim() });
  }

  const inputMetrics =
    "metrics" in body && body.metrics && typeof body.metrics === "object"
      ? body.metrics as Record<string, unknown>
      : {};
  const metrics: Record<string, number> = {};

  for (const name of metricNames) {
    const value = inputMetrics[name];
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
      metrics[name] = value;
    }
  }

  let aiResponse: Response;
  try {
    aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openAiApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: openAiModel,
        messages: [
          {
            role: "system",
            content:
              "És o assistente de gestão da JALLOH EMPIRE. Responde em português, " +
              "de forma clara e concisa. Podes conversar e analisar os indicadores " +
              "agregados fornecidos. Usa apenas os dados recebidos, identifica " +
              "incertezas e nunca inventes valores. Os indicadores não incluem dados " +
              "pessoais. Se não houver dados suficientes, pede informação adicional.",
          },
          ...history,
          {
            role: "user",
            content:
              `Indicadores agregados atuais: ${JSON.stringify(metrics)}\n\n` +
              body.message.trim(),
          },
        ],
        max_tokens: 700,
        temperature: 0.3,
      }),
    });
  } catch (error) {
    console.error("OpenAI request failed:", error);
    return new Response(
      JSON.stringify({ error: "Não foi possível contactar o serviço de IA." }),
      { status: 502, headers },
    );
  }

  if (!aiResponse.ok) {
    const details = await aiResponse.text();
    console.error("OpenAI request failed:", aiResponse.status, details);
    return new Response(
      JSON.stringify({ error: "O serviço de IA não conseguiu responder." }),
      { status: 502, headers },
    );
  }

  let result: unknown;
  try {
    result = await aiResponse.json();
  } catch (error) {
    console.error("OpenAI returned invalid JSON:", error);
    return new Response(
      JSON.stringify({ error: "O serviço de IA devolveu uma resposta inválida." }),
      { status: 502, headers },
    );
  }
  const choices =
    result && typeof result === "object" && "choices" in result &&
      Array.isArray(result.choices)
      ? result.choices
      : [];
  const firstChoice = choices[0];
  const message =
    firstChoice && typeof firstChoice === "object" && "message" in firstChoice
      ? firstChoice.message
      : null;
  const answer =
    message && typeof message === "object" && "content" in message
      ? message.content
      : null;
  if (typeof answer !== "string" || !answer.trim()) {
    console.error("OpenAI returned an empty or invalid response.");
    return new Response(
      JSON.stringify({ error: "O serviço de IA devolveu uma resposta inválida." }),
      { status: 502, headers },
    );
  }

  return new Response(JSON.stringify({ answer: answer.trim() }), {
    status: 200,
    headers,
  });
});
