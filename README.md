# Smart Bookmarks

A private, real-time bookmark manager built with Next.js, Supabase, and Tailwind CSS.

## Live URL
https://smart-bookmarks-two-brown.vercel.app

## GitHub
https://github.com/sanjayn2102/smart-bookmarks

---

## Tech Stack
- **Next.js 16** (App Router)
- **Supabase** (Auth, PostgreSQL Database, Realtime)
- **Tailwind CSS** + inline styles for animations
- **Vercel** (deployment)

---

## Features
- Google OAuth login (no email/password)
- Add bookmarks with title + URL
- Private bookmarks per user (Row Level Security)
- Real-time sync across tabs (Supabase Realtime)
- Delete your own bookmarks

---

## Problems I Ran Into & How I Solved Them

### Problem 1 — The Async Cookies Breaking Auth

**The Problem:**
When I set up Supabase authentication with Next.js, the entire app crashed with:
```
cookieStore.getAll is not a function
```
Every page that required authentication was broken.

**Why it happened:**
Next.js 15 made `cookies()` an asynchronous function as part of their move toward fully async server components. But the official Supabase SSR documentation still showed the old synchronous pattern. So following the official docs broke the app.

**How I solved it:**
I read the Next.js 15 migration docs, understood that `cookies()` now returns a Promise, and refactored `createClient()` to be async:
```ts
// Before (broken)
const cookieStore = cookies();

// After (fixed)
const cookieStore = await cookies();
```
Then updated every server component that called `createClient()` to also use `await`. This taught me that official library docs can lag behind framework updates — always check the framework's own changelog.

---

### Problem 2 — Real-time Duplicate Bookmarks

**The Problem:**
When a user added a bookmark, it appeared **twice** in the list immediately.

**Why it happened:**
I had two sources updating the UI simultaneously:
1. **Optimistic update** — instantly adds the bookmark to state after insert
2. **Supabase Realtime** — fires an INSERT event and also adds the bookmark

Both ran at the same time, causing duplicates.

**How I solved it:**
Added a deduplication guard in the Realtime handler:
```ts
(payload) => {
  const newBookmark = payload.new as Bookmark;
  setBookmarks((prev) => {
    if (prev.find((b) => b.id === newBookmark.id)) return prev;
    return [newBookmark, ...prev];
  });
}
```
This taught me about the challenge of combining optimistic UI updates with real-time subscriptions — you have to treat them as two independent data sources that might deliver the same event.

---

### Problem 3 — Row Level Security Locking Out the User

**The Problem:**
After setting up the database, every query returned **zero results** even though data existed in the table. No error — just empty arrays.

**Why it happened:**
I enabled Row Level Security (RLS) on the bookmarks table but forgot to create the RLS policies. RLS with no policies defaults to **deny everything** — so even the authenticated user couldn't read their own data.

**How I solved it:**
Created explicit policies for SELECT, INSERT, and DELETE:
```sql
create policy "Users can read their own bookmarks"
  on public.bookmarks for select
  using (auth.uid() = user_id);
```
This was a valuable lesson — RLS is powerful but silently blocks everything until you explicitly allow access. The fix also enforced privacy at the **database level**, not just in application code, which is far more secure.

---

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/sanjayn2102/smart-bookmarks.git
cd smart-bookmarks
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Supabase
- Create a project at supabase.com
- Run the SQL in `supabase-setup.sql` in the SQL Editor
- Enable Realtime for the bookmarks table

### 4. Set up Google OAuth
- Create a project in Google Cloud Console
- Create OAuth 2.0 credentials
- Add `https://your-project.supabase.co/auth/v1/callback` as redirect URI
- Add credentials to Supabase → Authentication → Providers → Google

### 5. Environment variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 6. Run locally
```bash
npm run dev
```

### 7. Deploy to Vercel
- Push to GitHub
- Import repo to Vercel
- Add environment variables in Vercel dashboard
- Update Supabase Site URL and Google OAuth redirect URIs to your Vercel URL