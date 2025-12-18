const ProductSchema = require("./ProductSchema");
const { connectAmazon } = require("../db");

module.exports = connectAmazon.model("Product", ProductSchema);
