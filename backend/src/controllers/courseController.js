const { executeQuery } = require("../utils/query");

async function addCourse(req, res, next) {
  try {
    const { courseTitle, year, deptId } = req.body;

    if (!courseTitle || !year || !deptId) {
      return res.status(400).json({ success: false, message: "courseTitle, year, and deptId are required" });
    }

    const result = await executeQuery(
      "INSERT INTO Course (Course_Title, Year, Dept_ID) VALUES (?, ?, ?)",
      [courseTitle, Number(year), Number(deptId)]
    );

    res.status(201).json({
      success: true,
      message: "Course added successfully",
      courseId: result.insertId
    });
  } catch (error) {
    next(error);
  }
}

async function getCourses(req, res, next) {
  try {
    const result = await executeQuery(
            `SELECT c.Course_ID AS COURSE_ID,
              c.Course_Title AS COURSE_TITLE,
              c.Year AS YEAR,
              c.Dept_ID AS DEPT_ID,
              d.Dept_Name AS DEPT_NAME
       FROM Course c
       JOIN Department d ON c.Dept_ID = d.Dept_ID
       ORDER BY c.Course_ID`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addCourse,
  getCourses
};
