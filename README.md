# StudyMate

StudyMate is an AI-powered study management app. It helps students organise skills into subtopics, plan study tasks, track focused study sessions, review their progress, and ask an AI study assistant for help.

**Live:** deployed on Vercel

## Features

- **Accounts:** sign up with email confirmation, sign in, and protected pages
- **Skills and subtopics:** create skills, break them into subtopics, and track progress automatically
- **Focus timer:** time study sessions against a skill and subtopic, or as general study, with pause and resume
- **Study planner:** plan tasks by date and priority, and mark them done
- **Progress analytics:** hours per day, hours per skill, and task completion
- **Study history:** a timeline of sessions and completed tasks, filterable by skill
- **Settings:** a daily study goal and sign out
- **AI study assistant:** answers questions through a Supabase Edge Function, with the Gemini key kept on the server

## Tech Stack

- React, TypeScript, Vite
- Tailwind CSS
- React Router
- Supabase (Auth, PostgreSQL with row-level security, Edge Functions)
- Google Gemini API
- Vercel

## Running Locally

1. Clone the repository and run `npm install`.
2. Create a `.env.local` file with:

   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Start the app with `npm run dev`.

The Gemini API key is stored as a Supabase secret, not in the project.

## Security

- Every table uses row-level security, so users can only read and change their own data.
- API keys are never sent to the browser.
- Edge Functions verify the signed-in user before calling the AI.
