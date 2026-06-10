const db = require('../config/db');

exports.list = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT r.*, d.title as decision_title, d.severity, d.owner
       FROM reviews r JOIN decisions d ON r.decision_id = d.id
       ORDER BY r.created_at DESC`
    );
    res.json({ code: 0, data: rows });
  } catch (err) { next(err); }
};

exports.getByDecision = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM reviews WHERE decision_id = ? ORDER BY created_at DESC',
      [req.params.decisionId]
    );
    res.json({ code: 0, data: rows });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { decision_id, result, quality_score, lessons, next_steps } = req.body;
    if (!decision_id || !result) {
      return res.status(400).json({ code: 400, message: 'decision_id 和 result 为必填' });
    }
    const [reviewResult] = await db.query(
      'INSERT INTO reviews (decision_id, result, quality_score, lessons, next_steps) VALUES (?, ?, ?, ?, ?)',
      [decision_id, result, quality_score || 0, lessons || '', next_steps || '']
    );
    await db.query(
      'UPDATE decisions SET status = ?, quality_score = ? WHERE id = ?',
      ['已复盘', quality_score || 0, decision_id]
    );
    const [rows] = await db.query('SELECT * FROM reviews WHERE id = ?', [reviewResult.insertId]);
    res.status(201).json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};

exports.overdue = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT *, DATEDIFF(CURDATE(), review_date) as overdue_days
       FROM decisions
       WHERE status = '已确立' AND review_date IS NOT NULL AND review_date < CURDATE()
       ORDER BY review_date ASC`
    );
    res.json({ code: 0, data: rows });
  } catch (err) { next(err); }
};
