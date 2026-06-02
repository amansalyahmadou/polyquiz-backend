const Question = require('../models/Question');
const User = require('../models/User');

// Récupérer toutes les questions (publique)
const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find();
    res.status(200).json(questions);
  } catch (error) {
    console.error('Erreur getQuestions:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Mettre à jour le score (protégée)
const updateScore = async (req, res) => {
  try {
    const { score } = req.body;
    const userId = req.user.id;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    if (score > user.bestScore) {
      user.bestScore = score;
      await user.save();
      return res.status(200).json({ message: 'Nouveau record !', bestScore: user.bestScore });
    }
    
    res.status(200).json({ message: 'Score non amélioré', bestScore: user.bestScore });
  } catch (error) {
    console.error('Erreur updateScore:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Récupérer le leaderboard (TOP 10)
const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await User.find()
      .sort({ bestScore: -1 })
      .limit(10)
      .select('pseudo bestScore -_id');
    
    res.status(200).json(leaderboard);
  } catch (error) {
    console.error('Erreur getLeaderboard:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { getQuestions, updateScore, getLeaderboard };