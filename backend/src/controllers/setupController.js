const fs = require("fs");
const path = require("path");
const { executeQuery } = require("../utils/query");

const MYSQL_TABLE_EXISTS = "ER_TABLE_EXISTS_ERROR";

async function initSchema(req, res, next) {
  try {
    const schemaPath = path.join(__dirname, "../../../database/schema.sql");
    const sqlContent = fs.readFileSync(schemaPath, "utf8");
    const sqlWithoutLineComments = sqlContent
      .split(/\r?\n/)
      .filter((line) => !line.trim().startsWith("--"))
      .join("\n");

    const statements = sqlWithoutLineComments
      .split(";")
      .map((stmt) => stmt.trim())
      .filter(Boolean);

    const executed = [];

    for (const statement of statements) {
      try {
        await executeQuery(statement);
        executed.push({ statement: statement.slice(0, 60), status: "created" });
      } catch (error) {
        if (error.code === MYSQL_TABLE_EXISTS) {
          executed.push({ statement: statement.slice(0, 60), status: "already_exists" });
          continue;
        }
        throw error;
      }
    }

    res.json({ success: true, message: "Schema initialization completed", details: executed });
  } catch (error) {
    next(error);
  }
}

async function seedSampleData(req, res, next) {
  try {
    await executeQuery(
      `INSERT INTO College (College_ID, Name, Address)
       VALUES (1, 'National Tech University', 'Main Campus Road')
       ON DUPLICATE KEY UPDATE Name = VALUES(Name), Address = VALUES(Address)`
    );

    await executeQuery(
      `INSERT INTO College_Contact (Contact_No, College_ID)
       VALUES ('9876543210', 1)
       ON DUPLICATE KEY UPDATE Contact_No = VALUES(Contact_No)`
    );

    await executeQuery(
      `INSERT INTO Department (Dept_ID, Dept_Name, Contact_No, HOD, College_ID)
       VALUES (1, 'Computer Science', '9123456789', 'Dr. Sharma', 1)
       ON DUPLICATE KEY UPDATE Dept_Name = VALUES(Dept_Name), Contact_No = VALUES(Contact_No), HOD = VALUES(HOD), College_ID = VALUES(College_ID)`
    );

    await executeQuery(
      `INSERT INTO Course (Course_ID, Course_Title, Year, Dept_ID)
       VALUES (1, 'Database Management Systems', 2, 1)
       ON DUPLICATE KEY UPDATE Course_Title = VALUES(Course_Title), Year = VALUES(Year), Dept_ID = VALUES(Dept_ID)`
    );

    await executeQuery(
      `INSERT INTO Faculty (Faculty_ID, Name, Designation, Qualification, Address, Contact_No, College_ID)
       VALUES (1, 'Anita Mehta', 'Professor', 'PhD', 'Faculty Housing Block A', '9988776655', 1)
       ON DUPLICATE KEY UPDATE Name = VALUES(Name), Designation = VALUES(Designation), Qualification = VALUES(Qualification), Address = VALUES(Address), Contact_No = VALUES(Contact_No), College_ID = VALUES(College_ID)`
    );

    await executeQuery(
      `INSERT INTO Student (Student_ID, Name, Year, Contact_No, Address, Dept_ID)
       VALUES (1, 'Rahul Verma', 2, '9012345678', 'City Hostel', 1)
       ON DUPLICATE KEY UPDATE Name = VALUES(Name), Year = VALUES(Year), Contact_No = VALUES(Contact_No), Address = VALUES(Address), Dept_ID = VALUES(Dept_ID)`
    );

    await executeQuery(
      `INSERT INTO Progress_Report (Report_ID, Year, Grade, Student_Rank, Student_ID)
       VALUES (1, 2, 'A', 5, 1)
       ON DUPLICATE KEY UPDATE Year = VALUES(Year), Grade = VALUES(Grade), Student_Rank = VALUES(Student_Rank), Student_ID = VALUES(Student_ID)`
    );

    await executeQuery(
      `INSERT INTO Teaches (Faculty_ID, Course_ID)
       VALUES (1, 1)
       ON DUPLICATE KEY UPDATE Faculty_ID = VALUES(Faculty_ID)`
    );

    res.json({ success: true, message: "Sample data inserted successfully" });
  } catch (error) {
    next(error);
  }
}

async function dropSchema(req, res, next) {
  try {
    // Drop in dependency order so foreign keys do not block removal.
    const dropOrder = [
      "Teaches",
      "Progress_Report",
      "Student",
      "Faculty",
      "Course",
      "Department",
      "College_Contact",
      "College"
    ];

    for (const table of dropOrder) {
      await executeQuery(`DROP TABLE IF EXISTS ${table}`);
    }

    res.json({ success: true, message: "Schema deleted successfully" });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  initSchema,
  seedSampleData,
  dropSchema
};
