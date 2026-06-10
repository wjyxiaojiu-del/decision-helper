const db = require('../config/db');

exports.overview = async (req, res, next) => {
  try {
    const [[{ avgQuality }]] = await db.query(
      "SELECT COALESCE(AVG(quality_score), 0) as avgQuality FROM decisions WHERE status != '草稿'"
    );
    const [[{ overturnRate }]] = await db.query(
      `SELECT CASE WHEN COUNT(*) = 0 THEN 0
       ELSE ROUND(SUM(CASE WHEN result = '假设推翻' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1)
       END as overturnRate FROM reviews`
    );
    const [[{ dissentRate }]] = await db.query(
      `SELECT CASE WHEN COUNT(*) = 0 THEN 0
       ELSE ROUND(SUM(adopted) * 100.0 / COUNT(*), 1)
       END as dissentRate FROM dissents`
    );
    const [[{ overdueCount }]] = await db.query(
      "SELECT COUNT(*) as overdueCount FROM decisions WHERE status = '已确立' AND review_date IS NOT NULL AND review_date < CURDATE()"
    );
    const [[{ totalDecisions }]] = await db.query('SELECT COUNT(*) as totalDecisions FROM decisions');
    res.json({
      code: 0,
      data: {
        avgQualityScore: Math.round(avgQuality),
        assumptionOverturnRate: overturnRate,
        dissentAdoptedRate: dissentRate,
        overdueCount,
        totalDecisions
      }
    });
  } catch (err) { next(err); }
};
