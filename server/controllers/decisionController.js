const db = require('../config/db');

exports.list = async (req, res, next) => {
  try {
    const { status, severity, search, page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    let where = [];
    let params = [];
    if (status) { where.push('status = ?'); params.push(status); }
    if (severity) { where.push('severity = ?'); params.push(severity); }
    if (search) {
      where.push('(title LIKE ? OR description LIKE ? OR owner LIKE ?)');
      const s = `%${search}%`;
      params.push(s, s, s);
    }
    const whereClause = where.length > 0 ? 'WHERE ' + where.join(' AND ') : '';
    const [rows] = await db.query(
      `SELECT * FROM decisions ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );
    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) as total FROM decisions ${whereClause}`, params
    );
    res.json({ code: 0, data: rows, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM decisions WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ code: 404, message: '决策不存在' });
    res.json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, description, severity, status, assumptions, alternatives, analysis, owner, review_date, quality_score, ai_analysis, dissent_adopted } = req.body;
    const [result] = await db.query(
      `INSERT INTO decisions (title, description, severity, status, assumptions, alternatives, analysis, owner, review_date, quality_score, ai_analysis, dissent_adopted)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description || '', severity || '一般', status || '草稿',
       assumptions ? JSON.stringify(assumptions) : null,
       alternatives ? JSON.stringify(alternatives) : null,
       analysis || '', owner || '', review_date || null,
       quality_score || 0,
       ai_analysis ? JSON.stringify(ai_analysis) : null,
       dissent_adopted ? 1 : 0]
    );
    const [rows] = await db.query('SELECT * FROM decisions WHERE id = ?', [result.insertId]);
    res.status(201).json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const fields = [];
    const params = [];
    const allowed = ['title','description','severity','status','assumptions','alternatives','analysis','owner','review_date','quality_score','ai_analysis','dissent_adopted'];
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        fields.push(`${key} = ?`);
        const val = (key === 'assumptions' || key === 'alternatives' || key === 'ai_analysis')
          ? (req.body[key] ? JSON.stringify(req.body[key]) : null)
          : req.body[key];
        params.push(val);
      }
    }
    if (fields.length === 0) return res.status(400).json({ code: 400, message: '没有要更新的字段' });
    params.push(id);
    await db.query(`UPDATE decisions SET ${fields.join(', ')} WHERE id = ?`, params);
    const [rows] = await db.query('SELECT * FROM decisions WHERE id = ?', [id]);
    res.json({ code: 0, data: rows[0] });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await db.query('UPDATE decisions SET status = ? WHERE id = ?', ['已归档', req.params.id]);
    res.json({ code: 0, message: '已归档' });
  } catch (err) { next(err); }
};
