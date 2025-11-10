const User = require('../models/user.model');

// Création d'un nouvel utilisateur
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Récupération de tous les utilisateurs
exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Récupération d'un utilisateur par ID
exports.getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
};

// Mise à jour d'un utilisateur par ID
exports.updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
};

// Suppression d'un utilisateur par ID
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Utilisateur supprimé' });
};
