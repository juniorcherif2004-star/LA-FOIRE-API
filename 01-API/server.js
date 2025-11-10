// Import des modules nécessaires
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

// Initialisation de l’application Express
const app = express();

// Middleware pour lire le JSON dans les requêtes
app.use(express.json());
app.use('/uploads', express.static('uploads'));


// Connexion à MongoDB
connectDB();

// Déclaration des routes principales
app.use('/api/users', require('./router/user.router'));
app.use('/api/articles', require('./router/article.router'));
app.use('/api/avis', require('./router/avis.router'));

// Définir le port
const PORT = process.env.PORT || 8080;

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(` Serveur LA FOIRE actif sur http://localhost:${PORT}`);
});
