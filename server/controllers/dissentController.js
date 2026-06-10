const db = require('../config/db');

exports.getByDecision = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM dissents WHERE decision_id = ? ORDER BY created_at DESC',
      [req.params.decisionId]
    );
    res.json({ code: 0, data: rows });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { decision_id, content, author } = req.body;
    if (!decision_id || !content) {
      return res.status(400).json({ code: 400, message: 'decision_id 和 content 为必填' });
    }
    const [result] = await db.query(
      'INSERT INTO dissents (decision_id, content, author) VALUES (?, ?, ?)',
      [decision_id, content, author || '']
    );
    const [rows] = await db.query('SELECT * FROM dissents WHERE id = ?', [result.insertId]);
    res.status(201).json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};

exports.updateAdopted = async (req, res, next) => {
  try {
    const { adopted } = req.body;
    await db.query('UPDATE dissents SET adopted = ? WHERE id = ?', [adopted ? 1 : 0, req.params.id]);
    const [rows] = await db.query('SELECT * FROM dissents WHERE id = ?', [req.params.id]);
    if (rows.length > 0) {
      const [adoptedRows] = await db.query(
        'SELECT COUNT(*) as cnt FROM dissents WHERE decision_id = ? AND adopted = 1',
        [rows[0].decision_id]
      );
      await db.query(
        'UPDATE decisions SET dissent_adopted = ? WHERE id = ?',
        [adoptedRows[0].cnt > 0 ? 1 : 0, rows[0].decision_id]
      );
    }
    res.json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};
