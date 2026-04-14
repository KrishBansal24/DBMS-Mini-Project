const fs = require("fs");
const path = require("path");
const { executeQuery } = require("../utils/query");

const ORA_TABLE_EXISTS = "ORA-00955";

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
        await executeQuery(statement, {}, { autoCommit: false });
        executed.push({ statement: statement.slice(0, 60), status: "created" });
      } catch (error) {
        if (error.message.includes(ORA_TABLE_EXISTS)) {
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
      `MERGE INTO College c
       USING (SELECT 1 AS College_ID, 'National Tech University' AS Name, 'Main Campus Road' AS Address FROM dual) src
       ON (c.College_ID = src.College_ID)
       WHEN NOT MATCHED THEN
         INSERT (College_ID, Name, Address)
         VALUES (src.College_ID, src.Name, src.Address)`
    );

    await executeQuery(
      `MERGE INTO College_Contact cc
       USING (SELECT '9876543210' AS Contact_No, 1 AS College_ID FROM dual) src
       ON (cc.Contact_No = src.Contact_No AND cc.College_ID = src.College_ID)
       WHEN NOT MATCHED THEN
         INSERT (Contact_No, College_ID)
         VALUES (src.Contact_No, src.College_ID)`
    );

    await executeQuery(
      `MERGE INTO Department d
       USING (SELECT 1 AS Dept_ID, 'Computer Science' AS Dept_Name, '9123456789' AS Contact_No, 'Dr. Sharma' AS HOD, 1 AS College_ID FROM dual) src
       ON (d.Dept_ID = src.Dept_ID)
       WHEN NOT MATCHED THEN
         INSERT (Dept_ID, Dept_Name, Contact_No, HOD, College_ID)
         VALUES (src.Dept_ID, src.Dept_Name, src.Contact_No, src.HOD, src.College_ID)`
    );

    await executeQuery(
      `MERGE INTO Course c
       USING (SELECT 1 AS Course_ID, 'Database Management Systems' AS Course_Title, 2 AS Year, 1 AS Dept_ID FROM dual) src
       ON (c.Course_ID = src.Course_ID)
       WHEN NOT MATCHED THEN
         INSERT (Course_ID, Course_Title, Year, Dept_ID)
         VALUES (src.Course_ID, src.Course_Title, src.Year, src.Dept_ID)`
    );

    await executeQuery(
      `MERGE INTO Faculty f
       USING (SELECT 1 AS Faculty_ID, 'Anita Mehta' AS Name, 'Professor' AS Designation, 'PhD' AS Qualification, 'Faculty Housing Block A' AS Address, '9988776655' AS Contact_No, 1 AS College_ID FROM dual) src
       ON (f.Faculty_ID = src.Faculty_ID)
       WHEN NOT MATCHED THEN
         INSERT (Faculty_ID, Name, Designation, Qualification, Address, Contact_No, College_ID)
         VALUES (src.Faculty_ID, src.Name, src.Designation, src.Qualification, src.Address, src.Contact_No, src.College_ID)`
    );

    await executeQuery(
      `MERGE INTO Student s
       USING (SELECT 1 AS Student_ID, 'Rahul Verma' AS Name, 2 AS Year, '9012345678' AS Contact_No, 'City Hostel' AS Address, 1 AS Dept_ID FROM dual) src
       ON (s.Student_ID = src.Student_ID)
       WHEN NOT MATCHED THEN
         INSERT (Student_ID, Name, Year, Contact_No, Address, Dept_ID)
         VALUES (src.Student_ID, src.Name, src.Year, src.Contact_No, src.Address, src.Dept_ID)`
    );

    await executeQuery(
      `MERGE INTO Progress_Report p
       USING (SELECT 1 AS Report_ID, 2 AS Year, 'A' AS Grade, 5 AS Rank, 1 AS Student_ID FROM dual) src
       ON (p.Report_ID = src.Report_ID)
       WHEN NOT MATCHED THEN
         INSERT (Report_ID, Year, Grade, Rank, Student_ID)
         VALUES (src.Report_ID, src.Year, src.Grade, src.Rank, src.Student_ID)`
    );

    await executeQuery(
      `MERGE INTO Teaches t
       USING (SELECT 1 AS Faculty_ID, 1 AS Course_ID FROM dual) src
       ON (t.Faculty_ID = src.Faculty_ID AND t.Course_ID = src.Course_ID)
       WHEN NOT MATCHED THEN
         INSERT (Faculty_ID, Course_ID)
         VALUES (src.Faculty_ID, src.Course_ID)`
    );

    res.json({ success: true, message: "Sample data inserted successfully" });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  initSchema,
  seedSampleData
};
