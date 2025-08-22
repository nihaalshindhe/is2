const express = require('express');
const router = express.Router();
const { handleCounsel } = require('../controllers/counselController');

router.post('/', handleCounsel);

module.exports = router;
