// Importation d'Express et création d'un routeur express
import { Router } from "express";
const router = Router();

// Importation des données des produits 
import products from "../data/products.json" with { type: "json" };

// Route pour récupérer tous les produits 
router.get("/products", (req, res) => {
    return res.json(products); // Retoune les données des produits au format JSON
});

export default router;