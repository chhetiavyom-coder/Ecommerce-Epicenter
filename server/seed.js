const Amazon = require("./models/Amazon");
const Flipkart = require("./models/Flipkart");
const Meesho = require("./models/Meesho");
const mongoose = require("mongoose");

async function seed() {
  try {
    // Clear existing data
    await Amazon.deleteMany({});
    await Flipkart.deleteMany({});
    await Meesho.deleteMany({});
    console.log("Cleared existing data");

    // LAPTOPS
    await Amazon.create([
      { type: "laptop", name: "HP Pavilion 15", availability: true, price: 62000, link: "https://amazon.in/hp-pavilion", features: { ram: "16GB", storage: "512GB SSD", processor: "i5 12th Gen" } },
      { type: "laptop", name: "Dell Inspiron 15", availability: true, price: 58000, link: "https://amazon.in/dell-inspiron", features: { ram: "8GB", storage: "1TB HDD", processor: "i5 11th Gen" } },
      { type: "laptop", name: "MacBook Air M2", availability: true, price: 115000, link: "https://amazon.in/macbook-air", features: { ram: "16GB", storage: "512GB SSD", processor: "Apple M2" } },
    ]);

    await Flipkart.create([
      { type: "laptop", name: "Lenovo IdeaPad Slim 3", availability: true, price: 56000, link: "https://flipkart.com/lenovo-ideapad", features: { ram: "16GB", storage: "512GB SSD", processor: "Ryzen 5" } },
      { type: "laptop", name: "Acer Aspire 5", availability: true, price: 48000, link: "https://flipkart.com/acer-aspire", features: { ram: "8GB", storage: "512GB SSD", processor: "i5 11th Gen" } },
      { type: "laptop", name: "HP Victus Gaming", availability: false, price: 78000, link: "https://flipkart.com/hp-victus", features: { ram: "16GB", storage: "512GB SSD", processor: "i7 12th Gen" } },
    ]);

    await Meesho.create([
      { type: "laptop", name: "Acer Aspire 3", availability: true, price: 49000, link: "https://meesho.com/acer-aspire", features: { ram: "8GB", storage: "256GB SSD", processor: "i3 10th Gen" } },
      { type: "laptop", name: "HP 15s", availability: true, price: 42000, link: "https://meesho.com/hp-15s", features: { ram: "8GB", storage: "512GB SSD", processor: "Ryzen 3" } },
    ]);

    // PHONES
    await Amazon.create([
      { type: "phone", name: "iPhone 15 Pro", availability: true, price: 134900, link: "https://amazon.in/iphone-15-pro", features: { ram: "8GB", storage: "256GB", camera: "48MP" } },
      { type: "phone", name: "Samsung Galaxy S24", availability: true, price: 79999, link: "https://amazon.in/samsung-s24", features: { ram: "8GB", storage: "256GB", camera: "50MP" } },
      { type: "phone", name: "OnePlus 12", availability: true, price: 64999, link: "https://amazon.in/oneplus-12", features: { ram: "16GB", storage: "256GB", camera: "50MP" } },
    ]);

    await Flipkart.create([
      { type: "phone", name: "Xiaomi 14", availability: true, price: 69999, link: "https://flipkart.com/xiaomi-14", features: { ram: "8GB", storage: "256GB", camera: "50MP" } },
      { type: "phone", name: "Realme GT 6", availability: true, price: 42999, link: "https://flipkart.com/realme-gt6", features: { ram: "8GB", storage: "256GB", camera: "50MP" } },
      { type: "phone", name: "Vivo V30 Pro", availability: false, price: 41999, link: "https://flipkart.com/vivo-v30", features: { ram: "8GB", storage: "256GB", camera: "50MP" } },
    ]);

    await Meesho.create([
      { type: "phone", name: "Redmi Note 13 Pro", availability: true, price: 24999, link: "https://meesho.com/redmi-note13", features: { ram: "8GB", storage: "128GB", camera: "200MP" } },
      { type: "phone", name: "Samsung Galaxy M35", availability: true, price: 19999, link: "https://meesho.com/samsung-m35", features: { ram: "8GB", storage: "128GB", camera: "50MP" } },
    ]);

    // TABLETS
    await Amazon.create([
      { type: "tablet", name: "iPad Pro 12.9", availability: true, price: 112900, link: "https://amazon.in/ipad-pro", features: { ram: "8GB", storage: "256GB", display: "12.9 inch" } },
      { type: "tablet", name: "Samsung Galaxy Tab S9", availability: true, price: 76999, link: "https://amazon.in/galaxy-tabs9", features: { ram: "8GB", storage: "256GB", display: "11 inch" } },
    ]);

    await Flipkart.create([
      { type: "tablet", name: "OnePlus Pad", availability: true, price: 37999, link: "https://flipkart.com/oneplus-pad", features: { ram: "8GB", storage: "128GB", display: "11.6 inch" } },
      { type: "tablet", name: "Xiaomi Pad 6", availability: true, price: 26999, link: "https://flipkart.com/xiaomi-pad6", features: { ram: "8GB", storage: "256GB", display: "11 inch" } },
    ]);

    await Meesho.create([
      { type: "tablet", name: "Realme Pad 2", availability: true, price: 19999, link: "https://meesho.com/realme-pad2", features: { ram: "8GB", storage: "128GB", display: "11.5 inch" } },
    ]);

    // HEADPHONES
    await Amazon.create([
      { type: "headphones", name: "Sony WH-1000XM5", availability: true, price: 29990, link: "https://amazon.in/sony-wh1000xm5", features: { type: "Over-Ear", connectivity: "Bluetooth", anc: "Yes" } },
      { type: "headphones", name: "Apple AirPods Pro 2", availability: true, price: 26900, link: "https://amazon.in/airpods-pro2", features: { type: "In-Ear", connectivity: "Bluetooth", anc: "Yes" } },
      { type: "headphones", name: "Bose QuietComfort 45", availability: false, price: 24990, link: "https://amazon.in/bose-qc45", features: { type: "Over-Ear", connectivity: "Bluetooth", anc: "Yes" } },
    ]);

    await Flipkart.create([
      { type: "headphones", name: "JBL Live 660NC", availability: true, price: 9999, link: "https://flipkart.com/jbl-live660", features: { type: "Over-Ear", connectivity: "Bluetooth", anc: "Yes" } },
      { type: "headphones", name: "boAt Rockerz 550", availability: true, price: 1499, link: "https://flipkart.com/boat-rockerz550", features: { type: "Over-Ear", connectivity: "Bluetooth", anc: "No" } },
      { type: "headphones", name: "OnePlus Buds Pro 2", availability: true, price: 11999, link: "https://flipkart.com/oneplus-budspro2", features: { type: "In-Ear", connectivity: "Bluetooth", anc: "Yes" } },
    ]);

    await Meesho.create([
      { type: "headphones", name: "Noise Buds VS104", availability: true, price: 1299, link: "https://meesho.com/noise-buds", features: { type: "In-Ear", connectivity: "Bluetooth", anc: "No" } },
      { type: "headphones", name: "boAt Airdopes 131", availability: true, price: 999, link: "https://meesho.com/boat-airdopes131", features: { type: "In-Ear", connectivity: "Bluetooth", anc: "No" } },
    ]);

    // SMARTWATCHES
    await Amazon.create([
      { type: "smartwatch", name: "Apple Watch Series 9", availability: true, price: 45900, link: "https://amazon.in/apple-watch9", features: { display: "1.9 inch AMOLED", battery: "18 hours", waterproof: "Yes" } },
      { type: "smartwatch", name: "Samsung Galaxy Watch 6", availability: true, price: 30999, link: "https://amazon.in/galaxy-watch6", features: { display: "1.5 inch Super AMOLED", battery: "40 hours", waterproof: "Yes" } },
      { type: "smartwatch", name: "Garmin Forerunner 265", availability: true, price: 42990, link: "https://amazon.in/garmin-265", features: { display: "1.3 inch AMOLED", battery: "13 days", waterproof: "Yes" } },
    ]);

    await Flipkart.create([
      { type: "smartwatch", name: "OnePlus Watch 2", availability: true, price: 24999, link: "https://flipkart.com/oneplus-watch2", features: { display: "1.43 inch AMOLED", battery: "100 hours", waterproof: "Yes" } },
      { type: "smartwatch", name: "Amazfit GTR 4", availability: true, price: 14999, link: "https://flipkart.com/amazfit-gtr4", features: { display: "1.43 inch AMOLED", battery: "14 days", waterproof: "Yes" } },
      { type: "smartwatch", name: "Fitbit Versa 4", availability: false, price: 19999, link: "https://flipkart.com/fitbit-versa4", features: { display: "1.58 inch AMOLED", battery: "6 days", waterproof: "Yes" } },
    ]);

    await Meesho.create([
      { type: "smartwatch", name: "Noise ColorFit Pro 5", availability: true, price: 2999, link: "https://meesho.com/noise-colorfit", features: { display: "1.85 inch TFT", battery: "7 days", waterproof: "Yes" } },
      { type: "smartwatch", name: "boAt Wave Call 2", availability: true, price: 1799, link: "https://meesho.com/boat-wave", features: { display: "1.83 inch TFT", battery: "7 days", waterproof: "Yes" } },
    ]);

    // TELEVISIONS
    await Amazon.create([
      { type: "tv", name: "Samsung 55 inch Neo QLED", availability: true, price: 89990, link: "https://amazon.in/samsung-neoqled", features: { resolution: "4K", screenSize: "55 inch", smartTV: "Yes" } },
      { type: "tv", name: "LG 65 inch OLED C3", availability: true, price: 189990, link: "https://amazon.in/lg-oledc3", features: { resolution: "4K", screenSize: "65 inch", smartTV: "Yes" } },
      { type: "tv", name: "Sony Bravia 55 inch", availability: true, price: 79990, link: "https://amazon.in/sony-bravia", features: { resolution: "4K", screenSize: "55 inch", smartTV: "Yes" } },
    ]);

    await Flipkart.create([
      { type: "tv", name: "OnePlus 55 inch QLED", availability: true, price: 47999, link: "https://flipkart.com/oneplus-qled", features: { resolution: "4K", screenSize: "55 inch", smartTV: "Yes" } },
      { type: "tv", name: "Mi 43 inch LED", availability: true, price: 24999, link: "https://flipkart.com/mi-led43", features: { resolution: "Full HD", screenSize: "43 inch", smartTV: "Yes" } },
      { type: "tv", name: "TCL 50 inch QLED", availability: true, price: 34999, link: "https://flipkart.com/tcl-qled50", features: { resolution: "4K", screenSize: "50 inch", smartTV: "Yes" } },
    ]);

    await Meesho.create([
      { type: "tv", name: "VU 43 inch Full HD", availability: true, price: 19999, link: "https://meesho.com/vu-fullhd", features: { resolution: "Full HD", screenSize: "43 inch", smartTV: "Yes" } },
      { type: "tv", name: "Kodak 32 inch HD", availability: true, price: 11999, link: "https://meesho.com/kodak-hd32", features: { resolution: "HD Ready", screenSize: "32 inch", smartTV: "Yes" } },
    ]);

    // CAMERAS
    await Amazon.create([
      { type: "camera", name: "Canon EOS R6 Mark II", availability: true, price: 229990, link: "https://amazon.in/canon-eosr6", features: { megapixels: "24.2 MP", type: "Mirrorless", videoResolution: "4K" } },
      { type: "camera", name: "Sony A7 IV", availability: true, price: 239990, link: "https://amazon.in/sony-a7iv", features: { megapixels: "33 MP", type: "Mirrorless", videoResolution: "4K" } },
      { type: "camera", name: "GoPro Hero 12", availability: true, price: 44990, link: "https://amazon.in/gopro-hero12", features: { megapixels: "27 MP", type: "Action Camera", videoResolution: "5.3K" } },
    ]);

    await Flipkart.create([
      { type: "camera", name: "Nikon Z6 III", availability: true, price: 219990, link: "https://flipkart.com/nikon-z6iii", features: { megapixels: "24.5 MP", type: "Mirrorless", videoResolution: "4K" } },
      { type: "camera", name: "Canon EOS 90D", availability: false, price: 119990, link: "https://flipkart.com/canon-90d", features: { megapixels: "32.5 MP", type: "DSLR", videoResolution: "4K" } },
      { type: "camera", name: "DJI Osmo Action 4", availability: true, price: 36990, link: "https://flipkart.com/dji-osmo", features: { megapixels: "12 MP", type: "Action Camera", videoResolution: "4K" } },
    ]);

    await Meesho.create([
      { type: "camera", name: "Fujifilm Instax Mini 11", availability: true, price: 5499, link: "https://meesho.com/instax-mini11", features: { type: "Instant Camera", film: "Instax Mini", autoExposure: "Yes" } },
    ]);

    // GAMING CONSOLES
    await Amazon.create([
      { type: "console", name: "PlayStation 5", availability: true, price: 54990, link: "https://amazon.in/ps5", features: { storage: "825GB SSD", resolution: "4K", controller: "DualSense" } },
      { type: "console", name: "Xbox Series X", availability: true, price: 52990, link: "https://amazon.in/xbox-seriesx", features: { storage: "1TB SSD", resolution: "4K", controller: "Wireless" } },
      { type: "console", name: "Nintendo Switch OLED", availability: false, price: 34990, link: "https://amazon.in/switch-oled", features: { storage: "64GB", display: "7 inch OLED", portable: "Yes" } },
    ]);

    await Flipkart.create([
      { type: "console", name: "Xbox Series S", availability: true, price: 37990, link: "https://flipkart.com/xbox-seriess", features: { storage: "512GB SSD", resolution: "1440p", controller: "Wireless" } },
      { type: "console", name: "Steam Deck", availability: true, price: 59990, link: "https://flipkart.com/steam-deck", features: { storage: "512GB", display: "7 inch", portable: "Yes" } },
    ]);

    await Meesho.create([
      { type: "console", name: "Retro Game Console 400 in 1", availability: true, price: 1299, link: "https://meesho.com/retro-console", features: { games: "400", controller: "Wireless", tv: "HDMI" } },
    ]);

    // SPEAKERS
    await Amazon.create([
      { type: "speaker", name: "JBL Flip 6", availability: true, price: 11999, link: "https://amazon.in/jbl-flip6", features: { power: "30W", waterproof: "Yes", battery: "12 hours" } },
      { type: "speaker", name: "Sony SRS-XB43", availability: true, price: 16990, link: "https://amazon.in/sony-xb43", features: { power: "50W", waterproof: "Yes", battery: "24 hours" } },
      { type: "speaker", name: "Bose SoundLink Revolve+", availability: true, price: 25900, link: "https://amazon.in/bose-revolve", features: { power: "20W", waterproof: "Yes", battery: "16 hours" } },
    ]);

    await Flipkart.create([
      { type: "speaker", name: "boAt Stone 1508", availability: true, price: 2499, link: "https://flipkart.com/boat-stone1508", features: { power: "20W", waterproof: "Yes", battery: "10 hours" } },
      { type: "speaker", name: "JBL PartyBox 310", availability: true, price: 29999, link: "https://flipkart.com/jbl-partybox", features: { power: "240W", waterproof: "Yes", battery: "18 hours" } },
      { type: "speaker", name: "Marshall Emberton II", availability: false, price: 15990, link: "https://flipkart.com/marshall-emberton", features: { power: "20W", waterproof: "Yes", battery: "30 hours" } },
    ]);

    await Meesho.create([
      { type: "speaker", name: "Zebronics Zeb-County", availability: true, price: 799, link: "https://meesho.com/zeb-county", features: { power: "5W", waterproof: "No", battery: "6 hours" } },
      { type: "speaker", name: "boAt Stone 170", availability: true, price: 999, link: "https://meesho.com/boat-stone170", features: { power: "5W", waterproof: "Yes", battery: "6 hours" } },
    ]);

    // KEYBOARDS
    await Amazon.create([
      { type: "keyboard", name: "Logitech MX Keys", availability: true, price: 12995, link: "https://amazon.in/logitech-mxkeys", features: { type: "Wireless", backlit: "Yes", battery: "10 days" } },
      { type: "keyboard", name: "Corsair K95 RGB", availability: true, price: 18990, link: "https://amazon.in/corsair-k95", features: { type: "Mechanical", backlit: "RGB", switches: "Cherry MX" } },
      { type: "keyboard", name: "Keychron K2", availability: true, price: 7999, link: "https://amazon.in/keychron-k2", features: { type: "Mechanical", backlit: "RGB", switches: "Gateron" } },
    ]);

    await Flipkart.create([
      { type: "keyboard", name: "Ant Esports MK1200", availability: true, price: 1999, link: "https://flipkart.com/ant-mk1200", features: { type: "Mechanical", backlit: "RGB", switches: "Blue" } },
      { type: "keyboard", name: "Cosmic Byte CB-GK-16", availability: true, price: 1599, link: "https://flipkart.com/cosmic-gk16", features: { type: "Mechanical", backlit: "RGB", switches: "Outemu" } },
      { type: "keyboard", name: "Razer BlackWidow V3", availability: true, price: 9990, link: "https://flipkart.com/razer-blackwidow", features: { type: "Mechanical", backlit: "RGB", switches: "Razer Green" } },
    ]);

    await Meesho.create([
      { type: "keyboard", name: "Zebronics Transformer K", availability: true, price: 599, link: "https://meesho.com/zebronics-transformer", features: { type: "Membrane", backlit: "Rainbow", wired: "USB" } },
      { type: "keyboard", name: "Quantum QHM7403", availability: true, price: 349, link: "https://meesho.com/quantum-qhm7403", features: { type: "Membrane", backlit: "No", wired: "USB" } },
    ]);

    // MICE
    await Amazon.create([
      { type: "mouse", name: "Logitech MX Master 3S", availability: true, price: 9995, link: "https://amazon.in/logitech-mxmaster3s", features: { type: "Wireless", dpi: "8000", buttons: "7" } },
      { type: "mouse", name: "Razer DeathAdder V3", availability: true, price: 7990, link: "https://amazon.in/razer-deathadder", features: { type: "Wired", dpi: "30000", buttons: "8" } },
      { type: "mouse", name: "Apple Magic Mouse", availability: false, price: 8900, link: "https://amazon.in/apple-magicmouse", features: { type: "Wireless", rechargeable: "Yes", multitouch: "Yes" } },
    ]);

    await Flipkart.create([
      { type: "mouse", name: "Logitech G502 Hero", availability: true, price: 4995, link: "https://flipkart.com/logitech-g502", features: { type: "Wired", dpi: "25600", buttons: "11" } },
      { type: "mouse", name: "Cosmic Byte Equinox", availability: true, price: 599, link: "https://flipkart.com/cosmic-equinox", features: { type: "Wired", dpi: "6400", buttons: "6" } },
      { type: "mouse", name: "HyperX Pulsefire Haste", availability: true, price: 3490, link: "https://flipkart.com/hyperx-pulsefire", features: { type: "Wired", dpi: "16000", buttons: "6" } },
    ]);

    await Meesho.create([
      { type: "mouse", name: "Zebronics Zeb-Transformer", availability: true, price: 299, link: "https://meesho.com/zebronics-mouse", features: { type: "Wired", dpi: "3200", buttons: "6" } },
      { type: "mouse", name: "Portronics Toad 12", availability: true, price: 249, link: "https://meesho.com/portronics-toad", features: { type: "Wireless", dpi: "1600", buttons: "3" } },
    ]);

    console.log("✅ Successfully seeded databases with products!");
    console.log("📊 Products added:");
    console.log("   - Laptops: 8 products");
    console.log("   - Phones: 8 products");
    console.log("   - Tablets: 5 products");
    console.log("   - Headphones: 8 products");
    console.log("   - Smartwatches: 8 products");
    console.log("   - TVs: 8 products");
    console.log("   - Cameras: 7 products");
    console.log("   - Gaming Consoles: 6 products");
    console.log("   - Speakers: 8 products");
    console.log("   - Keyboards: 8 products");
    console.log("   - Mice: 8 products");
    console.log("   - Total: 82 products across 11 categories and 3 platforms");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Connect to MongoDB and run seed
seed();