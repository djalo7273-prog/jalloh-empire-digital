# jalloh-empire-digital

## AI Control

The AI assistant runs through the `ai-assistant` Supabase Edge Function. Deploy
it with the Supabase CLI and configure `OPENAI_API_KEY` (and optionally
`OPENAI_MODEL`) in the Supabase project's Edge Function secrets. Do not put an
OpenAI API key in the website or this repository. The function requires a
valid Supabase user session and currently receives only aggregate indicators;
company count comes from Supabase and other indicators come from browser-local
datasets.

## Cloud backup

Apply `supabase/migrations/20261227180000_app_data.sql` in the Supabase project
before using the cloud backup controls. The transfer is a manual snapshot of
local browser data; the existing modules do not yet synchronize each edit to
the cloud automatically.