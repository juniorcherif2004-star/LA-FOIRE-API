const Avis = require('../models/avis.model');

// Création d'un nouvel avis
exports.createAvis = async (req, res) => {
  try {
    const avis = await Avis.create(req.body);
    res.status(201).json(avis);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Récupération de tous les avis
exports.getAvis = async (req, res) => {
  const avis = await Avis.find().populate('user article');
  res.json(avis);
};

// Récupération d'un avis par ID
exports.getAvisById = async (req, res) => {
  const avis = await Avis.findById(req.params.id).populate('user article');
  res.json(avis);
};

// Mise à jour d'un avis par ID
exports.updateAvis = async (req, res) => {
  const avis = await Avis.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(avis);
};

// Suppression d'un avis par ID
exports.deleteAvis = async (req, res) => {
  await Avis.findByIdAndDelete(req.params.id);
  res.json({ message: 'Avis supprimé' });
};
