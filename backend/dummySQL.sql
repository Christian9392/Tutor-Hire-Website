-- This is dummy data to insert ONCE into the database manually (through php admin). Only insert this when all tables are empty 


-- Clear data (need to run this first, restart server THEN insert users)
DROP TABLE IF EXISTS admin;
DROP TABLE IF EXISTS course_lecturers_lecturer;
DROP TABLE IF EXISTS application_review;
DROP TABLE IF EXISTS lecturer;
DROP TABLE IF EXISTS application;
DROP TABLE IF EXISTS candidate;
DROP TABLE IF EXISTS user;
DROP TABLE IF EXISTS course;


-- Users
-- NOTE, go to backend/src/
INSERT INTO user (email, password, name, join_date)
VALUES 
    ('test@test.com', 'Test123!', 'dev', '2025-05-01 00:00:00'),
    ('johnsmith@teachteam.com', 'JohnSmith12@', 'John Smith', '2025-05-02 00:00:00'),
    ('janegold@teachteam.com', 'JaneGold12@', 'Jane Gold', '2025-05-03 00:00:00'),
    ('markgrayson@teachteam.com', 'MarkGrayson12@', 'Mark Grayson', '2025-05-04 00:00:00'),
    ('rizzler@teachteam.com', 'RizzLer12@', 'Rizz Ler', '2025-05-05 00:00:00');

-- Admins
INSERT INTO admin (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'test@test.com') );

-- Candidates
INSERT INTO candidate (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'johnsmith@teachteam.com') );
INSERT INTO candidate (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'janegold@teachteam.com') );

-- Lecturers
INSERT INTO lecturer (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'johnsmith@teachteam.com') );
INSERT INTO lecturer (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'janegold@teachteam.com') );

-- Course
INSERT INTO course (course_code, name, semester)
VALUES
    ('COSC2924', 'Full Stack Development', 1),
    ('COSC2925', 'Mobile Application Development', 2),
    ('COSC2926', 'Algorithms and Analysis', 1),
    ('COSC2927', 'Computer Architecture Design', 1),
    ('COSC2928', 'Advanced Machine Learning', 2);

-- Application
INSERT INTO application (role_type, previous_roles, availability, skills, academic_credentials, candidate_id, course_id)
VALUES 
    ('Tutor', '', 'part-time', 'C++, Python, Data Structures', 'bachelors-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE email = 'johnsmith@teachteam.com')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2924')),
    ('Lab Assistant', '', 'full-time', 'Java, Machine Learning, Algorithms', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE email = 'janegold@teachteam.com')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2925'));
