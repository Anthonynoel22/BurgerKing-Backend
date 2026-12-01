# Backend – Projet Borne/Commande

## Description
Backend développé avec **Node.js** et **Express.js**, utilisant **MongoDB** pour stocker les données.  
Il gère les utilisateurs, les commandes et les produits via une API sécurisée.  


## Fonctionnement
Lors de l’inscription, le backend vérifie les informations fournies, puis génère un salt, un hash du mot de passe et un token, avant de les stocker dans MongoDB via le modèle User.

Les commandes sont créees, mises à jour et supprimées via les routes correspondantes, avec gestion automatique du numéro de commande.

Les produits sont stockés dans un fichier JSON et renvoyés via une route GET.


## Technologies utilisées
Node.js
Express.js
MongoDB / Mongoose


