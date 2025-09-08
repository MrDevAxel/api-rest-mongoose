const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ---------------- ROUTES CRUD ----------------

// GET : Récupérer tous les utilisateurs
router.get("/", async (req, res) => {
  try {
    const users = await User.find(); // Récupère tous les utilisateurs
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST : Ajouter un nouvel utilisateur
router.post("/", async (req, res) => {
  try {
    const newUser = new User(req.body); // Crée un nouvel utilisateur
    await newUser.save(); // Enregistre dans la base
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT : Modifier un utilisateur par ID
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // ID pris depuis l’URL
      req.body, // Nouvelles données
      { new: true } // Retourne l’utilisateur mis à jour
    );
    if (!updatedUser) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE : Supprimer un utilisateur par ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
