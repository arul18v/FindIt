import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import Notification from "../models/Notification.js";

export async function createClaim(req, res, next) {
  try {
    const { message, proofDescription } = req.body;
    if (!message?.trim() || !proofDescription?.trim()) return res.status(400).json({ success: false, message: "Provide a message and private ownership details." });
    const item = await Item.findById(req.params.itemId);
    if (!item || item.status !== "active") return res.status(404).json({ success: false, message: "This item is no longer available." });
    if (item.reporter.toString() === req.user._id.toString()) return res.status(400).json({ success: false, message: "You cannot claim your own report." });
    const existing = await Claim.findOne({ item: item._id, claimant: req.user._id, status: "pending" });
    if (existing) return res.status(409).json({ success: false, message: "You already have a pending claim for this item." });
    const claim = await Claim.create({ item: item._id, claimant: req.user._id, message, proofDescription });
    await Notification.create({ user: item.reporter, title: "New ownership claim", message: "Someone submitted a claim for your item report.", link: "/dashboard" });
    res.status(201).json({ success: true, claim: { id: claim._id, status: claim.status } });
  } catch (error) { next(error); }
}

export async function myClaims(req, res, next) {
  try {
    const claims = await Claim.find({ claimant: req.user._id }).select("-proofDescription").populate("item", "title type status imageUrls").sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (error) { next(error); }
}

export async function receivedClaims(req, res, next) {
  try {
    const items = await Item.find({ reporter: req.user._id }).select("_id");
    const claims = await Claim.find({ item: { $in: items.map(x => x._id) } }).select("+proofDescription").populate("claimant", "name email").populate("item", "title type").sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (error) { next(error); }
}

export async function reviewClaim(req, res, next) {
  try {
    const claim = await Claim.findById(req.params.id).select("+proofDescription").populate("item");
    if (!claim) return res.status(404).json({ success: false, message: "Claim not found." });
    if (claim.item.reporter.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ success: false, message: "Only the report owner can review this claim." });
    if (claim.status !== "pending") return res.status(409).json({ success: false, message: "This claim has already been reviewed." });
    if (!["approved", "rejected"].includes(req.body.status)) return res.status(400).json({ success: false, message: "Choose approved or rejected." });
    claim.status = req.body.status;
    claim.reviewedBy = req.user._id;
    claim.reviewedAt = new Date();
    await claim.save();
    if (claim.status === "approved") {
      claim.item.status = "claimed";
      await claim.item.save();
    }
    await Notification.create({ user: claim.claimant, title: "Claim update", message: `Your claim was ${claim.status}.`, link: "/dashboard" });
    res.json({ success: true, claim: { id: claim._id, status: claim.status } });
  } catch (error) { next(error); }
}
