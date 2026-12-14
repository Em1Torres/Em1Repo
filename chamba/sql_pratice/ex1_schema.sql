CREATE DATABASE IF NOT EXISTS practice;
USE practice;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INT NOT NULL,
    career VARCHAR(10) NOT NULL,
    gpa INT NOT NULL
);

CREATE TABLE student_skills (
    student_id INT NOT NULL,
    skill VARCHAR(50) NOT NULL,
    PRIMARY KEY (student_id, skill),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

INSERT INTO students (id, name, age, career, gpa) VALUES
    (1, 'Ana',   21, 'ITC', 92),
    (2, 'Luis',  19, 'ITC', 85),
    (3, 'Marta', 23, 'IIS', 97),
    (4, 'Pablo', 20, 'ITC', 78),
    (5, 'Sofía', 22, 'IIS', 89);

INSERT INTO student_skills (student_id, skill) VALUES
    (1, 'python'),
    (1, 'sql'),
    (2, 'js'),
    (3, 'python'),
    (3, 'c++'),
    (3, 'js'),
    (5, 'sql'),
    (5, 'js');

-- Gemini gave this problem schema