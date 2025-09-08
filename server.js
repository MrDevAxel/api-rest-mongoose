// Importation des dépendances
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({ path: "./config/.env" });

const userRoutes = require("./routes/userRoutes"); // Import des routes

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ Erreur de connexion MongoDB :", err));

// Utilisation des routes
app.use("/users", userRoutes);

// Lancer le serveur
app.listen(process.env.PORT, () =>
  console.log(`🚀 Serveur lancé sur http://localhost:${process.env.PORT}`)
);
