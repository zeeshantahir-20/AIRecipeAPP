/*
  # AI Recipe Generator Database Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `role` (text, default 'user')
      - `full_name` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `recipes`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `title` (text)
      - `ingredients` (text[])
      - `instructions` (text[])
      - `cooking_time` (integer)
      - `servings` (integer)
      - `difficulty` (text)
      - `image_url` (text)
      - `prompt` (text)
      - `created_at` (timestamp)
    
    - `featured_recipes`
      - `id` (uuid, primary key)
      - `recipe_id` (uuid, references recipes)
      - `featured_order` (integer)
      - `created_at` (timestamp)
    
    - `homepage_content`
      - `id` (uuid, primary key)
      - `section` (text)
      - `title` (text)
      - `content` (text)
      - `image_url` (text)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for user access (own data only)
    - Add policies for admin access (all data)
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  full_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  ingredients text[] DEFAULT '{}',
  instructions text[] DEFAULT '{}',
  cooking_time integer DEFAULT 0,
  servings integer DEFAULT 1,
  difficulty text DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  image_url text,
  prompt text,
  created_at timestamptz DEFAULT now()
);

-- Create featured_recipes table
CREATE TABLE IF NOT EXISTS featured_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id uuid REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  featured_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create homepage_content table
CREATE TABLE IF NOT EXISTS homepage_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL UNIQUE,
  title text NOT NULL,
  content text NOT NULL,
  image_url text,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_content ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Recipes policies
CREATE POLICY "Users can view own recipes"
  ON recipes FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own recipes"
  ON recipes FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own recipes"
  ON recipes FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete own recipes"
  ON recipes FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all recipes"
  ON recipes FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Featured recipes policies (admin only)
CREATE POLICY "Anyone can view featured recipes"
  ON featured_recipes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only admins can manage featured recipes"
  ON featured_recipes FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Homepage content policies (admin only)
CREATE POLICY "Anyone can view homepage content"
  ON homepage_content FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only admins can manage homepage content"
  ON homepage_content FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create function to handle user registration
CREATE OR REPLACE FUNCTION handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created'
  ) THEN
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE FUNCTION handle_new_user();
  END IF;
END $$;

-- Insert initial homepage content
INSERT INTO homepage_content (section, title, content, image_url) VALUES
('hero', 'AI-Powered Recipe Generation', 'Transform your ingredients into delicious meals with our AI-powered recipe generator. Simply tell us what you have, and we''ll create the perfect recipe for you.', 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'),
('features', 'Why Choose Our AI Recipe Generator?', 'Our advanced AI understands your preferences, dietary restrictions, and available ingredients to create personalized recipes that are both delicious and practical.', 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg'),
('about', 'About Our Mission', 'We believe cooking should be accessible, creative, and fun. Our AI technology democratizes culinary expertise, helping everyone create amazing meals regardless of their cooking experience.', 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg')
ON CONFLICT (section) DO NOTHING;