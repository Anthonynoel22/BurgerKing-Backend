import express from "express";
import Order from "../Models/Order.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

// Créer une commande
router.post("/order", async (req, res) => {
    try {
        const { products, totalAmount, status } = req.body;

        if (!products || !totalAmount || !status) {
            return res.status(400).json({
                message: "Des informations sont manquantes",
            });
        }

        const lastOrder = await Order.findOne()
            .sort({ orderNumber: -1 });

        const newOrderNumber = lastOrder ? lastOrder.orderNumber + 1 : 1;

        const newOrder = new Order({
            products,
            totalAmount,
            status,
            orderNumber: newOrderNumber,
        });

        await newOrder.save();

        return res.status(201).json({
            message: "Commande créée avec succès",
            order: newOrder,
        });
    } catch (error) {
        console.error("Erreur lors de la création de la commande :", error);
        return res.status(500).json({ message: error.message });
    }
});

// Récupérer toutes les commandes
router.get("/orders", isAuthenticated, async (req, res) => {
    try {
        const orders = await Order.find({});

        if (orders.length === 0) {
            return res.status(404).json({
                message: "Aucune commande trouvée",
            });
        }

        return res.status(200).json({
            message: "Toutes les commandes ont été trouvées",
            orders,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Récupérer une commande par ID
router.get("/order/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                message: "Aucune commande ne correspond à cet id",
            });
        }

        return res.status(200).json({
            message: "La commande a été trouvée",
            order,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Mettre à jour le statut
router.put("/order/:id", isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                message: "Le nouveau statut est requis",
            });
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Aucune commande ne correspond à cet id",
            });
        }

        return res.status(200).json({
            message: "Le statut de la commande a été mis à jour avec succès",
            order,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Supprimer les commandes terminées
router.delete("/orders/completed", isAuthenticated, async (req, res) => {
    try {
        const result = await Order.deleteMany({ status: "Terminée" });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Aucune commande terminée à supprimer.",
            });
        }

        return res.status(200).json({
            message: `${result.deletedCount} commande(s) terminée(s) supprimée(s) avec succès`,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Erreur du serveur",
            error: error.message,
        });
    }
});

export default router;