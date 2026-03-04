# Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **New Project** and fill in your project details
3. Wait for the project to finish setting up

## 2. Create the `leads` Table

Go to the **SQL Editor** in your Supabase dashboard and run:

```sql
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT NOT NULL,
  source_page TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (for the lead capture form)
CREATE POLICY "Allow anonymous inserts" ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);
```

## 3. Get Your API Keys

1. Go to **Settings > API** in your Supabase dashboard
2. Copy the **Project URL** and **anon/public** key

## 4. Configure Environment Variables

1. Copy the example env file:
   ```bash
   cp .env.local.example .env.local
   ```
2. Paste your Supabase URL and anon key into `.env.local`

## 5. Verify

1. Start the dev server: `npm run dev`
2. Submit the form on any page
3. Check the `leads` table in Supabase — your submission should appear
