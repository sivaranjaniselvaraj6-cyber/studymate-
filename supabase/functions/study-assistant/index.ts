import { createClient } from 'npm:@supabase/supabase-js@2'

const GEMINI_MODEL = 'gemini-3.5-flash-lite'
const MAX_MESSAGE_LENGTH = 2000

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req) => {
  // Browsers send this preflight request before the real POST.
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  // 1. Verify the signed-in user from the token the app sends.
  const authHeader = req.headers.get('Authorization')
  if (!authHeader) {
    return json({ error: 'Not signed in' }, 401)
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: authHeader } } },
  )

  const { data: userData, error: userError } = await supabase.auth.getUser()
  if (userError || !userData.user) {
    return json({ error: 'Session expired. Please sign in again.' }, 401)
  }

  // 2. Read and validate the request from the app.
  let body: { message?: unknown; skillName?: unknown }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid request body' }, 400)
  }

  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const skillName = typeof body.skillName === 'string' ? body.skillName.trim() : ''

  if (message.length === 0) {
    return json({ error: 'Please enter a question.' }, 400)
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return json({ error: `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.` }, 400)
  }

  // 3. Read the API key from Supabase Secrets. It never reaches the browser.
  const apiKey = Deno.env.get('GEMINI_API_KEY')
  if (!apiKey) {
    return json({ error: 'The assistant is not configured yet.' }, 500)
  }

  const systemInstruction =
    'You are a study assistant for StudyMate, a student learning app. ' +
    'Give clear, structured explanations. Keep answers focused and practical. ' +
    (skillName ? `The student is studying: ${skillName}.` : '')

  // 4. Call Gemini. The key goes in a header, not the URL, so it doesn't end up in logs.
  const geminiResponse = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: message }] }],
      }),
    },
  )

  if (!geminiResponse.ok) {
    console.error('Gemini error', geminiResponse.status, await geminiResponse.text())
    return json({ error: 'The assistant is unavailable right now. Try again shortly.' }, 502)
  }

  const result = await geminiResponse.json()
  const reply = result?.candidates?.[0]?.content?.parts?.[0]?.text

  if (typeof reply !== 'string' || reply.length === 0) {
    return json({ error: 'The assistant returned no answer. Try rephrasing.' }, 502)
  }

  // 5. Return only the answer. The raw Gemini response stays on the server.
  return json({ reply })
})