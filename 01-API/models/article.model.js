const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  content: { type: String },
  category: { type: String },
  brand: { type: String },
  price: { type: Number, required: true },
  picture: { type: String, required: true },
  img1: { type: String },
  img2: { type: String },
  img3: { type: String },
  img4: { type: String },
  status: { type: Boolean, default: true },
  stock: { type: Number, default: 0 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  avis: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Avis' }]
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);
