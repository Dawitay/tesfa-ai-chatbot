# Tesfa

A warm, multilingual (English / Amharic / Tigrinya / Afaan Oromo) supportive
chat companion for Ethiopian youth, with a built-in crisis-safety net and
local support resources.

## Files

- `index.html` — the entire frontend (UI, styling, chat logic, translations).
- `api/chat.js` — a Vercel serverless function that talks to Google's Gemini
  API. Your API key lives here as an environment variable only, never in
  the code, so it's safe even in a public repo.
- `vercel.json` — Vercel config for the serverless function.

## Deploy to Vercel

1. Push this whole folder to a new GitHub repo.
2. Get a free key at [aistudio.google.com](https://aistudio.google.com)
   ("Get API key" → "Create API key").
3. Go to [vercel.com](https://vercel.com), sign in with GitHub, "Add New
   Project", import this repo.
4. In the import screen's Environment Variables section, add:
   - Name: `GEMINI_API_KEY`
   - Value: your Gemini key
5. Click Deploy.
6. Open your `.vercel.app` URL and send a test message.

## Before real users see this

- Have a fluent Amharic/Tigrinya/Afaan Oromo speaker review the
  translations, especially the crisis-safety message — they were
  AI-generated and are marked as not yet verified in the code.
- Double-check the support resources in the sidebar (phone numbers,
  organization names) are current and correct.
- Gemini's free tier has low rate limits (a handful of requests per
  minute) and may use inputs to improve Google's models — fine for a
  demo, worth revisiting before wider release.
