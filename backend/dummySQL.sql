
-- This is dummy data to insert ONCE into the database manually (through php admin). Only insert this when all tables are empty 


-- Clear data
DELETE FROM candidate;
DELETE FROM lecturer;
DELETE FROM user;



-- Users
INSERT INTO user (email, password, name, join_date)
VALUES 
    ('test@test.com', 'Test123!', 'dev', '2025-05-01 00:00:00'),
    ('johnsmith@teachteam.com', 'JohnSmith12@', 'John Smith', '2025-05-02 00:00:00'),
    ('janegold@teachteam.com', 'JaneGold12@', 'Jane Gold', '2025-05-03 00:00:00'),
    ('markgrayson@teachteam.com', 'MarkGrayson12@', 'Mark Grayson', '2025-05-04 00:00:00'),
    ('rizzler@teachteam.com', 'RizzLer12@', 'Rizz Ler', '2025-05-05 00:00:00');

-- Admins
INSERT INTO admin (user_user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'test@test.com') );

-- Candidates
INSERT INTO candidate (user_user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'johnsmith@teachteam.com') );
INSERT INTO candidate (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'janegold@teachteam.com') );

-- Lecturers
INSERT INTO lecturer (user_user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'johnsmith@teachteam.com') );
INSERT INTO lecturer (user_id)
VALUES ( (SELECT user_id FROM user WHERE email = 'janegold@teachteam.com') );


