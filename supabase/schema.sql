-- Supabase Schema for CRISPY CRUNCH

-- ==========================================
-- 1. EXTENSIONS & FUNCTIONS
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function to automatically update 'updated_at' timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Helper to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- ==========================================
-- 2. TABLES
-- ==========================================

-- ------------------------------------------
-- PROFILES
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    email TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user'::text CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE
);

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------
-- LOGIN ACTIVITY
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.login_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    login_method TEXT CHECK (login_method IN ('google', 'email', 'other')),
    logged_in_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_agent TEXT,
    ip_address TEXT,
    success BOOLEAN DEFAULT true
);

-- ------------------------------------------
-- SITE SETTINGS
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    tagline TEXT,
    email TEXT,
    phone TEXT,
    whatsapp_number TEXT,
    address TEXT,
    logo_url TEXT,
    favicon_url TEXT,
    hero_image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON public.site_settings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------
-- PRODUCTS
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    grade TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    short_description TEXT,
    description TEXT,
    main_image TEXT,
    gallery JSONB DEFAULT '[]'::jsonb,
    video_url TEXT,
    b2b_price NUMERIC,
    b2c_price NUMERIC,
    b2c_pack_size TEXT DEFAULT '250g',
    b2b_minimum_order NUMERIC DEFAULT 500,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_products_updated_at ON public.products;
