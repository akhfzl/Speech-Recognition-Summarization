const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/voice-record", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "smartid-interface-voice.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
