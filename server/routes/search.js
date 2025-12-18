const Amazon = require("../models/Amazon");
const Flipkart = require("../models/Flipkart");
const Meesho = require("../models/Meesho");

module.exports = async (req, res) => {
  try {
    const {
      query,
      type,
      sites,
      MinPrice,
      MaxPrice,
      featureKey,
      featureValue,
      availability
    } = req.query;

    const models = { amazon: Amazon, flipkart: Flipkart, meesho: Meesho };
 
    const selectedSites = sites 
      ? sites.split(",").filter(s => s) 
      : Object.keys(models);

    let results = [];

    for (const site of selectedSites) {
      const Model = models[site];
      if (!Model) continue;

      let filter = {};

  
      if (MinPrice || MaxPrice) {
        filter.price = {};
        if (MinPrice) filter.price.$gte = Number(MinPrice);
        if (MaxPrice) filter.price.$lte = Number(MaxPrice);
      }

      
      let orConditions = [];
      if (query) {
        orConditions.push({ name: { $regex: query, $options: "i" } });
        orConditions.push({ type: { $regex: query, $options: "i" } });
      }

      
      if (type) {
        filter.type = { $regex: type, $options: "i" };
      }

     
      if (orConditions.length > 0) {
        filter.$or = orConditions;
      }

      
      if (featureKey && featureValue) {
        filter[`features.${featureKey}`] = featureValue;
      }

     
      if (availability !== "" && availability !== undefined) {
        filter.availability = availability === "true";
      }

      
      const data = await Model.find(filter);
      results.push(...data.map(d => ({ ...d._doc, site })));
    }

    res.json(results);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
