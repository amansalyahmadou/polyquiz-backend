const express = require('express');
const router = express.Router();
const { getQuestions, updateScore, getLeaderboard } = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

// Routes publiques
router.get('/questions', getQuestions);
router.get('/leaderboard', getLeaderboard);

// Routes protégées (nécessitent token JWT)
router.post('/score', authMiddleware, updateScore);

module.exports = router;