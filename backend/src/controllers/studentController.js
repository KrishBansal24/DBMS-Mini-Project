const oracledb = require("oracledb");
const { executeQuery } = require("../utils/query");

async function addStudent(req, res, next) {
  try {
    const { name, year, contactNo, address, deptId } = req.body;

    if (!name || !year || !deptId) {
      return res.status(400).json({ success: false, message: "name, year, and deptId are required" });
    }

    const result = await executeQuery(
      `INSERT INTO Student (Name, Year, Contact_No, Address, Dept_ID)
       VALUES (:name, :year, :contactNo, :address, :deptId)
       RETURNING Student_ID INTO :studentId`,
      {
        name,
        year: Number(year),
        contactNo: contactNo || null,
        address: address || null,
        deptId: Number(deptId),
        studentId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      studentId: result.outBinds.studentId[0]
    });
  } catch (error) {
    next(error);
  }
}

async function getStudents(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT s.Student_ID,
              s.Name,
              s.Year,
              s.Contact_No,
              s.Address,
              s.Dept_ID,
              d.Dept_Name
       FROM Student s
       JOIN Department d ON s.Dept_ID = d.Dept_ID
       ORDER BY s.Student_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    const { name, year, contactNo, address, deptId } = req.body;

    const result = await executeQuery(
      `UPDATE Student
       SET Name = :name,
           Year = :year,
           Contact_No = :contactNo,
           Address = :address,
           Dept_ID = :deptId
       WHERE Student_ID = :id`,
      {
        id: Number(id),
        name,
        year: Number(year),
        contactNo: contactNo || null,
        address: address || null,
        deptId: Number(deptId)
      }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, message: "Student updated successfully" });
  } catch (error) {
    next(error);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;

    const result = await executeQuery(
      "DELETE FROM Student WHERE Student_ID = :id",
      { id: Number(id) }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent
};
