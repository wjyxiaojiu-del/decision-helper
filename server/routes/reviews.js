const router = require('express').Router();
const ctrl = require('../controllers/reviewController');
router.get('/', ctrl.list);
router.get('/overdue', ctrl.overdue);
router.get('/by-decision/:decisionId', ctrl.getByDecision);
router.post('/', ctrl.create);
module.exports = router;
