import axios from "axios";
import { useState } from "react";
import "./App.css";

const featureOptions = {
  laptop: {
    ram: ["8GB", "16GB"],
    storage: ["256GB SSD", "512GB SSD", "1TB HDD"],
    processor: [
      "i3 10th Gen",
      "i5 11th Gen",
      "i5 12th Gen",
      "i7 12th Gen",
      "Ryzen 3",
      "Ryzen 5",
      "Apple M2"
    ]
  },

  phone: {
    ram: ["8GB", "16GB"],
    storage: ["128GB", "256GB"],
    camera: ["48MP", "50MP", "64MP", "108MP", "200MP"]
  },

  tablet: {
    ram: ["8GB"],
    storage: ["128GB", "256GB"],
    display: ["11 inch", "11.5 inch", "11.6 inch", "12.9 inch"]
  },

  headphones: {
    type: ["Over-Ear", "In-Ear"],
    connectivity: ["Bluetooth"],
    anc: ["Yes", "No"]
  },

  smartwatch: {
    display: [
      "1.3 inch AMOLED",
      "1.43 inch AMOLED",
      "1.5 inch Super AMOLED",
      "1.58 inch AMOLED",
      "1.83 inch TFT",
      "1.85 inch TFT",
      "1.9 inch AMOLED"
    ],
    battery: [
      "18 hours",
      "40 hours",
      "100 hours",
      "6 days",
      "7 days",
      "13 days",
      "14 days"
    ],
    waterproof: ["Yes"]
  },

  tv: {
    resolution: ["HD Ready", "Full HD", "4K"],
    screenSize: ["32 inch", "43 inch", "50 inch", "55 inch", "65 inch"],
    smartTV: ["Yes"]
  },

  camera: {
    megapixels: ["12 MP", "24.2 MP", "24.5 MP", "27 MP", "32.5 MP", "33 MP"],
    type: ["Mirrorless", "DSLR", "Action Camera", "Instant Camera"],
    videoResolution: ["4K", "5.3K"]
  },

  console: {
    storage: ["64GB", "512GB", "825GB SSD", "1TB SSD"],
    resolution: ["1440p", "4K"],
    portable: ["Yes"]
  },

  speaker: {
    power: ["5W", "20W", "30W", "50W", "240W"],
    waterproof: ["Yes", "No"],
    battery: ["6 hours", "10 hours", "12 hours", "16 hours", "18 hours", "24 hours", "30 hours"]
  },

  keyboard: {
    type: ["Mechanical", "Membrane", "Wireless"],
    backlit: ["Yes", "RGB", "Rainbow", "No"],
    switches: ["Cherry MX", "Gateron", "Blue", "Outemu", "Razer Green"]
  },

  mouse: {
    type: ["Wired", "Wireless"],
    dpi: ["1600", "3200", "6400", "8000", "16000", "25600", "30000"],
    buttons: ["3", "6", "7", "8", "11"]
  }
};



export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    type: "",
    sites: [],
    minPrice: "",
    maxPrice: "",
    ram: "",
    availability: ""
  });

  const search = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/search", {
  params: {
    query,
    type: filters.type,
    sites: filters.sites.join(","),
    MinPrice: filters.minPrice,
    MaxPrice: filters.maxPrice,
    featureKey: filters.featureKey,
    featureValue: filters.featureValue,
    availability: filters.availability
  }
});

      setProducts(res.data);
    } catch (error) {
      console.error("Search error:", error);
      setProducts([]);
    }
  };

  const handleSiteToggle = (site) => {
    setFilters(prev => ({
      ...prev,
      sites: prev.sites.includes(site)
        ? prev.sites.filter(s => s !== site)
        : [...prev.sites, site]
    }));
  };

  const clearFilters = () => {
    setFilters({
        type: "",
        sites: [],
        minPrice: "",
        maxPrice: "",
        featureKey: "",
        featureValue: "",
        availability: ""
    });
    setQuery("");
    setProducts([]);
  };

  return (
    <div className="container">
      <h2>🛍️ Ecommerce Epicenter</h2>

      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyPress={e => e.key === "Enter" && search()}
          />
          <button onClick={search} className="search-btn">Search</button>
          <button onClick={clearFilters} className="clear-btn">Clear</button>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Product Type:</label>
            <select value={filters.type} onChange={e => setFilters({...filters, type: e.target.value})}>
              <option>All</option>
              <option value="laptop">Laptop</option>
<option value="phone">Phone</option>
<option value="tablet">Tablet</option>
<option value="headphones">Headphones</option>
<option value="smartwatch">Smartwatch</option>
<option value="tv">TV</option>
<option value="camera">Camera</option>
<option value="console">Console</option>
<option value="speaker">Speaker</option>
<option value="keyboard">Keyboard</option>
<option value="mouse">Mouse</option>
            </select>
          </div>

          {filters.type && featureOptions[filters.type] && (
  <div className="filter-group">
    <label>Feature:</label>

    <select
      value={filters.featureKey}
      onChange={e =>
        setFilters({
          ...filters,
          featureKey: e.target.value,
          featureValue: ""
        })
      }
    >
      <option value="">Select Feature</option>
      {Object.keys(featureOptions[filters.type]).map(key => (
        <option key={key} value={key}>
          {key.toUpperCase()}
        </option>
      ))}
    </select>

    {filters.featureKey && (
      <select
        value={filters.featureValue}
        onChange={e =>
          setFilters({ ...filters, featureValue: e.target.value })
        }
      >
        <option value="">Select Value</option>
        {featureOptions[filters.type][filters.featureKey].map(v => (
          <option key={v} value={v}>{v}</option>
        ))}
      </select>
    )}
  </div>
)}


          <div className="filter-group">
            <label>Sites:</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.sites.includes("amazon")}
                  onChange={() => handleSiteToggle("amazon")}
                />
                Amazon
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.sites.includes("flipkart")}
                  onChange={() => handleSiteToggle("flipkart")}
                />
                Flipkart
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.sites.includes("meesho")}
                  onChange={() => handleSiteToggle("meesho")}
                />
                Meesho
              </label>
            </div>
          </div>

          <div className="filter-group">
            <label>Price Range:</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min ₹"
                value={filters.minPrice}
                onChange={e => setFilters({...filters, minPrice: e.target.value})}
              />
              <span>to</span>
              <input
                type="number"
                placeholder="Max ₹"
                value={filters.maxPrice}
                onChange={e => setFilters({...filters, maxPrice: e.target.value})}
              />
            </div>
          </div>
          &nbsp;
          

          <div className="filter-group">
            <label>Availability:</label>
            <select value={filters.availability} onChange={e => setFilters({...filters, availability: e.target.value})}>
              <option value="">All</option>
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-info">
        {products.length > 0 && (
          <p>Found {products.length} product{products.length !== 1 ? 's' : ''}</p>
        )}
      </div>
        
      {products.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Site</th>
              <th>Price</th>
              <th>RAM</th>
              <th>Available</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.type}</td>
                <td className="site-badge">{p.site}</td>
                <td className="price">₹{p.price?.toLocaleString()}</td>
                <td>{p.features?.ram || "N/A"}</td>
                <td>
                  <span className={`availability ${p.availability ? "in-stock" : "out-stock"}`}>
                    {p.availability ? "✓ In Stock" : "✗ Out of Stock"}
                  </span>
                </td>
                <td>
                  <a href={p.link} target="_blank" rel="noopener noreferrer">View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-results">
          <p>No products found. Try adjusting your filters!</p>
        </div>
      )}
    </div>
  );
}