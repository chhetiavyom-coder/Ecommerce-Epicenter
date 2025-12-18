const express = require("express");
const cors = require("cors");

const searchRoute = require("./routes/search");


const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Ecommerce Epicenter API running");
});

app.get("/api/search", searchRoute);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
