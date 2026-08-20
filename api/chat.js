// This runs on Vercel's servers, never in the user's browser.
// It reads your secret API key from an environment variable
// (set in the Vercel dashboard, never in this file) and forwards
// the request to Google's Gemini API, then returns just the reply text.

export default async function handler(req, res) {
  // console.log('KEY CHECK:', process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 'MISSING');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  // ...rest stays the same

  const { system, messages } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Missing messages' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Server is missing GEMINI_API_KEY' });
    return;
  }

  // Gemini uses "model" instead of "assistant" for its own turns,
  // and wraps text in a "parts" array.
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const model = 'gemini-3.6-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  try {
    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        systemInstruction: { parts: [{ text: system || '' }] },
        generationConfig: {
          maxOutputTokens: 1024,
          thinkingConfig: { thinkingLevel: 'low' },
        },
      }),
    });

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      console.error('Gemini API error:', data);
      res.status(geminiRes.status).json({ error: 'Upstream error' });
      return;
    }

    const reply = 
     data.candidates?.[0]?.content?.parts
      ?.filter((p) => !p.thought)
      ?.map((p) => p.text)
      .join('') || '...';

    res.status(200).json({ reply });
  } catch (err) {
    console.error('Chat handler error:', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}


// 'export default async function handler(req, res) {' line: console.log('KEY CHECK:', process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 'MISSING');