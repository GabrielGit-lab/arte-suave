const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { authenticateToken, requireProfessor } = require('../middleware/auth');

// GET /api/students - List students strictly scoped to the user's team (multi-tenant isolation)
router.get('/', authenticateToken, (req, res) => {
  const { search, belt } = req.query;
  const teamId = req.user.team_id;

  if (!teamId) {
    return res.json([]);
  }

  let query = `
    SELECT 
      u.id, u.name, u.email, u.phone, u.birthdate, u.belt, u.degrees, u.academy_join_date, u.avatar, u.emergency_contact,
      u.game_style, u.favorite_position, u.favorite_submission, u.idol, u.bjj_motto, u.team_id, u.team_role,
      t.name as team_name, t.code as team_code, t.logo as team_logo, t.city as team_city, t.state as team_state,
      (SELECT COUNT(*) FROM attendances a WHERE a.student_id = u.id AND a.status = 'present') as total_attendances,
      (SELECT p.weight FROM physical_records p WHERE p.student_id = u.id ORDER BY p.recorded_at DESC, p.id DESC LIMIT 1) as current_weight,
      (SELECT p.height FROM physical_records p WHERE p.student_id = u.id ORDER BY p.recorded_at DESC, p.id DESC LIMIT 1) as current_height,
      (SELECT MAX(g.awarded_date) FROM graduations g WHERE g.student_id = u.id) as last_graduation_date
    FROM users u
    LEFT JOIN teams t ON u.team_id = t.id
    WHERE u.role = 'student' AND u.team_id = ?
  `;
  const params = [teamId];

  if (search) {
    query += ` AND (u.name LIKE ? OR u.email LIKE ?)`;
    params.push(`%${search}%`, `%${search}%`);
  }

  if (belt) {
    query += ` AND u.belt = ?`;
    params.push(belt);
  }

  query += ` ORDER BY u.belt DESC, u.degrees DESC, u.name ASC`;

  const students = db.prepare(query).all(...params);

  // Compute graduation eligibility score
  const enriched = students.map(s => {
    let requiredForNext = 35;
    if (s.belt === 'Azul') requiredForNext = 60;
    if (s.belt === 'Roxa') requiredForNext = 80;
    if (s.belt === 'Marrom') requiredForNext = 100;

    const attendancesInCurrentBelt = s.total_attendances || 0;
    const isEligible = attendancesInCurrentBelt >= (s.degrees + 1) * requiredForNext;

    return {
      ...s,
      is_eligible_for_promotion: isEligible,
      next_goal_attendances: (s.degrees + 1) * requiredForNext,
    };
  });

  res.json(enriched);
});

// GET /api/students/:id - Detailed student profile
router.get('/:id', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.id, 10);

  // Only professor or the student themselves can see full private details
  if (req.user.role !== 'professor' && req.user.id !== studentId) {
    return res.status(403).json({ error: 'Acesso não autorizado a este perfil' });
  }

  const student = db.prepare(`
    SELECT u.id, u.name, u.email, u.role, u.phone, u.birthdate, u.belt, u.degrees, u.academy_join_date, u.avatar, u.emergency_contact,
           u.game_style, u.favorite_position, u.favorite_submission, u.idol, u.bjj_motto, u.team_id, u.team_role, u.created_at,
           t.name as team_name, t.code as team_code, t.logo as team_logo, t.city as team_city, t.state as team_state
    FROM users u
    LEFT JOIN teams t ON u.team_id = t.id
    WHERE u.id = ?
  `).get(studentId);

  if (!student) {
    return res.status(404).json({ error: 'Aluno não encontrado' });
  }

  // Multi-tenant isolation: professors can only view students from their own team
  if (req.user.id !== studentId && student.team_id !== req.user.team_id) {
    return res.status(403).json({ error: 'Acesso negado: este atleta pertence a outra equipe' });
  }

  // Physical history
  const physicalHistory = db.prepare(`
    SELECT id, weight, height, wingspan, body_fat, notes, recorded_at
    FROM physical_records
    WHERE student_id = ?
    ORDER BY recorded_at ASC, id ASC
  `).all(studentId);

  // Graduation history
  const graduationHistory = db.prepare(`
    SELECT g.id, g.belt, g.degrees, g.awarded_date, g.notes, u.name as awarded_by_name
    FROM graduations g
    LEFT JOIN users u ON g.awarded_by_id = u.id
    WHERE g.student_id = ?
    ORDER BY g.awarded_date ASC, g.id ASC
  `).all(studentId);

  // Recent attendances (last 20)
  const recentAttendances = db.prepare(`
    SELECT a.id, a.signed_at, a.status, a.notes, c.title as class_title, c.date as class_date, c.time as class_time, c.class_type,
           inst.name as instructor_name
    FROM attendances a
    JOIN classes c ON a.class_id = c.id
    LEFT JOIN users inst ON a.signed_by_instructor_id = inst.id
    WHERE a.student_id = ?
    ORDER BY c.date DESC, c.time DESC
    LIMIT 20
  `).all(studentId);

  const totalAttendances = db.prepare(`
    SELECT COUNT(*) as count FROM attendances WHERE student_id = ? AND status = 'present'
  `).get(studentId).count;

  res.json({
    ...student,
    physical_history: physicalHistory,
    graduation_history: graduationHistory,
    recent_attendances: recentAttendances,
    total_attendances: totalAttendances
  });
});

