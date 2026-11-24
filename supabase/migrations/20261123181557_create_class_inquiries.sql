/*
# Create class_inquiries table (single-tenant, no auth)

1. New Tables
- `class_inquiries` — a form submission from a visitor who wants to join Odissi classes at Nritya Sash Studio.
  - `id` (uuid, primary key)
  - `name` (text, not null) — inquirer's full name
  - `email` (text, not null) — reply-to email
  - `phone` (text) — optional phone number
  - `age_group` (text, not null) — Kids, Teens, Adults, or Moms & Me
  - `experience` (text) — beginner / some experience / trained
  - `message` (text) — optional note
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `class_inquiries`.
- Grant INSERT to `anon` + `authenticated` (visitors submit the public inquiry form).
- No SELECT/UPDATE/DELETE granted to anon — inquiries are write-only from the public site; only service_role can read.
- INSERT policy requires a valid name, email, and age_group so empty rows can't be written.
*/

CREATE TABLE IF NOT EXISTS class_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  age_group text NOT NULL,
  experience text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE class_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, age_group, experience, message) ON class_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "public can submit inquiries" ON class_inquiries;
CREATE POLICY "public can submit inquiries"
ON class_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(age_group) BETWEEN 2 AND 60
);
