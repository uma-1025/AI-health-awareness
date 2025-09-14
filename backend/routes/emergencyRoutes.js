// backend/routes/emergencyRoutes.js
import express from "express";
import { getEmergencyContacts } from "../controllers/emergencyController.js";

const router = express.Router();

// GET /api/emergency
router.get("/", getEmergencyContacts);

export default router;
