const { executeQuery } = require("../utils/query");

async function addFaculty(req, res, next) {
  try {
    const { name, designation, qualification, address, contactNo, collegeId } = req.body;

    if (!name || !designation || !collegeId) {
      return res.status(400).json({ success: false, message: "name, designation, and collegeId are required" });
    }

    const result = await executeQuery(
      "INSERT INTO Faculty (Name, Designation, Qualification, Address, Contact_No, College_ID) VALUES (?, ?, ?, ?, ?, ?)",
      [name, designation, qualification || null, address || null, contactNo || null, Number(collegeId)]
    );

    res.status(201).json({
      success: true,
      message: "Faculty added successfully",
      facultyId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function getFaculty(req, res, next) {
  try {
    const result = await executeQuery(
            `SELECT f.Faculty_ID AS FACULTY_ID,
              f.Name AS NAME,
              f.Designation AS DESIGNATION,
              f.Qualification AS QUALIFICATION,
              f.Address AS ADDRESS,
              f.Contact_No AS CONTACT_NO,
              f.College_ID AS COLLEGE_ID,
              c.Name AS COLLEGE_NAME
       FROM Faculty f
       JOIN College c ON f.College_ID = c.College_ID
       ORDER BY f.Faculty_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addFaculty,
  getFaculty
};
