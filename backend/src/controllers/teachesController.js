const { executeQuery } = require("../utils/query");

async function assignFacultyToCourse(req, res, next) {
  try {
    const { facultyId, courseId } = req.body;

    if (!facultyId || !courseId) {
      return res.status(400).json({ success: false, message: "facultyId and courseId are required" });
    }

    await executeQuery(
      `INSERT INTO Teaches (Faculty_ID, Course_ID)
       VALUES (:facultyId, :courseId)`,
      {
        facultyId: Number(facultyId),
        courseId: Number(courseId)
      }
    );

    res.status(201).json({ success: true, message: "Faculty assigned to course successfully" });
  } catch (error) {
    next(error);
  }
}

async function getTeachingAssignments(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT t.Faculty_ID,
              f.Name AS Faculty_Name,
              t.Course_ID,
              c.Course_Title
       FROM Teaches t
       JOIN Faculty f ON t.Faculty_ID = f.Faculty_ID
       JOIN Course c ON t.Course_ID = c.Course_ID
       ORDER BY t.Faculty_ID, t.Course_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  assignFacultyToCourse,
  getTeachingAssignments
};
