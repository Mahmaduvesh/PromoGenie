import Campaign from "../models/Campaign.js";
import User from "../models/User.js";

export const createCampaign = async (req, res) => {
  const { productUrl, niche, tone, targetAudience } = req.body;
  const user = req.user;

  if (user.credits <= 0)
    return res.status(402).json({ msg: "No credits left" });

  const campaign = new Campaign({
    userId: user._id,
    productUrl,
    niche,
    tone,
    targetAudience,
    creditsUsed: 1,
  });

  await campaign.save();
  user.credits -= 1;
  await user.save();

  res.status(201).json({ msg: "Campaign queued", campaign });
};

export const getUserCampaigns = async (req, res) => {
  const campaigns = await Campaign.find({ userId: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(campaigns);
};

export const getCampaignById = async (req, res) => {
  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) return res.status(404).json({ msg: "Not found" });
  res.json(campaign);
};

export const exportCampaign = async (req, res) => {
  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) return res.status(404).json({ msg: "Not found" });

  if (campaign.output?.landingHtml) {
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=landing-${campaign._id}.html`
    );
    res.setHeader("Content-Type", "text/html");
    return res.send(campaign.output.landingHtml);
  }

  res.json(campaign);
};
