-- University Management System - Runtime Queries (MySQL)
-- This file lists queries used by the project outside of schema.sql.
-- Placeholder values are shown as ? where values are bound in backend code.

-- =====================================================
-- 0) DATABASE AUTO-CREATION (from backend startup logic)
-- =====================================================
CREATE DATABASE IF NOT EXISTS university_management
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- 1) STUDENT QUERIES
-- =====================================================

-- Add Student
INSERT INTO Student (Name, Year, Contact_No, Address, Dept_ID)
VALUES (?, ?, ?, ?, ?);

-- Get Students with Department Name
SELECT s.Student_ID AS STUDENT_ID,
       s.Name AS NAME,
       s.Year AS YEAR,
       s.Contact_No AS CONTACT_NO,
       s.Address AS ADDRESS,
       s.Dept_ID AS DEPT_ID,
       d.Dept_Name AS DEPT_NAME
FROM Student s
JOIN Department d ON s.Dept_ID = d.Dept_ID
ORDER BY s.Student_ID;

-- Update Student
UPDATE Student
SET Name = ?,
    Year = ?,
    Contact_No = ?,
    Address = ?,
    Dept_ID = ?
WHERE Student_ID = ?;

-- Delete Student
DELETE FROM Student WHERE Student_ID = ?;

-- =====================================================
-- 2) DEPARTMENT QUERIES
-- =====================================================

-- Add Department
INSERT INTO Department (Dept_Name, Contact_No, HOD, College_ID)
VALUES (?, ?, ?, ?);

-- Get Departments with College Name
SELECT d.Dept_ID AS DEPT_ID,
       d.Dept_Name AS DEPT_NAME,
       d.Contact_No AS CONTACT_NO,
       d.HOD AS HOD,
       d.College_ID AS COLLEGE_ID,
       c.Name AS COLLEGE_NAME
FROM Department d
JOIN College c ON d.College_ID = c.College_ID
ORDER BY d.Dept_ID;

-- =====================================================
-- 3) COURSE QUERIES
-- =====================================================

-- Add Course
INSERT INTO Course (Course_Title, Year, Dept_ID)
VALUES (?, ?, ?);

-- Get Courses with Department Name
SELECT c.Course_ID AS COURSE_ID,
       c.Course_Title AS COURSE_TITLE,
       c.Year AS YEAR,
       c.Dept_ID AS DEPT_ID,
       d.Dept_Name AS DEPT_NAME
FROM Course c
JOIN Department d ON c.Dept_ID = d.Dept_ID
ORDER BY c.Course_ID;

-- =====================================================
-- 4) FACULTY QUERIES
-- =====================================================

-- Add Faculty
INSERT INTO Faculty (Name, Designation, Qualification, Address, Contact_No, College_ID)
VALUES (?, ?, ?, ?, ?, ?);

-- Get Faculty with College Name
SELECT f.Faculty_ID AS FACULTY_ID,
       f.Name AS NAME,
       f.Designation AS DESIGNATION,
       f.Qualification AS QUALIFICATION,
       f.Address AS ADDRESS,
       f.Contact_No AS CONTACT_NO,
       f.College_ID AS COLLEGE_ID,
       c.Name AS COLLEGE_NAME
FROM Faculty f
JOIN College c ON f.College_ID = c.College_ID
ORDER BY f.Faculty_ID;

-- =====================================================
-- 5) PROGRESS REPORT QUERIES
-- =====================================================

-- Add Progress Report
INSERT INTO Progress_Report (Year, Grade, Student_Rank, Student_ID)
VALUES (?, ?, ?, ?);

-- Get Progress Reports with Student Name
SELECT p.Report_ID AS REPORT_ID,
       p.Year AS YEAR,
       p.Grade AS GRADE,
       p.Student_Rank AS STUDENT_RANK,
       p.Student_ID AS STUDENT_ID,
       s.Name AS STUDENT_NAME
