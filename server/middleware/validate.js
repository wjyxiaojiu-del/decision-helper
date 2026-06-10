function validateBody(requiredFields) {
  return (req, res, next) => {
    const missing = requiredFields.filter(f => req.body[f] === undefined || req.body[f] === '');
    if (missing.length > 0) {
      return res.status(400).json({
        code: 400,
        message: `缺少必填字段: ${missing.join(', ')}`
      });
    }
    next();
  };
}
module.exports = { validateBody };
