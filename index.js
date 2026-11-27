const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("STICKER BOT 💗 está activo");
});

app.listen(process.env.PORT || 3000);