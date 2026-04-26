import express from "express";
import Scholarship from "../models/Scholarship.js";

const router = express.Router();

// Get All Scholarships
router.get("/", async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;