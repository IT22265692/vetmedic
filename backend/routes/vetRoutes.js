const express = require('express');
const { registerVet, loginVet, getProfile } = require('../controllers/vetController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerVet);
router.post('/login', loginVet);
router.get('/profile', protect, getProfile);

module.exports = router;