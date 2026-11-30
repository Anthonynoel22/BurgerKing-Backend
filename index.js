const express = require("express");
const cors = require("cors");

require("dotenv").config();
const mongoose = require("mongoose");

const app = express();
const port = process.env.PORT || 5173;
app.use(express.json());
app.use(
    cors()
);

app.listen(port, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});