const ProductSchema = require("./ProductSchema");
const { connectFlipkart } = require("../db");

module.exports = connectFlipkart.model("Product", ProductSchema);
