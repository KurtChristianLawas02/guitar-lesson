-- Sample Data for Guitar Lesson Application

-- Insert Admin User
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'admin');

-- Insert Sample Instructors
INSERT INTO users (name, email, password, role) VALUES 
('John Guitar', 'john@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'instructor'),
('Sarah Music', 'sarah@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'instructor');

-- Insert Sample Students
INSERT INTO users (name, email, password, role) VALUES 
('Alice Student', 'alice@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'student'),
('Bob Learner', 'bob@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'student'),
('Carol Player', 'carol@example.com', '$2a$10$YxXJK.K1W.X9K4J1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K4K1K', 'student');

-- Insert Beginner Module Lessons
INSERT INTO lessons (title, description, level, module, duration, content, instructor_id) VALUES 
('Parts of a Guitar', 'Learn the main parts of an acoustic guitar and their functions', 'beginner', 1, 15, 'The guitar has several key parts: headstock, tuning pegs, neck, frets, body, sound hole, strings, and bridge. Understanding each part is essential for playing.', 1),
('How to Hold a Guitar', 'Proper guitar posture and holding technique', 'beginner', 1, 12, 'Proper posture is crucial. Sit upright with your back against the chair. Rest the guitar on your left leg (or right if left-handed). Keep your shoulders relaxed.', 1),
('Tuning Your Guitar', 'Learn to tune your guitar correctly', 'beginner', 1, 18, 'Standard tuning from low to high is E-A-D-G-B-E. Use a tuner app or tune by ear. Always tune before playing.', 1),
('Basic Strumming', 'Master fundamental strumming patterns', 'beginner', 1, 20, 'Start with downstrokes. Hold the pick between your thumb and index finger. Practice a steady down-up-down-up pattern.', 1),
('Chord C Major', 'Learn the C major chord', 'beginner', 1, 15, 'Place your index finger on the 1st fret of the B string, middle finger on the 2nd fret of the D string, and ring finger on the 3rd fret of the high E string.', 1),
('Chord G Major', 'Learn the G major chord', 'beginner', 1, 15, 'Place your index finger on the 2nd fret of the A string, middle finger on the 3rd fret of the low E string, and ring finger on the 3rd fret of the high E string.', 1),
('Chord D Major', 'Learn the D major chord', 'beginner', 1, 15, 'Place your index finger on the 1st fret of the G string, middle finger on the 2nd fret of the high E string, and ring finger on the 3rd fret of the B string.', 1);

-- Insert Intermediate Module Lessons
INSERT INTO lessons (title, description, level, module, duration, content, instructor_id) VALUES 
('Barre Chords Basics', 'Introduction to barre chords', 'intermediate', 2, 25, 'Barre chords require you to press multiple strings with one finger. Start with F major - the most common barre chord.', 2),
('Fingerstyle Basics', 'Learn fingerstyle picking technique', 'intermediate', 2, 30, 'Fingerstyle uses fingers instead of a pick. Assign each finger to specific strings: thumb to low strings, others to higher strings.', 2),
('Power Chords', 'Master power chords for rock music', 'intermediate', 2, 20, 'Power chords use only the root and fifth. Great for rock and metal. Usually played with downstrokes.', 2),
('Guitar Scales', 'Learn major and minor scales', 'intermediate', 2, 35, 'Scales are sequences of notes. The major scale is bright, the minor scale is dark. Practice slowly and increase speed gradually.', 2),
('Rhythm Patterns', 'Advanced rhythm patterns and syncopation', 'intermediate', 2, 25, 'Learn various rhythm patterns used in different genres. Work on timing and feel.', 2);

-- Insert Advanced Module Lessons
INSERT INTO lessons (title, description, level, module, duration, content, instructor_id) VALUES 
('Soloing Techniques', 'Learn to create melodies and solos', 'advanced', 3, 40, 'Soloing combines technique and musicality. Use scales and phrasing to create expressive solos.', 1),
('Improvisation', 'Master improvisation skills', 'advanced', 3, 45, 'Improvisation means creating music spontaneously. Learn to listen, feel, and respond musically.', 1),
('Modes', 'Understanding guitar modes', 'advanced', 3, 50, 'Modes are variations of scales. Learn Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, and Locrian.', 1),
('Sweep Picking', 'Advanced sweep picking technique', 'advanced', 3, 35, 'Sweep picking is used for fast arpeggios. Practice the motion before applying it to scales.', 2),
('Advanced Fingerstyle', 'Complex fingerstyle patterns', 'advanced', 3, 40, 'Create intricate patterns using fingerstyle. Learn techniques like tapping and harmonics.', 2);

-- Insert Chords
INSERT INTO chords (name, chord_type, difficulty, description) VALUES 
('C', 'major', 'beginner', 'The C major chord - one of the first chords to learn'),
('G', 'major', 'beginner', 'The G major chord - commonly used in many songs'),
('D', 'major', 'beginner', 'The D major chord - bright and clear'),
('Em', 'minor', 'beginner', 'E minor - similar finger position to open E'),
('Am', 'minor', 'beginner', 'A minor - easy transition from E minor'),
('F', 'major', 'intermediate', 'F major - the first barre chord for many'),
('Bm', 'minor', 'intermediate', 'B minor barre chord'),
('C7', '7th', 'intermediate', 'Dominant C7 chord'),
('Dm7', 'minor', 'intermediate', 'D minor 7 chord'),
('Gmaj7', 'major', 'advanced', 'G major 7 chord');

-- Insert Sample Songs
INSERT INTO songs (title, artist, difficulty, lyrics_with_chords, tempo) VALUES 
('Knockin on Heaven''s Door', 'Bob Dylan', 'beginner', '[G] Knock knock knockin'' on heaven''s door...[D/F#][Am7] ...', 80),
('Perfect', 'Ed Sheeran', 'beginner', '[G] I found a love for me...[Dsus4] ...', 92),
('Wonderwall', 'Oasis', 'intermediate', '[Em7] Today is gonna be the day...[Dm] ...', 88);

-- Insert Sample Progress
INSERT INTO progress (user_id, lesson_id, completed, quiz_score) VALUES 
(4, 1, 1, 85),
(4, 2, 1, 90),
(4, 3, 1, 88),
(4, 4, 1, 92),
(4, 5, 0, NULL),
(5, 1, 1, 75),
(5, 2, 1, 80);

-- Insert Sample Favorites
INSERT INTO favorites (user_id, lesson_id) VALUES 
(4, 1),
(4, 5),
(5, 4);

-- Insert Sample Certificates
INSERT INTO certificates (user_id, module) VALUES 
(4, 1);