// PUT /api/students/:id - Update student info
router.put('/:id', authenticateToken, (req, res) => {
  const studentId = parseInt(req.params.id, 10);

  if (req.user.role !== 'professor' && req.user.id !== studentId) {
    return res.status(403).json({ error: 'Permissão negada' });
  }

  const {
    name,
    phone,
    birthdate,
    avatar,
    emergency_contact,
    belt,
    degrees,
    game_style,
    favorite_position,
    favorite_submission,
    idol,
    bjj_motto
  } = req.body;

  // Only professors can alter belt and degrees directly here (or through graduations route)
  const isProf = req.user.role === 'professor';

  const current = db.prepare('SELECT * FROM users WHERE id = ?').get(studentId);
  if (!current) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  // Multi-tenant isolation: professors can only edit students from their own team
  if (req.user.id !== studentId && current.team_id !== req.user.team_id) {
    return res.status(403).json({ error: 'Acesso negado: este atleta pertence a outra equipe' });
  }

  const newBelt = (isProf && belt !== undefined) ? belt : current.belt;
  const newDegrees = (isProf && degrees !== undefined) ? parseInt(degrees, 10) : current.degrees;

  db.prepare(`
    UPDATE users
    SET name = ?, phone = ?, birthdate = ?, avatar = ?, emergency_contact = ?, belt = ?, degrees = ?,
        game_style = ?, favorite_position = ?, favorite_submission = ?, idol = ?, bjj_motto = ?
    WHERE id = ?
  `).run(
    name || current.name,
    phone !== undefined ? phone : current.phone,
    birthdate !== undefined ? birthdate : current.birthdate,
    avatar !== undefined ? avatar : current.avatar,
    emergency_contact !== undefined ? emergency_contact : current.emergency_contact,
    newBelt,
    newDegrees,
    game_style !== undefined ? game_style : current.game_style,
    favorite_position !== undefined ? favorite_position : current.favorite_position,
    favorite_submission !== undefined ? favorite_submission : current.favorite_submission,
    idol !== undefined ? idol : current.idol,
    bjj_motto !== undefined ? bjj_motto : current.bjj_motto,
    studentId
  );

  const updated = db.prepare(`
    SELECT id, name, email, role, phone, birthdate, belt, degrees, avatar, emergency_contact,
           game_style, favorite_position, favorite_submission, idol, bjj_motto
    FROM users WHERE id = ?
  `).get(studentId);
  res.json(updated);
});

// DELETE /api/students/:id - Delete student (Professor only, strictly own team)
router.delete('/:id', authenticateToken, requireProfessor, (req, res) => {
  const studentId = parseInt(req.params.id, 10);
  const result = db.prepare("DELETE FROM users WHERE id = ? AND role = 'student' AND team_id = ?").run(studentId, req.user.team_id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Aluno não encontrado na sua equipe' });
  }
  res.json({ success: true, message: 'Aluno removido com sucesso' });
});

module.exports = router;
