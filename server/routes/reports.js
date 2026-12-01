const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/reports/dashboard - Statistics and reports strictly scoped to user's team
router.get('/dashboard', authenticateToken, (req, res) => {
  const isProfessor = req.user.role === 'professor';
  const teamId = req.user.team_id;

  // 1. Belt distribution (own team only)
  const beltDistribution = teamId ? db.prepare(`
    SELECT belt, COUNT(*) as count
    FROM users
    WHERE role = 'student' AND team_id = ?
    GROUP BY belt
    ORDER BY 
      CASE belt
        WHEN 'Branca' THEN 1
        WHEN 'Azul' THEN 2
        WHEN 'Roxa' THEN 3
        WHEN 'Marrom' THEN 4
        WHEN 'Preta' THEN 5
        ELSE 6
      END
  `).all(teamId) : [];

  // 2. Attendance ranking / top students (own team only)
  const topAttendees = teamId ? db.prepare(`
    SELECT 
      u.id, u.name, u.belt, u.degrees, u.avatar,
      COUNT(a.id) as attendances_count
    FROM users u
    JOIN attendances a ON a.student_id = u.id AND a.status = 'present'
    WHERE u.role = 'student' AND u.team_id = ?
    GROUP BY u.id
    ORDER BY attendances_count DESC
    LIMIT 5
  `).all(teamId) : [];

  // 3. Total active students, total classes, total attendances (own team only)
  const totalStudents = teamId ? db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student' AND team_id = ?").get(teamId).count : 0;
  const totalClasses = teamId ? db.prepare("SELECT COUNT(*) as count FROM classes WHERE team_id = ?").get(teamId).count : 0;
  const totalAttendances = teamId ? db.prepare(`
    SELECT COUNT(*) as count
    FROM attendances a
    JOIN users u ON a.student_id = u.id
    WHERE a.status = 'present' AND u.team_id = ?
  `).get(teamId).count : 0;
  const totalTutorials = db.prepare("SELECT COUNT(*) as count FROM tutorials").get().count;

  // 4. Attendance history by class date (recent trend, own team only)
  const recentAttendanceTrend = teamId ? db.prepare(`
    SELECT c.date, c.title, COUNT(a.id) as present_count
    FROM classes c
    LEFT JOIN attendances a ON a.class_id = c.id AND a.status = 'present'
    WHERE c.team_id = ?
    GROUP BY c.id
    ORDER BY c.date DESC
    LIMIT 10
  `).all(teamId).reverse() : [];

  // 5. Eligible students for graduation (own team only)
  const allStudents = teamId ? db.prepare(`
    SELECT u.id, u.name, u.belt, u.degrees,
      (SELECT COUNT(*) FROM attendances a WHERE a.student_id = u.id AND a.status = 'present') as total_attendances
    FROM users u
    WHERE u.role = 'student' AND u.team_id = ?
  `).all(teamId) : [];

  const eligibleForGraduation = allStudents.filter(s => {
    let required = 30;
    if (s.belt === 'Azul') required = 60;
    if (s.belt === 'Roxa') required = 80;
    if (s.belt === 'Marrom') required = 100;
    return s.total_attendances >= (s.degrees + 1) * required;
  });

  // 6. Student-specific data if request is by a student
  let studentStats = null;
  if (!isProfessor) {
    const studentId = req.user.id;
    const userAttendanceCount = db.prepare("SELECT COUNT(*) as count FROM attendances WHERE student_id = ? AND status = 'present'").get(studentId).count;
    const userPracticedTechs = db.prepare("SELECT COUNT(*) as count FROM tutorial_bookmarks WHERE user_id = ? AND status = 'practiced'").get(studentId).count;
    const userFavorites = db.prepare("SELECT COUNT(*) as count FROM tutorial_bookmarks WHERE user_id = ? AND status = 'favorite'").get(studentId).count;

    const userAttendancesByMonth = db.prepare(`
      SELECT strftime('%Y-%m', c.date) as month, COUNT(a.id) as count
      FROM attendances a
      JOIN classes c ON a.class_id = c.id
      WHERE a.student_id = ? AND a.status = 'present'
      GROUP BY month
      ORDER BY month ASC
      LIMIT 6
    `).all(studentId);

    const weightHistory = db.prepare(`
      SELECT recorded_at, weight
      FROM physical_records
      WHERE student_id = ?
      ORDER BY recorded_at ASC
    `).all(studentId);

    studentStats = {
      total_attendances: userAttendanceCount,
      practiced_techniques: userPracticedTechs,
      favorite_techniques: userFavorites,
      monthly_attendance: userAttendancesByMonth,
      weight_history: weightHistory
    };
  }

  res.json({
    isProfessor,
    summary: {
      total_students: totalStudents,
      total_classes: totalClasses,
      total_attendances: totalAttendances,
      total_tutorials: totalTutorials,
      eligible_count: eligibleForGraduation.length
    },
    belt_distribution: beltDistribution,
    top_attendees: topAttendees,
    attendance_trend: recentAttendanceTrend,
    eligible_students: eligibleForGraduation,
    student_stats: studentStats
  });
});

module.exports = router;
