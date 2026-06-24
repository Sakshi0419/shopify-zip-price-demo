const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const prices = {
  "75028": 1499,
  "10001": 1699,
  "90210": 1799
};

app.post("/check-price", (req, res) => {
  const { zipCode, productId, variantId } = req.body;

  if (!zipCode) {
    return res.status(400).json({ error: "ZIP code is required" });
  }

  const price = prices[zipCode] || 1599;

  res.json({
    productId,
    variantId,
    zipCode,
    price,
    formattedPrice: `$${price.toLocaleString()}`
  });
});

app.get("/", (req, res) => {
  res.send("ZIP Price API is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});