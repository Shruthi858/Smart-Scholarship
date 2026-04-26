import express from "express";
import { createProfile, getProfile, getMatchedScholarships } from "../controllers/profileController.js";
import  protect  from "../middleware/authMiddleware.js";

const router = express.Router();

// Create profile
router.post("/", protect, createProfile);

// Get profile
router.get("/", protect, getProfile);

// Get matched scholarships
router.get("/matches", protect, getMatchedScholarships);

export default router;