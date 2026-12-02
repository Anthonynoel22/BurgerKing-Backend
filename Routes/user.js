// Importation des packages nécessaires
import { Router } from "express";
import uid2 from "uid2";
import { hash as _hash, compare } from "bcrypt";

// Initialisation du routeur Express
const router = Router();

// Importation du modèle utilisateur
import User from "../Models/User.js";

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

        // Génération du hash et du token
        const hash = await _hash(password, 10);
        const token = uid2(64);

        // Création d'un nouvel utilisateur
        const newUser = new User({
            username: username,
            token: token,
            hash: hash,
        });

        // Sauvegarde en base de données
        await newUser.save();
        return res.status(201).json({
            id: newUser.id,
            token: newUser.token,
            username: newUser.username,
        });
    } catch (error) {
        // Gestion des erreurs
        res.status(500).json({ message: error.message});
    }
});

// Route pour la connexion d'un utilisateur existant
router.post("/user/login", async (req, res) => {
    try {
        // Récupération des données du corps de la requête
        const { username, password } = req.body;

        // Recherche de l'utilisateur dans la base de données
        const user = await User.findOne({ username: username});

        if(!user) {
            return res.status(401).json({ message: "Utilisateur non trouvée" });
        }

        // Vérification du mot de passe
        const isPasswordValid = await compare(password, user.hash);

        if (isPasswordValid) {
            return res.status(200).json({
                id: user.id,
                token: user.token,
                username: user.username,
            });
        }

        return res.status(401).json({ message: "Mot de passe incorrect" });
    } catch (error) {
        // Gestionn des erreurs
        res.status(500).json({ message: error.message });
        console.log(error);
    }
});

export default router;