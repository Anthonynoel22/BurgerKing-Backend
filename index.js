import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import userRoutes from "./Routes/user.js";
import orderRoutes from "./Routes/order.js";
import productsRoutes from "./Routes/product.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

app.use(userRoutes);
app.use(orderRoutes);
app.use(productsRoutes);

try {
    await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "burgerking",
    });
    console.log("MongoDB connected");
} catch (error) {
    console.error("Error MongoDB :", error.message);
    process.exit(1);
}

/* app.get("/", (req, res) => {
    res.send("Bienvenue sur BurgerKing!");
}); */


app.listen(port, () => {
    console.log(`Server has started http://localhost:${port}`);
});
