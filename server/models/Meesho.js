const ProductSchema = require("./ProductSchema");
const { connectMeesho } = require("../db");

module.exports = connectMeesho.model("Product", ProductSchema);
