const Article = require('../models/article.model');

// Creation d'un nouvel article
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Récupération de tous les articles
exports.getArticles = async (req, res) => {
  const articles = await Article.find().populate('user avis');
  res.json(articles);
};

// Récupération d'un article par ID
exports.getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id).populate('user avis');
  res.json(article);
};

// Mise à jour d'un article par ID
exports.updateArticle = async (req, res) => {
  const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(article);
};

// Suppression d'un article par ID
exports.deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: 'Article supprimé' });
};
