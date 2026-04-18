# Constraints Used in This Project (Detailed)

This document explains all constraints used in the University Management System schema.
Main schema reference: database/schema.sql

## 1) Primary Key Constraints

Primary Keys uniquely identify each row in a table and do not allow NULL values.

- College:
  - Column: College_ID
  - Purpose: Unique identity for each college.

- College_Contact:
  - Composite PK: (Contact_No, College_ID)
  - Purpose: A college can have multiple contacts, and the same number cannot repeat for the same college row.

- Department:
  - Column: Dept_ID
  - Purpose: Unique identity for each department.

- Course:
  - Column: Course_ID
  - Purpose: Unique identity for each course.

- Faculty:
  - Column: Faculty_ID
  - Purpose: Unique identity for each faculty record.

- Student:
  - Column: Student_ID
  - Purpose: Unique identity for each student.

- Progress_Report:
  - Column: Report_ID
  - Purpose: Unique identity for each progress report entry.

- Teaches:
  - Composite PK: (Faculty_ID, Course_ID)
  - Purpose: Prevent duplicate faculty-course assignment pairs.

## 2) Foreign Key Constraints

Foreign Keys maintain referential integrity between related tables.
All foreign keys in this schema use ON DELETE CASCADE.

- fk_college_contact_college:
  - Table: College_Contact
  - Column: College_ID
  - References: College(College_ID)
  - Effect: If a college is deleted, its contact rows are deleted automatically.

- fk_department_college:
  - Table: Department
  - Column: College_ID
  - References: College(College_ID)
  - Effect: Deleting a college deletes its departments.

- fk_course_department:
  - Table: Course
  - Column: Dept_ID
  - References: Department(Dept_ID)
  - Effect: Deleting a department deletes its courses.

- fk_faculty_college:
  - Table: Faculty
  - Column: College_ID
  - References: College(College_ID)
  - Effect: Deleting a college deletes related faculty records.

- fk_student_department:
  - Table: Student
  - Column: Dept_ID
  - References: Department(Dept_ID)
  - Effect: Deleting a department deletes its students.

- fk_progress_student:
  - Table: Progress_Report
  - Column: Student_ID
  - References: Student(Student_ID)
  - Effect: Deleting a student deletes their progress reports.

- fk_teaches_faculty:
  - Table: Teaches
  - Column: Faculty_ID
  - References: Faculty(Faculty_ID)
  - Effect: Deleting a faculty record removes its teaching assignments.

- fk_teaches_course:
  - Table: Teaches
  - Column: Course_ID
  - References: Course(Course_ID)
  - Effect: Deleting a course removes its teaching assignments.

## 3) Unique Constraints

Unique constraints prevent duplicate values in specified columns.

- uq_college_name:
  - Table: College
  - Column: Name
  - Purpose: Prevent duplicate college names.

## 4) Check Constraints

Check constraints enforce business rules on values.

- ck_college_contact_format:
  - Table: College_Contact
  - Rule: Contact_No must match 10 to 15 digits.
  - Expression: Contact_No REGEXP '^[0-9]{10,15}$'

- ck_department_contact_format:
  - Table: Department
  - Rule: Contact_No can be NULL, otherwise must match 10 to 15 digits.
  - Expression: Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$'

- ck_course_year:
  - Table: Course
  - Rule: Year must be between 1 and 6.
  - Expression: Year BETWEEN 1 AND 6

- ck_faculty_contact_format:
  - Table: Faculty
  - Rule: Contact_No can be NULL, otherwise must match 10 to 15 digits.
  - Expression: Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$'

- ck_student_year:
  - Table: Student
  - Rule: Year must be between 1 and 6.
  - Expression: Year BETWEEN 1 AND 6

- ck_student_contact_format:
  - Table: Student
  - Rule: Contact_No can be NULL, otherwise must match 10 to 15 digits.
  - Expression: Contact_No IS NULL OR Contact_No REGEXP '^[0-9]{10,15}$'

- ck_progress_year:
  - Table: Progress_Report
  - Rule: Year must be between 1 and 6.
  - Expression: Year BETWEEN 1 AND 6

- ck_progress_grade:
  - Table: Progress_Report
  - Rule: Grade must be one of: A+, A, B+, B, C, D, F.
  - Expression: Grade IN ('A+', 'A', 'B+', 'B', 'C', 'D', 'F')

- ck_progress_rank:
  - Table: Progress_Report
  - Rule: Student_Rank can be NULL, otherwise must be greater than 0.
  - Expression: Student_Rank IS NULL OR Student_Rank > 0

## 5) Why These Constraints Matter

- Data quality:
  - Prevents invalid or duplicate data from being inserted.

- Referential integrity:
  - Ensures child records always point to valid parent records.

- Consistency in business rules:
  - Standardizes year ranges, grade values, and contact number format.

- Safe cleanup behavior:
  - ON DELETE CASCADE prevents orphan rows when parent rows are removed.

## 6) Practical Notes

- MySQL version:
  - CHECK constraints are enforced in MySQL 8.0.16+.

- API behavior:
  - If any constraint is violated, insert/update queries fail and backend returns an error response.

- Deletion endpoint:
  - The project also supports dropping all schema tables via setup route, but this is outside table-level constraints.
