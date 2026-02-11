-- =============================================
-- TOURNOI FOOT RAMADAN 2026 - Schema Supabase
-- Copie ce code dans Supabase > SQL Editor > Run
-- =============================================

-- 1. Table des équipes
CREATE TABLE teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  "group" TEXT NOT NULL DEFAULT 'A',
  color TEXT NOT NULL DEFAULT '#D4AF37',
  logo TEXT, -- base64 ou URL de l'image
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Table des joueurs
CREATE TABLE players (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  number INTEGER NOT NULL,
  position TEXT NOT NULL DEFAULT 'مهاجم',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Table des matchs
CREATE TABLE matches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  home_team UUID REFERENCES teams(id) ON DELETE SET NULL,
  away_team UUID REFERENCES teams(id) ON DELETE SET NULL,
  match_date DATE NOT NULL,
  match_time TEXT NOT NULL DEFAULT '21:30',
  stadium TEXT NOT NULL DEFAULT 'ملعب الحي',
  stage TEXT NOT NULL DEFAULT 'دور المجموعات',
  "group" TEXT,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming','live','finished')),
  home_score INTEGER,
  away_score INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Table des événements (buts, cartons, substitutions)
CREATE TABLE match_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  match_id UUID REFERENCES matches(id) ON DELETE CASCADE,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('goal','yellow','red','sub')),
  minute TEXT NOT NULL,
  player TEXT,
  player_in TEXT,  -- pour les substitutions
  player_out TEXT, -- pour les substitutions
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Activer le Realtime sur toutes les tables
ALTER PUBLICATION supabase_realtime ADD TABLE teams;
ALTER PUBLICATION supabase_realtime ADD TABLE players;
ALTER PUBLICATION supabase_realtime ADD TABLE matches;
ALTER PUBLICATION supabase_realtime ADD TABLE match_events;

-- 6. Politiques de sécurité (RLS)
-- Permettre la lecture à tout le monde
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lecture publique teams" ON teams FOR SELECT USING (true);
CREATE POLICY "Lecture publique players" ON players FOR SELECT USING (true);
CREATE POLICY "Lecture publique matches" ON matches FOR SELECT USING (true);
CREATE POLICY "Lecture publique match_events" ON match_events FOR SELECT USING (true);

-- Permettre l'écriture à tout le monde (l'auth admin est gérée côté app)
CREATE POLICY "Ecriture teams" ON teams FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Ecriture players" ON players FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Ecriture matches" ON matches FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Ecriture match_events" ON match_events FOR ALL USING (true) WITH CHECK (true);

-- 7. Insérer les données initiales

-- Équipes
INSERT INTO teams (id, name, "group", color) VALUES
  ('11111111-1111-1111-1111-111111111111', 'الأسود', 'A', '#D4AF37'),
  ('22222222-2222-2222-2222-222222222222', 'النسور', 'A', '#006233'),
  ('33333333-3333-3333-3333-333333333333', 'الصقور', 'A', '#C1272D'),
  ('44444444-4444-4444-4444-444444444444', 'الذئاب', 'B', '#1a3a6c'),
  ('55555555-5555-5555-5555-555555555555', 'الفهود', 'B', '#E65100'),
  ('66666666-6666-6666-6666-666666666666', 'النمور', 'B', '#4A148C');

