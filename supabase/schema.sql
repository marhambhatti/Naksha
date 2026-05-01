CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  image TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  daily_generations INT DEFAULT 0,
  last_generation_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  title TEXT,
  plot_length NUMERIC NOT NULL,
  plot_width NUMERIC NOT NULL,
  plot_unit TEXT DEFAULT 'ft',
  bedrooms INT,
  bathrooms INT,
  floors TEXT,
  budget_tier TEXT,
  facing TEXT,
  style TEXT,
  special_rooms TEXT[],
  special_notes TEXT,
  floor_plan_url TEXT,
  render_url TEXT,
  floor_plan_prompt TEXT,
  render_prompt TEXT,
  seed_2d INT,
  seed_3d INT,
  is_public BOOLEAN DEFAULT FALSE,
  view_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE usage_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  design_id UUID REFERENCES designs(id),
  action TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users see own designs" ON designs FOR SELECT USING (auth.uid() = user_id OR is_public = TRUE);
CREATE POLICY "Users insert own designs" ON designs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own designs" ON designs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users delete own designs" ON designs FOR DELETE USING (auth.uid() = user_id);
