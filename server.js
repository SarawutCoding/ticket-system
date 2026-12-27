const express = require("express");
const app = express();

app.use(express.static("pubilc"));
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json("Hello");
});

app.listen(PORT, () => {
    console.log("server start");
});