-- Joueurs
INSERT INTO players (team_id, name, number, position) VALUES
  -- الأسود
  ('11111111-1111-1111-1111-111111111111', 'أحمد بنشريفة', 9, 'مهاجم'),
  ('11111111-1111-1111-1111-111111111111', 'يوسف المريني', 7, 'مهاجم'),
  ('11111111-1111-1111-1111-111111111111', 'كريم العلوي', 10, 'وسط'),
  ('11111111-1111-1111-1111-111111111111', 'سعيد بوطيب', 5, 'وسط'),
  ('11111111-1111-1111-1111-111111111111', 'محمد الفاسي', 3, 'دفاع'),
  ('11111111-1111-1111-1111-111111111111', 'عمر بنعلي', 4, 'دفاع'),
  ('11111111-1111-1111-1111-111111111111', 'حسن الرباطي', 1, 'حارس'),
  -- النسور
  ('22222222-2222-2222-2222-222222222222', 'عادل الحسني', 9, 'مهاجم'),
  ('22222222-2222-2222-2222-222222222222', 'رشيد أمين', 11, 'مهاجم'),
  ('22222222-2222-2222-2222-222222222222', 'طارق الصفريوي', 8, 'وسط'),
  ('22222222-2222-2222-2222-222222222222', 'نبيل زروال', 6, 'وسط'),
  ('22222222-2222-2222-2222-222222222222', 'فؤاد بلقاسم', 2, 'دفاع'),
  ('22222222-2222-2222-2222-222222222222', 'ياسين الخطابي', 4, 'دفاع'),
  ('22222222-2222-2222-2222-222222222222', 'إبراهيم التازي', 1, 'حارس'),
  -- الصقور
  ('33333333-3333-3333-3333-333333333333', 'حمزة بوزيد', 10, 'مهاجم'),
  ('33333333-3333-3333-3333-333333333333', 'أنس الرحماني', 7, 'مهاجم'),
  ('33333333-3333-3333-3333-333333333333', 'زكرياء بنعمر', 8, 'وسط'),
  ('33333333-3333-3333-3333-333333333333', 'مراد الشرقاوي', 5, 'وسط'),
  ('33333333-3333-3333-3333-333333333333', 'بلال المنصوري', 3, 'دفاع'),
  ('33333333-3333-3333-3333-333333333333', 'عبد الله ناصري', 2, 'دفاع'),
  ('33333333-3333-3333-3333-333333333333', 'سمير الوزاني', 1, 'حارس'),
  -- الذئاب
  ('44444444-4444-4444-4444-444444444444', 'وليد حسيني', 9, 'مهاجم'),
  ('44444444-4444-4444-4444-444444444444', 'خالد بنموسى', 11, 'مهاجم'),
  ('44444444-4444-4444-4444-444444444444', 'منير الإدريسي', 10, 'وسط'),
  ('44444444-4444-4444-4444-444444444444', 'جمال عمراني', 6, 'وسط'),
  ('44444444-4444-4444-4444-444444444444', 'رضا الطاهري', 4, 'دفاع'),
  ('44444444-4444-4444-4444-444444444444', 'سفيان بنجلون', 3, 'دفاع'),
  ('44444444-4444-4444-4444-444444444444', 'ياسر القاسمي', 1, 'حارس'),
  -- الفهود
  ('55555555-5555-5555-5555-555555555555', 'أيوب بوعزة', 9, 'مهاجم'),
  ('55555555-5555-5555-5555-555555555555', 'هشام الأندلسي', 7, 'مهاجم'),
  ('55555555-5555-5555-5555-555555555555', 'عزيز بنحدو', 8, 'وسط'),
  ('55555555-5555-5555-5555-555555555555', 'نوفل الغربي', 5, 'وسط'),
  ('55555555-5555-5555-5555-555555555555', 'بدر الجبلي', 2, 'دفاع'),
  ('55555555-5555-5555-5555-555555555555', 'إلياس بوشعيب', 4, 'دفاع'),
  ('55555555-5555-5555-5555-555555555555', 'مصطفى العروي', 1, 'حارس'),
  -- النمور
  ('66666666-6666-6666-6666-666666666666', 'عمران السوسي', 10, 'مهاجم'),
  ('66666666-6666-6666-6666-666666666666', 'سامي بنصالح', 9, 'مهاجم'),
  ('66666666-6666-6666-6666-666666666666', 'توفيق الحمداوي', 8, 'وسط'),
  ('66666666-6666-6666-6666-666666666666', 'رياض المراكشي', 6, 'وسط'),
  ('66666666-6666-6666-6666-666666666666', 'فيصل البيضاوي', 3, 'دفاع'),
  ('66666666-6666-6666-6666-666666666666', 'أمين العلمي', 2, 'دفاع'),
  ('66666666-6666-6666-6666-666666666666', 'حاتم الفيلالي', 1, 'حارس');

-- Matchs
INSERT INTO matches (home_team, away_team, match_date, match_time, stadium, stage, "group", status) VALUES
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', '2026-03-01', '21:30', 'ملعب الحي', 'دور المجموعات', 'A', 'upcoming'),
  ('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', '2026-03-02', '22:00', 'ملعب الحي', 'دور المجموعات', 'A', 'upcoming'),
  ('22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', '2026-03-03', '21:30', 'ملعب الحي', 'دور المجموعات', 'A', 'upcoming'),
  ('44444444-4444-4444-4444-444444444444', '55555555-5555-5555-5555-555555555555', '2026-03-04', '22:00', 'ملعب الحي', 'دور المجموعات', 'B', 'upcoming'),
  ('66666666-6666-6666-6666-666666666666', '44444444-4444-4444-4444-444444444444', '2026-03-05', '21:30', 'ملعب الحي', 'دور المجموعات', 'B', 'upcoming'),
  ('55555555-5555-5555-5555-555555555555', '66666666-6666-6666-6666-666666666666', '2026-03-06', '22:00', 'ملعب الحي', 'دور المجموعات', 'B', 'upcoming'),
  (NULL, NULL, '2026-03-08', '21:30', 'ملعب الحي', 'نصف النهائي', NULL, 'upcoming'),
  (NULL, NULL, '2026-03-09', '22:00', 'ملعب الحي', 'نصف النهائي', NULL, 'upcoming'),
  (NULL, NULL, '2026-03-11', '22:00', 'ملعب الحي', 'النهائي', NULL, 'upcoming');
