import User from "../models/User.js";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";

export async function analytics(_req, res, next) {
  try {
    const [users, items, lost, found, pendingClaims, returned] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }), Claim.countDocuments({ status: "pending" }),
      Item.countDocuments({ status: "returned" })
    ]);
    res.json({ success: true, analytics: { users, items, lost, found, pendingClaims, returned } });
  } catch (error) { next(error); }
}

export async function moderateItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    if (!["active", "closed", "returned"].includes(req.body.status)) return res.status(400).json({ success: false, message: "Invalid moderation status." });
    item.status = req.body.status;
    await item.save();
    res.json({ success: true, item });
  } catch (error) { next(error); }
}
