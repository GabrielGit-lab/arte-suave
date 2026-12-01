const jwt = require('jsonwebtoken');
const { db } = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'arte_suave_bjj_secret_key_2026_super_secure';
const DEMO_EMAILS = ['professor@artesuave.com', 'aluno@artesuave.com'];

function isDemoAccount(email) {
  if (!email) return false;
  return DEMO_EMAILS.includes(email.toLowerCase().trim());
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token de autenticação não fornecido' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Sessão expirada ou token inválido' });
    }

    // Attach live team_id and team_role from DB for tamper-proof multi-tenant isolation
    try {
      const dbUser = db.prepare('SELECT team_id, team_role, role FROM users WHERE id = ?').get(user.id);
      if (dbUser) {
        user.team_id = dbUser.team_id || null;
        user.team_role = dbUser.team_role || (dbUser.role === 'professor' ? 'instructor' : 'student');
        user.role = dbUser.role;
      }
    } catch (dbErr) {
      console.error('Erro ao carregar team_id no middleware:', dbErr.message);
    }

    // Flag demo account
    if (isDemoAccount(user.email)) {
      user.is_demo = true;
    }

    req.user = user;

    // Allow demo professor to customize team crest/logo and team details, block other mutations
    const isTeamLogoOrInfoUpdate =
      user.role === 'professor' &&
      req.method.toUpperCase() === 'PUT' &&
      (req.originalUrl === '/api/teams/my-team/logo' || req.originalUrl === '/api/teams/my-team');

    // Block any other mutation operations (POST, PUT, PATCH, DELETE) for demo accounts
    if (user.is_demo && !isTeamLogoOrInfoUpdate && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method.toUpperCase())) {
      return res.status(403).json({
        error: '⚠️ Modo Demonstração: você pode explorar todas as telas da plataforma, mas alterações de dados estão bloqueadas para proteger a academia.',
        isDemoBlocked: true
      });
    }

    next();
  });
}

function requireProfessor(req, res, next) {
  if (!req.user || req.user.role !== 'professor') {
    return res.status(403).json({ error: 'Acesso restrito a professores e mestres' });
  }
  next();
}

module.exports = {
  JWT_SECRET,
  DEMO_EMAILS,
  isDemoAccount,
  authenticateToken,
  requireProfessor,
};

