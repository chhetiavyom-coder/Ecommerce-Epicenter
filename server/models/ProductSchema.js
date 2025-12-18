const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  type: String,
  name: String,
  availability: Boolean,
  price: Number,
  link: String,
  features: Object
});

module.exports = ProductSchema;
