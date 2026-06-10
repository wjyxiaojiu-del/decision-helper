const router = require('express').Router();
const ctrl = require('../controllers/analyticsController');
router.get('/overview', ctrl.overview);
module.exports = router;
