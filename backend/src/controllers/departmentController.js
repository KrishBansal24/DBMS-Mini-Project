const { executeQuery } = require("../utils/query");

async function addDepartment(req, res, next) {
  try {
    const { deptName, contactNo, hod, collegeId } = req.body;

    if (!deptName || !collegeId) {
      return res.status(400).json({ success: false, message: "deptName and collegeId are required" });
    }

    const result = await executeQuery(
      "INSERT INTO Department (Dept_Name, Contact_No, HOD, College_ID) VALUES (?, ?, ?, ?)",
      [deptName, contactNo || null, hod || null, Number(collegeId)]
    );

    res.status(201).json({
      success: true,
      message: "Department added successfully",
      deptId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function getDepartments(req, res, next) {
  try {
    const result = await executeQuery(
            `SELECT d.Dept_ID AS DEPT_ID,
              d.Dept_Name AS DEPT_NAME,
              d.Contact_No AS CONTACT_NO,
              d.HOD AS HOD,
              d.College_ID AS COLLEGE_ID,
              c.Name AS COLLEGE_NAME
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
