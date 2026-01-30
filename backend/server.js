const express = require("express");
const app = express();

app.use(express.json());

app.post("/order", (req, res) => {
  const item = req.body.item;
  console.log("Order received:", item);

  res.json({
    message: `${item} ordered successfully`
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
