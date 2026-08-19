# CRISPY CRUNCH - Supabase Backend Setup

This project uses Supabase for its PostgreSQL database, authentication, and future backend needs.

## 1. Create a Supabase Project
1. Go to [database.new](https://database.new) and create a new project.
2. Choose a strong database password and a region close to your target audience (e.g., Mumbai for India).

## 2. Get API Credentials
Once the project is created:
1. Go to **Project Settings** > **API**.
2. Copy the **Project URL** and the **anon/public** key.
3. Add these to your `.env` file (create it based on `.env.example`).

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

**Never commit your `.env` file or expose the `service_role` key.**

## 3. Run the SQL Schema
To set up the database architecture:
1. Go to the **SQL Editor** in your Supabase dashboard.
2. Open the file `supabase/schema.sql` from this repository.
3. Copy the entire contents.
4. Paste it into the SQL Editor and click **Run**.

This schema will automatically:
- Create all core tables (`profiles`, `login_activity`, `products`, `b2b_enquiries`, `b2c_enquiries`, `contact_messages`, `site_settings`).
- Set up automatic `updated_at` triggers.
- Create useful indexes for fast querying.
- Enable Row Level Security (RLS) on all tables.
- Establish security policies (Public access for inserting enquiries, public reading for active products).
- Insert initial seed data for Site Settings and the 5 Product Grades.

## 4. Admin Access (Future Step)
Currently, no admin account is hardcoded. In a future step, you will:
1. Create a user via Supabase Auth (or sign up).
2. Manually change their `role` to `'admin'` in the `profiles` table to grant them dashboard access.

## 5. Storage (Future Step)
Storage buckets for images and assets are not yet initialized. They will be created and configured in a later deployment phase.