FROM Progress_Report p
JOIN Student s ON p.Student_ID = s.Student_ID
ORDER BY p.Report_ID;

-- =====================================================
-- 6) FACULTY-COURSE ASSIGNMENT (TEACHES)
-- =====================================================

-- Assign Faculty to Course
INSERT INTO Teaches (Faculty_ID, Course_ID)
VALUES (?, ?);

-- Get Teaching Assignments
SELECT t.Faculty_ID AS FACULTY_ID,
       f.Name AS FACULTY_NAME,
       t.Course_ID AS COURSE_ID,
       c.Course_Title AS COURSE_TITLE
FROM Teaches t
JOIN Faculty f ON t.Faculty_ID = f.Faculty_ID
JOIN Course c ON t.Course_ID = c.Course_ID
ORDER BY t.Faculty_ID, t.Course_ID;

-- =====================================================
-- 7) SAMPLE DATA UPSERT QUERIES
-- =====================================================

INSERT INTO College (College_ID, Name, Address)
VALUES (1, 'National Tech University', 'Main Campus Road')
ON DUPLICATE KEY UPDATE Name = VALUES(Name), Address = VALUES(Address);

INSERT INTO College_Contact (Contact_No, College_ID)
VALUES ('9876543210', 1)
ON DUPLICATE KEY UPDATE Contact_No = VALUES(Contact_No);

INSERT INTO Department (Dept_ID, Dept_Name, Contact_No, HOD, College_ID)
VALUES (1, 'Computer Science', '9123456789', 'Dr. Sharma', 1)
ON DUPLICATE KEY UPDATE Dept_Name = VALUES(Dept_Name), Contact_No = VALUES(Contact_No), HOD = VALUES(HOD), College_ID = VALUES(College_ID);

INSERT INTO Course (Course_ID, Course_Title, Year, Dept_ID)
VALUES (1, 'Database Management Systems', 2, 1)
ON DUPLICATE KEY UPDATE Course_Title = VALUES(Course_Title), Year = VALUES(Year), Dept_ID = VALUES(Dept_ID);

INSERT INTO Faculty (Faculty_ID, Name, Designation, Qualification, Address, Contact_No, College_ID)
VALUES (1, 'Anita Mehta', 'Professor', 'PhD', 'Faculty Housing Block A', '9988776655', 1)
ON DUPLICATE KEY UPDATE Name = VALUES(Name), Designation = VALUES(Designation), Qualification = VALUES(Qualification), Address = VALUES(Address), Contact_No = VALUES(Contact_No), College_ID = VALUES(College_ID);

INSERT INTO Student (Student_ID, Name, Year, Contact_No, Address, Dept_ID)
VALUES (1, 'Rahul Verma', 2, '9012345678', 'City Hostel', 1)
ON DUPLICATE KEY UPDATE Name = VALUES(Name), Year = VALUES(Year), Contact_No = VALUES(Contact_No), Address = VALUES(Address), Dept_ID = VALUES(Dept_ID);

INSERT INTO Progress_Report (Report_ID, Year, Grade, Student_Rank, Student_ID)
VALUES (1, 2, 'A', 5, 1)
ON DUPLICATE KEY UPDATE Year = VALUES(Year), Grade = VALUES(Grade), Student_Rank = VALUES(Student_Rank), Student_ID = VALUES(Student_ID);

INSERT INTO Teaches (Faculty_ID, Course_ID)
VALUES (1, 1)
ON DUPLICATE KEY UPDATE Faculty_ID = VALUES(Faculty_ID);

-- =====================================================
-- 8) SCHEMA CLEANUP QUERY SET
-- =====================================================

DROP TABLE IF EXISTS Teaches;
DROP TABLE IF EXISTS Progress_Report;
DROP TABLE IF EXISTS Student;
DROP TABLE IF EXISTS Faculty;
DROP TABLE IF EXISTS Course;
DROP TABLE IF EXISTS Department;
DROP TABLE IF EXISTS College_Contact;
DROP TABLE IF EXISTS College;
