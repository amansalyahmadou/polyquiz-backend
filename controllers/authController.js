const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Connexion / Inscription du joueur
const login = async (req, res) => {
  try {
    let { pseudo } = req.body;
    
    if (!pseudo || pseudo.trim() === '') {
      return res.status(400).json({ message: 'Le pseudo est requis' });
    }
    
    pseudo = pseudo.trim().toLowerCase();
    
    // Vérifier si l'utilisateur existe
    let user = await User.findOne({ pseudo });
    
    if (!user) {
      // Créer un nouvel utilisateur
      user = new User({ pseudo, bestScore: 0 });
      await user.save();
      console.log(`📝 Nouveau joueur créé: ${pseudo}`);
    }
    
    // Générer le token JWT
    const token = jwt.sign(
      { id: user._id, pseudo: user.pseudo },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );
    
    res.status(200).json({
      token,
      user: {
        id: user._id,
        pseudo: user.pseudo,
        bestScore: user.bestScore
      }
    });
    
  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { login };