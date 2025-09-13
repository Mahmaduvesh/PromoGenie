// models/Campaign.js
import mongoose from "mongoose";

const CampaignSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  productUrl: String,
  niche: String,
  tone: String,
  targetAudience: String,
  output: {
    landingHtml: String,
    emails: [{ subject: String, body: String }],
    social: [String],
    headlines: [String],
  },
  creditsUsed: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Campaign", CampaignSchema);
