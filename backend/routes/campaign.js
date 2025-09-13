import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  createCampaign,
  getUserCampaigns,
  getCampaignById,
  exportCampaign,
} from "../controllers/campaignController.js";

const router = express.Router();
router.post("/", authMiddleware, createCampaign);
router.get("/", authMiddleware, getUserCampaigns);
router.get("/:id", authMiddleware, getCampaignById);
router.get("/:id/export", authMiddleware, exportCampaign);

export default router;
