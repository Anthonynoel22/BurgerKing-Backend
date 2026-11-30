// Import du modèle USER
const User = require("../Models/User");

// Middleware d'authendification
const isAuthenticated = async (req, res, next) => {
    try {
        // Extraction du tokens des headers
        const token = req.headers.authorization.replace("Bearer", "");

        // Vérification de la présence du token
        if (req.headers.authorization) {
            // Recherche de l'utilisateur avec le token
            const user = await User.findOne({
                token: token,
            });
            if (!user) {
                return res.status(401).json({ error: "Unauthorized" });
            } else {
                req.user = user; // Attache l'utilisateur à la requête
                return next();
            }
        } else {
            return res.status(401).json({ error: "Unauthorized" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message }); // Erreur serveur
    }
};

module.exports = isAuthenticated;
