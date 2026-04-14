const oracledb = require("oracledb");
const { executeQuery } = require("../utils/query");

async function addDepartment(req, res, next) {
  try {
    const { deptName, contactNo, hod, collegeId } = req.body;

    if (!deptName || !collegeId) {
      return res.status(400).json({ success: false, message: "deptName and collegeId are required" });
    }

    const result = await executeQuery(
      `INSERT INTO Department (Dept_Name, Contact_No, HOD, College_ID)
       VALUES (:deptName, :contactNo, :hod, :collegeId)
       RETURNING Dept_ID INTO :deptId`,
      {
        deptName,
        contactNo: contactNo || null,
        hod: hod || null,
        collegeId: Number(collegeId),
        deptId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    res.status(201).json({
      success: true,
      message: "Department added successfully",
      deptId: result.outBinds.deptId[0]
    });
  } catch (error) {
    next(error);
  }
}

async function getDepartments(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT d.Dept_ID,
              d.Dept_Name,
              d.Contact_No,
              d.HOD,
              d.College_ID,
              c.Name AS College_Name
       FROM Department d
       JOIN College c ON d.College_ID = c.College_ID
       ORDER BY d.Dept_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addDepartment,
  getDepartments
};
