const mongoose = require('mongoose');
require('dotenv').config();
const Question = require('./models/Question');

const questions = [
  // Formule 1
  { category: 'F1', text: 'Qui a remporté le championnat du monde de F1 2021 ?', options: ['Lewis Hamilton', 'Max Verstappen', 'Valtteri Bottas', 'Sergio Perez'], correctAnswer: 'Max Verstappen' },
  { category: 'F1', text: 'Quelle écurie a dominé les années 2000 avec Michael Schumacher ?', options: ['McLaren', 'Williams', 'Ferrari', 'Renault'], correctAnswer: 'Ferrari' },
  { category: 'F1', text: 'Qui détient le record du plus grand nombre de poles positions en F1 ?', options: ['Ayrton Senna', 'Michael Schumacher', 'Lewis Hamilton', 'Sebastian Vettel'], correctAnswer: 'Lewis Hamilton' },
  // Moto GP
  { category: 'Moto GP', text: 'Quel pilote a le plus de titres mondiaux en Moto GP ?', options: ['Valentino Rossi', 'Marc Marquez', 'Giacomo Agostini', 'Jorge Lorenzo'], correctAnswer: 'Giacomo Agostini' },
  { category: 'Moto GP', text: 'Sur quelle moto Valentino Rossi a-t-il gagné son premier titre Moto GP ?', options: ['Yamaha', 'Honda', 'Ducati', 'Suzuki'], correctAnswer: 'Honda' },
  // NBA
  { category: 'NBA', text: 'Qui est le meilleur marqueur de l\'histoire de la NBA ?', options: ['Kareem Abdul-Jabbar', 'Karl Malone', 'LeBron James', 'Michael Jordan'], correctAnswer: 'LeBron James' },
  { category: 'NBA', text: 'Quelle équipe a gagné le plus de titres NBA ?', options: ['Los Angeles Lakers', 'Boston Celtics', 'Chicago Bulls', 'Golden State Warriors'], correctAnswer: 'Boston Celtics' },
  { category: 'NBA', text: 'Quel joueur est surnommé "The Greek Freak" ?', options: ['Giannis Antetokounmpo', 'Luka Doncic', 'Nikola Jokic', 'Joel Embiid'], correctAnswer: 'Giannis Antetokounmpo' },
  // Manga
  { category: 'Manga', text: 'Dans One Piece, quel est le rêve de Monkey D. Luffy ?', options: ['Devenir le roi des pirates', 'Trouver le One Piece', 'Devenir l\'homme le plus fort du monde', 'Devenir amiral de la marine'], correctAnswer: 'Devenir le roi des pirates' },
  { category: 'Manga', text: 'Quel est le nom du protagoniste de Dragon Ball Z ?', options: ['Vegeta', 'Gohan', 'Son Goku', 'Piccolo'], correctAnswer: 'Son Goku' }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    await Question.deleteMany();
    console.log('🗑️ Anciennes questions supprimées');

    await Question.insertMany(questions);
    console.log(`✅ ${questions.length} questions insérées`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
}

seedDatabase();