const oracledb = require("oracledb");
const { executeQuery } = require("../utils/query");

async function addProgressReport(req, res, next) {
  try {
    const { year, grade, rank, studentId } = req.body;

    if (!year || !grade || !studentId) {
      return res.status(400).json({ success: false, message: "year, grade, and studentId are required" });
    }

    const result = await executeQuery(
      `INSERT INTO Progress_Report (Year, Grade, Rank, Student_ID)
       VALUES (:year, :grade, :rank, :studentId)
       RETURNING Report_ID INTO :reportId`,
      {
        year: Number(year),
        grade,
        rank: rank ? Number(rank) : null,
        studentId: Number(studentId),
        reportId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    res.status(201).json({
      success: true,
      message: "Progress report added successfully",
      reportId: result.outBinds.reportId[0]
    });
  } catch (error) {
    next(error);
  }
}

async function getProgressReports(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT p.Report_ID,
              p.Year,
              p.Grade,
              p.Rank,
              p.Student_ID,
              s.Name AS Student_Name
       FROM Progress_Report p
       JOIN Student s ON p.Student_ID = s.Student_ID
       ORDER BY p.Report_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addProgressReport,
  getProgressReports
};
