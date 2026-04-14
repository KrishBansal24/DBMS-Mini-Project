const oracledb = require("oracledb");
const { executeQuery } = require("../utils/query");

async function addFaculty(req, res, next) {
  try {
    const { name, designation, qualification, address, contactNo, collegeId } = req.body;

    if (!name || !designation || !collegeId) {
      return res.status(400).json({ success: false, message: "name, designation, and collegeId are required" });
    }

    const result = await executeQuery(
      `INSERT INTO Faculty (Name, Designation, Qualification, Address, Contact_No, College_ID)
       VALUES (:name, :designation, :qualification, :address, :contactNo, :collegeId)
       RETURNING Faculty_ID INTO :facultyId`,
      {
        name,
        designation,
        qualification: qualification || null,
        address: address || null,
        contactNo: contactNo || null,
        collegeId: Number(collegeId),
        facultyId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    res.status(201).json({
      success: true,
      message: "Faculty added successfully",
      facultyId: result.outBinds.facultyId[0]
    });
  } catch (error) {
    next(error);
  }
}

async function getFaculty(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT f.Faculty_ID,
              f.Name,
              f.Designation,
              f.Qualification,
              f.Address,
              f.Contact_No,
              f.College_ID,
              c.Name AS College_Name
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
