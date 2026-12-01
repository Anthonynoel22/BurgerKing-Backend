// Importation des packages nécessaires
const express = require("express");
const uid2 = require("uid2");
const bcrypt = require("bcrypt");

// Initialisation du routeur Express
const router = express.Router();

// Importation du modèle utilisateur
const User = require("../Models/User");

// Route pour l'inscription d'un nouvel utilisateur 
router.post("/user/signup", async (req, res,) => {
    try {
        // Récupération des donnés du corps de la requête 
        const {username, password } = req.body;

        // Vérification des informations manquantes
        if (!username || !password) {
            return res
            .status(400)
            .json({ message: "Il manque des informations"});
        }

        const user = await User.findOne({ username: username });

        // Vérification si l'utilisateur existe déjà
        if (user) {
            return res.status(400).json({ message: "Cet utilisateur existe déja" });
        }
    } catch (error) {
        
    }
})