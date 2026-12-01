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

const userRoutes = require("./Routes/user").default;
const orderRoutes = require("./Routes/order").default;
const productsRoutes = require("./Routes/product").default;

app.use(userRoutes);
app.use(orderRoutes);
app.use(productsRoutes);

app.listen("*", (req, res) => {
    return res.status(404).json("This page doesn't exist");
});

app.listen(port, () => {
    console.log(`Server has started http://localhost:${port}`);
});