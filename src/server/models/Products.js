const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  rating: Number
});

module.exports = mongoose.model("Product", productSchema);