-- University Management System Schema (MySQL 8+)
-- Run this script once to create all tables.

CREATE TABLE College (
  College_ID INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(120) NOT NULL,
  Address VARCHAR(250) NOT NULL,
  CONSTRAINT uq_college_name UNIQUE (Name)
);

CREATE TABLE College_Contact (
  Contact_No VARCHAR(15) NOT NULL,
  College_ID INT NOT NULL,
  CONSTRAINT pk_college_contact PRIMARY KEY (Contact_No, College_ID),
  CONSTRAINT fk_college_contact_college
    FOREIGN KEY (College_ID)
    REFERENCES College (College_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_college_contact_format CHECK (Contact_No REGEXP '^[0-9]{10,15}$')
);

CREATE TABLE Department (
  Dept_ID INT AUTO_INCREMENT PRIMARY KEY,
  Dept_Name VARCHAR(120) NOT NULL,
  Contact_No VARCHAR(15),
  HOD VARCHAR(120),
  College_ID INT NOT NULL,
  CONSTRAINT fk_department_college
    FOREIGN KEY (College_ID)
    REFERENCES College (College_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_department_contact_format CHECK (Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$')
);

CREATE TABLE Course (
  Course_ID INT AUTO_INCREMENT PRIMARY KEY,
  Course_Title VARCHAR(150) NOT NULL,
  Year TINYINT NOT NULL,
  Dept_ID INT NOT NULL,
  CONSTRAINT fk_course_department
    FOREIGN KEY (Dept_ID)
    REFERENCES Department (Dept_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_course_year CHECK (Year BETWEEN 1 AND 6)
);

CREATE TABLE Faculty (
  Faculty_ID INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(120) NOT NULL,
  Designation VARCHAR(80) NOT NULL,
  Qualification VARCHAR(120),
  Address VARCHAR(250),
  Contact_No VARCHAR(15),
  College_ID INT NOT NULL,
  CONSTRAINT fk_faculty_college
    FOREIGN KEY (College_ID)
    REFERENCES College (College_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_faculty_contact_format CHECK (Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$')
);

CREATE TABLE Student (
  Student_ID INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(120) NOT NULL,
  Year TINYINT NOT NULL,
  Contact_No VARCHAR(15),
  Address VARCHAR(250),
  Dept_ID INT NOT NULL,
  CONSTRAINT fk_student_department
    FOREIGN KEY (Dept_ID)
    REFERENCES Department (Dept_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_student_year CHECK (Year BETWEEN 1 AND 6),
  CONSTRAINT ck_student_contact_format CHECK (Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$')
);

CREATE TABLE Progress_Report (
  Report_ID INT AUTO_INCREMENT PRIMARY KEY,
  Year TINYINT NOT NULL,
  Grade VARCHAR(2) NOT NULL,
  Student_Rank INT,
  Student_ID INT NOT NULL,
  CONSTRAINT fk_progress_student
    FOREIGN KEY (Student_ID)
    REFERENCES Student (Student_ID)
    ON DELETE CASCADE,
  CONSTRAINT ck_progress_year CHECK (Year BETWEEN 1 AND 6),
  CONSTRAINT ck_progress_grade CHECK (Grade IN ('A+', 'A', 'B+', 'B', 'C', 'D', 'F')),
  CONSTRAINT ck_progress_rank CHECK (Student_Rank IS NULL OR Student_Rank > 0)
);

CREATE TABLE Teaches (
  Faculty_ID INT NOT NULL,
  Course_ID INT NOT NULL,
  CONSTRAINT pk_teaches PRIMARY KEY (Faculty_ID, Course_ID),
  CONSTRAINT fk_teaches_faculty
    FOREIGN KEY (Faculty_ID)
    REFERENCES Faculty (Faculty_ID)
    ON DELETE CASCADE,
  CONSTRAINT fk_teaches_course
    FOREIGN KEY (Course_ID)
    REFERENCES Course (Course_ID)
    ON DELETE CASCADE
);