CREATE TRIGGER update_products_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------
-- B2B ENQUIRIES
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.b2b_enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    company_name TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity_kg NUMERIC NOT NULL CHECK (quantity_kg >= 500),
    additional_requirements TEXT,
    status TEXT DEFAULT 'new'::text CHECK (status IN ('new', 'contacted', 'quoted', 'converted', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_b2b_enquiries_updated_at ON public.b2b_enquiries;
CREATE TRIGGER update_b2b_enquiries_updated_at
    BEFORE UPDATE ON public.b2b_enquiries
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------
-- B2C ENQUIRIES
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.b2c_enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity_packs INTEGER NOT NULL CHECK (quantity_packs >= 1),
    message TEXT,
    status TEXT DEFAULT 'new'::text CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_b2c_enquiries_updated_at ON public.b2c_enquiries;
CREATE TRIGGER update_b2c_enquiries_updated_at
    BEFORE UPDATE ON public.b2c_enquiries
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ------------------------------------------
-- CONTACT MESSAGES
-- ------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new'::text CHECK (status IN ('new', 'read', 'replied', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DROP TRIGGER IF EXISTS update_contact_messages_updated_at ON public.contact_messages;
CREATE TRIGGER update_contact_messages_updated_at
    BEFORE UPDATE ON public.contact_messages
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();


-- ==========================================
-- 3. INDEXES
-- ==========================================
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_grade ON public.products(grade);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_sort_order ON public.products(sort_order);

CREATE INDEX IF NOT EXISTS idx_b2b_enquiries_status ON public.b2b_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_b2b_enquiries_created_at ON public.b2b_enquiries(created_at);

CREATE INDEX IF NOT EXISTS idx_b2c_enquiries_status ON public.b2c_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_b2c_enquiries_created_at ON public.b2c_enquiries(created_at);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON public.contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages(created_at);

CREATE INDEX IF NOT EXISTS idx_login_activity_user_id ON public.login_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_login_activity_logged_in_at ON public.login_activity(logged_in_at);


-- ==========================================
-- 4. AUTH TRIGGERS & ROLE PROTECTION
-- ==========================================

-- 4A. Automatically create profile for new auth users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    is_first_user BOOLEAN;
BEGIN
    -- Check if this is the first user signing up
    SELECT COUNT(*) = 0 INTO is_first_user FROM public.profiles;
    
    INSERT INTO public.profiles (id, full_name, email, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
        NEW.email,
        -- The very first user defaults to 'admin', all subsequent users to 'user'
        CASE WHEN is_first_user THEN 'admin'::text ELSE 'user'::text END
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Bind trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4B. Prevent normal users from self-promoting to admin
CREATE OR REPLACE FUNCTION public.protect_profile_role()
RETURNS TRIGGER AS $$
BEGIN
    -- Check if the role is being modified
    IF NEW.role IS DISTINCT FROM OLD.role THEN
        -- Revert the role change if the current user is NOT an admin
        -- (This safely prevents a non-admin from updating their own role column)
        IF NOT public.is_admin() THEN
            NEW.role = OLD.role;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS ensure_profile_role_protection ON public.profiles;
CREATE TRIGGER ensure_profile_role_protection
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.protect_profile_role();

-- 4C. Safe manual mechanism to promote admin later via SQL Editor
CREATE OR REPLACE FUNCTION public.promote_user_to_admin(target_email TEXT)
RETURNS VOID AS $$
BEGIN
    -- Ensure only an existing admin or a superuser (SQL editor) can execute this
    IF auth.uid() IS NOT NULL AND NOT public.is_admin() THEN
        RAISE EXCEPTION 'Unauthorized: Only admins can promote users';
    END IF;
    UPDATE public.profiles SET role = 'admin' WHERE email = target_email;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Prevent this function from being called via the PostgREST API by ordinary users
REVOKE EXECUTE ON FUNCTION public.promote_user_to_admin(TEXT) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.promote_user_to_admin(TEXT) FROM anon, authenticated;


-- ==========================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.b2b_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.b2c_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Profiles: 
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins can manage all profiles" ON public.profiles;
CREATE POLICY "Admins can manage all profiles" ON public.profiles
    FOR ALL USING (public.is_admin());

-- Login Activity:
DROP POLICY IF EXISTS "Admins can view login activity" ON public.login_activity;
CREATE POLICY "Admins can view login activity" ON public.login_activity
    FOR SELECT USING (public.is_admin());

-- Site Settings:
DROP POLICY IF EXISTS "Public can view site settings" ON public.site_settings;
CREATE POLICY "Public can view site settings" ON public.site_settings
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can update site settings" ON public.site_settings;
CREATE POLICY "Admins can update site settings" ON public.site_settings
    FOR UPDATE USING (public.is_admin());

-- Products:
DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products" ON public.products
    FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Admins can manage all products" ON public.products;
CREATE POLICY "Admins can manage all products" ON public.products
    FOR ALL USING (public.is_admin());

-- B2B Enquiries:
DROP POLICY IF EXISTS "Public can insert B2B enquiries" ON public.b2b_enquiries;
CREATE POLICY "Public can insert B2B enquiries" ON public.b2b_enquiries
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can manage B2B enquiries" ON public.b2b_enquiries;
CREATE POLICY "Admins can manage B2B enquiries" ON public.b2b_enquiries
    FOR ALL USING (public.is_admin());

-- B2C Enquiries:
DROP POLICY IF EXISTS "Public can insert B2C enquiries" ON public.b2c_enquiries;
CREATE POLICY "Public can insert B2C enquiries" ON public.b2c_enquiries
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can manage B2C enquiries" ON public.b2c_enquiries;
CREATE POLICY "Admins can manage B2C enquiries" ON public.b2c_enquiries
    FOR ALL USING (public.is_admin());

-- Contact Messages:
DROP POLICY IF EXISTS "Public can insert contact messages" ON public.contact_messages;
CREATE POLICY "Public can insert contact messages" ON public.contact_messages
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can manage contact messages" ON public.contact_messages;
CREATE POLICY "Admins can manage contact messages" ON public.contact_messages
    FOR ALL USING (public.is_admin());


-- ==========================================
-- 6. INITIAL SEED DATA
-- ==========================================

-- Initial Site Settings (Idempotent)
INSERT INTO public.site_settings (brand_name, company_name, tagline, email, phone, whatsapp_number, address)
SELECT 
    'CRISPY CRUNCH',
    'By Jha Enterprise',
    'Premium Makhana. Pure Crunch. Trusted Quality.',
    'hello@crispycrunch.in',
    '+91 98765 43210',
    '919876543210',
    'Indore, Madhya Pradesh, India'
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

-- Initial Products (5 Grades, Idempotent using ON CONFLICT)
INSERT INTO public.products (name, grade, slug, short_description, description, main_image, b2b_minimum_order, b2c_pack_size, sort_order, is_active)
VALUES 
    (
        'Premium 4 Suta Makhana', 
        '4 Suta', 
        '4-suta', 
        'Excellent value everyday snacking makhana.', 
        'Our 4 Suta grade offers a perfect balance of quality and value. Ideal for daily consumption, roasting at home, and commercial snacking applications.', 
        'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop', 
        500, 
        '250g', 
        1, 
        true
    ),
    (
        'Premium 4.5 Suta Makhana', 
        '4.5 Suta', 
        '4-5-suta', 
        'Balanced size for commercial and retail use.', 
        'The 4.5 Suta grade is a versatile choice, offering a slightly larger size than our base grade. Perfect for flavored makhana processing.', 
        'https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop', 
        500, 
        '250g', 
        2, 
        true
    ),
    (
        'Premium 5 Suta Makhana', 
        '5 Suta', 
        '5-suta', 
        'Large, perfectly round makhana for premium snacking.', 
        'Our 5 Suta makhana is carefully sorted for larger size and exceptional crunch. This is the preferred grade for premium retail brands.', 
        'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop', 
        500, 
        '250g', 
        3, 
        true
    ),
    (
        'Premium 6 Suta Makhana', 
        '6 Suta', 
        '6-suta', 
        'Extra large grade for export and luxury retail.', 
        'The 6 Suta grade represents top-tier quality. Exceptionally large and fluffy, this grade is often chosen for export and luxury gifting segments.', 
        'https://images.unsplash.com/photo-1604543519967-0c655325b035?q=80&w=800&auto=format&fit=crop', 
        500, 
        '250g', 
        4, 
        true
    ),
    (
        'Premium 7 Suta Makhana', 
        '7 Suta', 
        '7-suta', 
        'The largest, most premium grade available. Hand-picked perfection.', 
        'Our flagship 7 Suta grade is the pinnacle of makhana quality. These jumbo-sized fox nuts are hand-picked for perfection, offering an unmatched visual appeal and crunch.', 
        'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=800&auto=format&fit=crop', 
        500, 
        '250g', 
        5, 
        true
    )
ON CONFLICT (slug) DO NOTHING;

