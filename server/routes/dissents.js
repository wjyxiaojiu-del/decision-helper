const router = require('express').Router();
const ctrl = require('../controllers/dissentController');
router.get('/:decisionId', ctrl.getByDecision);
router.post('/', ctrl.create);
router.put('/:id', ctrl.updateAdopted);
module.exports = router;
