const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUsers } = require('../controllers/authController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.post('/signup', registerUser);
router.post('/login', authUser);
router.get('/users', protect, getUsers);

module.exports = router;

