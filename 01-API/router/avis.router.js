const express = require('express');
const router = express.Router();
const avisCtrl = require('../controllers/avis.controller');

router.post('/', avisCtrl.createAvis);
router.get('/', avisCtrl.getAvis);
router.get('/:id', avisCtrl.getAvisById);
router.put('/:id', avisCtrl.updateAvis);
router.delete('/:id', avisCtrl.deleteAvis);

module.exports = router;
