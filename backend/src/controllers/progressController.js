const { executeQuery } = require("../utils/query");

async function addProgressReport(req, res, next) {
  try {
    const { year, grade, rank, studentId } = req.body;

    if (!year || !grade || !studentId) {
      return res.status(400).json({ success: false, message: "year, grade, and studentId are required" });
    }

    const result = await executeQuery(
      "INSERT INTO Progress_Report (Year, Grade, Student_Rank, Student_ID) VALUES (?, ?, ?, ?)",
      [Number(year), grade, rank ? Number(rank) : null, Number(studentId)]
    );

    res.status(201).json({
      success: true,
      message: "Progress report added successfully",
      reportId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function getProgressReports(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT p.Report_ID AS REPORT_ID,
              p.Year AS YEAR,
              p.Grade AS GRADE,
              p.Student_Rank AS STUDENT_RANK,
              p.Student_ID AS STUDENT_ID,
              s.Name AS STUDENT_NAME
       FROM Progress_Report p
       JOIN Student s ON p.Student_ID = s.Student_ID
       ORDER BY p.Report_ID`
    );

    const data = result.rows.map((row) => ({
      ...row,
      RANK: row.STUDENT_RANK
    }));

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addProgressReport,
  getProgressReports
};
