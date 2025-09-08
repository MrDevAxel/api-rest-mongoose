const mongoose = require("mongoose");

// Définition du schéma de l'utilisateur
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },  // Nom obligatoire
  email: { type: String, required: true, unique: true }, // Email unique
  age: { type: Number, required: true } // Âge obligatoire
});

// Export du modèle
module.exports = mongoose.model("User", userSchema);
