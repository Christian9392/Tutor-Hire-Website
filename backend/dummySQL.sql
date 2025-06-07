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


-- Users, admins, candidate, lecturers --> go to backend/src/controller/userController temp code to insert user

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
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'JohnSmith12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2924')),

    ('Lab Assistant', '', 'full-time', 'Java, Machine Learning, Algorithms', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'JaneGold12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2924')),
    ('Tutor', '', 'full-time', 'Java, Machine Learning, Algorithms', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'JaneGold12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2925')),
    ('Lab Assistant', '', 'full-time', 'Java, Machine Learning, Algorithms', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'JaneGold12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2926')),
    ('Tutor', '', 'full-time', 'Java, Machine Learning, Algorithms', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'JaneGold12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2927')),
    
    ('Tutor', '', 'part-time', 'C, Assembly, Neural Network', 'masters-degree', 
    (SELECT candidate_id FROM candidate WHERE user_id = (SELECT user_id FROM user WHERE username = 'BobJohnson12')),
    (SELECT course_id FROM course WHERE course_code = 'COSC2928'));


-- Application Review
INSERT INTO application_review (selected, ranking, comment, lecturer_id, application_id)
VALUES
    (TRUE, '1', 'Fantastic applicant for this course', 
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'MarkGrayson12')), 1),
    (TRUE, '2', 'This applicant would do really well for this course',
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'MarkGrayson12')), 2),
    (TRUE, '1', 'Amazing applicant', 
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'RizzLer12')), 3),
    (TRUE, '1', 'No issues here, great applicant for this course', 
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'MarkGrayson12')), 4),
    (TRUE, '1', 'Funny person', 
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'RizzLer12')), 5),
    (FALSE, '1', 'Not a good candidate', 
    (SELECT lecturer_id FROM lecturer WHERE user_id = (SELECT user_id FROM user WHERE username = 'RizzLer12')), 6);


    
    