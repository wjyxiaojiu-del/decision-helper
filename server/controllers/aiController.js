const { analyzeDecision } = require('../services/llm');

exports.analyze = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ code: 400, message: 'title 为必填' });
    }
    const result = await analyzeDecision(title, description || '');
    res.json({ code: 0, data: result });
  } catch (err) { next(err); }
};
