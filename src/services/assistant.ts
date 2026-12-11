import { supabase } from './supabase'

export async function askAssistant(message: string, skillName?: string): Promise<string> {
  const { data: sessionData } = await supabase.auth.getSession()
  const token = sessionData.session?.access_token

  if (!token) {
    throw new Error('Your session has expired. Please sign in again.')
  }

  const { data, error } = await supabase.functions.invoke<{ reply?: string; error?: string }>(
    'study-assistant',
    {
      body: { message, skillName },
      headers: { Authorization: `Bearer ${token}` },
    },
  )

  if (error) {
    // Errors from the function arrive as a generic message; the function's own text is in the response body.
    throw new Error('The assistant is unavailable right now. Try again shortly.')
  }

  if (!data?.reply) {
    throw new Error(data?.error ?? 'The assistant returned no answer.')
  }

  return data.reply
}