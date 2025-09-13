import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Import models & middleware
import User from "./models/User.js";
import Campaign from "./models/Campaign.js";
import { authMiddleware } from "./middleware/auth.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Test Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// =========================
// 🚀 Campaign Generator API
// =========================
app.post("/api/generate", authMiddleware, async (req, res) => {
  try {
    const { productUrl, niche, tone, targetAudience } = req.body;
    const user = req.user;

    if (user.credits <= 0) {
      return res.status(402).json({ msg: "No credits left" });
    }

    // Dummy output (replace with OpenAI later)
    const dummyCampaign = {
      landingHtml: "<html><body><h1>Promo Page</h1></body></html>",
      emails: [
        { subject: "Welcome!", body: "This is your first email." },
        { subject: "Don’t miss this", body: "Second email content..." },
      ],
      social: ["Post 1 about your product", "Post 2 about benefits"],
      headlines: ["Best product ever!", "Get yours now!"],
    };

    // Save campaign
    const campaign = new Campaign({
      userId: user._id,
      productUrl,
      niche,
      tone,
      targetAudience,
      output: dummyCampaign,
    });
    await campaign.save();

    // Deduct credit
    user.credits -= 1;
    await user.save();

    res.json({ msg: "✅ Campaign generated", campaign });
  } catch (err) {
    console.error("Generate error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// =========================
// 🚀 Get All Campaigns
// =========================
app.get("/api/campaigns", authMiddleware, async (req, res) => {
  try {
    const campaigns = await Campaign.find({ userId: req.user._id });
    res.json(campaigns);
  } catch (err) {
    console.error("Fetch campaigns error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
