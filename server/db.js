const mongoose = require("mongoose");

const connectAmazon = mongoose.createConnection("mongodb://127.0.0.1:27017/amazon_db");
const connectFlipkart = mongoose.createConnection("mongodb://127.0.0.1:27017/flipkart_db");
const connectMeesho = mongoose.createConnection("mongodb://127.0.0.1:27017/meesho_db");

module.exports = { connectAmazon, connectFlipkart, connectMeesho };
