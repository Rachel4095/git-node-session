
const mongoose = require("mongoose")
const productsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['סבונים', 'קרמים', 'בישום', 'נרות', 'מתנות', 'אחר'], // לדוגמה: 'סבונים', 'קרמים', 'בישום', 'מתנות'
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  imageUrl: {
    type: String, // קישור לתמונה של המוצר
    required: true
  }
  ,
  rating: {
    type: Number,
    max:5
  },
  inventoryStatus: {
    type: String,
    enum: ['INSTOCK', 'LOWSTOCK', 'OUTOFSTOCK'],
  },

}, { timestamps: true })


module.exports = mongoose.model('Products', productsSchema)