import Item from "../models/Item.js";
import { findPotentialMatches } from "../services/matchingService.js";

export async function matchesForItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    const matches = await findPotentialMatches(item);
    res.json({ success: true, matches });
  } catch (error) { next(error); }
}
