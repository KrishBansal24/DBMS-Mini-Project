const oracledb = require("oracledb");
const { executeQuery } = require("../utils/query");

async function addCourse(req, res, next) {
  try {
    const { courseTitle, year, deptId } = req.body;

    if (!courseTitle || !year || !deptId) {
      return res.status(400).json({ success: false, message: "courseTitle, year, and deptId are required" });
    }

    const result = await executeQuery(
      `INSERT INTO Course (Course_Title, Year, Dept_ID)
       VALUES (:courseTitle, :year, :deptId)
       RETURNING Course_ID INTO :courseId`,
      {
        courseTitle,
        year: Number(year),
        deptId: Number(deptId),
        courseId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER }
      }
    );

    res.status(201).json({
      success: true,
      message: "Course added successfully",
      courseId: result.outBinds.courseId[0]
    });
  } catch (error) {
    next(error);
  }
}

async function getCourses(req, res, next) {
  try {
    const result = await executeQuery(
      `SELECT c.Course_ID,
              c.Course_Title,
              c.Year,
              c.Dept_ID,
              d.Dept_Name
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
