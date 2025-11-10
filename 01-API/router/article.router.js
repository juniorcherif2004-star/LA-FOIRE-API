const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Article = require('../models/article.model');

//  Configuration de Multer 
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// === ROUTES ===

// CREATE (avec images)
router.post('/', upload.fields([
  { name: 'picture', maxCount: 1 },
  { name: 'img1', maxCount: 1 },
  { name: 'img2', maxCount: 1 },
  { name: 'img3', maxCount: 1 },
  { name: 'img4', maxCount: 1 }
]), async (req, res) => {
  try {
    const files = req.files;
    const data = {
      ...req.body,
      picture: files.picture ? files.picture[0].path : null,
      img1: files.img1 ? files.img1[0].path : null,
      img2: files.img2 ? files.img2[0].path : null,
      img3: files.img3 ? files.img3[0].path : null,
      img4: files.img4 ? files.img4[0].path : null
    };
    const article = await Article.create(data);
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ all
router.get('/', async (req, res) => {
  const articles = await Article.find().populate('user').populate('avis');
  res.json(articles);
});

// READ one
router.get('/:id', async (req, res) => {
  const article = await Article.findById(req.params.id).populate('user').populate('avis');
  res.json(article);
});

// UPDATE (avec image)
router.put('/:id', upload.fields([
  { name: 'picture', maxCount: 1 },
  { name: 'img1', maxCount: 1 },
  { name: 'img2', maxCount: 1 },
  { name: 'img3', maxCount: 1 },
  { name: 'img4', maxCount: 1 }
]), async (req, res) => {
  const files = req.files;
  const updateData = {
    ...req.body,
    picture: files.picture ? files.picture[0].path : req.body.picture,
    img1: files.img1 ? files.img1[0].path : req.body.img1,
    img2: files.img2 ? files.img2[0].path : req.body.img2,
    img3: files.img3 ? files.img3[0].path : req.body.img3,
    img4: files.img4 ? files.img4[0].path : req.body.img4
  };
  const article = await Article.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json(article);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: 'Article supprimé avec succès' });
});

module.exports = router;
