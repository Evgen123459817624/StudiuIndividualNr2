const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname)); // serve HTML/JS/CSS from same folder

// POST /filter: receive min/max and create a filtered JSON file
app.post('/filterPrice', (req, res) => {
  const { min_price, max_price } = req.body;

  const products = JSON.parse(fs.readFileSync('products.json', 'utf-8'));
  const filtered = products.filter(p =>
    Number(p.price) >= min_price && Number(p.price) <= max_price
  );

  fs.writeFileSync('products-to-be-shown.json', JSON.stringify(filtered, null, 2));

  res.json({ success: true });
});

// POST /sortCategory
app.post('/sortCategory', (req, res) => {
  const { category } = req.body;

  const products = JSON.parse(fs.readFileSync('products.json', 'utf-8'));
  const filtered = products.filter(p =>
    p.category === category
  );

  fs.writeFileSync('products-to-be-shown.json', JSON.stringify(filtered, null, 2));

  res.json({ success: true });
});

// POST /CountSortCategory
app.post('/CountSortCategory', (req, res) => {
  const { category } = req.body;

  const products = JSON.parse(fs.readFileSync('products.json', 'utf-8'));
  const filtered = products.filter(p =>
    p.category === category
  );
  
  res.json({ success: true, count: filtered.length });

});

// POST /search
app.post('/search', (req, res) => {
  const { string, cat } = req.body;

  const products = JSON.parse(fs.readFileSync('products.json', 'utf-8'));

  const filtered = products.filter(p =>
    (p.name.toLowerCase().includes(string.toLowerCase()) ||
    p.highlight.toLowerCase().includes(string.toLowerCase()) || 
    p.producer.toLowerCase().includes(string.toLowerCase())) &&
    (cat === "All Categories" || p.category === cat)

  );

  fs.writeFileSync('products-to-be-shown.json', JSON.stringify(filtered, null, 2));

  res.json({ success: true });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
