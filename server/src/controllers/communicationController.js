import Item from "../models/Item.js";
import Message from "../models/Message.js";
import Notification from "../models/Notification.js";
import Claim from "../models/Claim.js";

export async function listNotifications(req, res, next) {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, notifications });
  } catch (error) { next(error); }
}

export async function markNotificationRead(req, res, next) {
  try {
    const notification = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { isRead: true }, { new: true });
    if (!notification) return res.status(404).json({ success: false, message: "Notification not found." });
    res.json({ success: true, notification });
  } catch (error) { next(error); }
}

export async function listMessages(req, res, next) {
  try {
    const item = await Item.findById(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    const isOwner = item.reporter.toString() === req.user._id.toString();
    const claim = await Claim.findOne({ item: item._id, claimant: req.user._id, status: { $in: ["pending", "approved"] } });
    if (!isOwner && !claim) return res.status(403).json({ success: false, message: "Submit a claim before messaging about this item." });
    const messages = await Message.find({ item: item._id, $or: [{ sender: req.user._id }, { receiver: req.user._id }] }).populate("sender receiver", "name").sort({ createdAt: 1 }).limit(200);
    res.json({ success: true, messages });
  } catch (error) { next(error); }
}

export async function sendMessage(req, res, next) {
  try {
    const { itemId, body, receiverId } = req.body;
    if (!body?.trim() || body.length > 1500) return res.status(400).json({ success: false, message: "Message must contain 1 to 1500 characters." });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    const isOwner = item.reporter.toString() === req.user._id.toString();
    const claim = isOwner
      ? await Claim.findOne({ item: item._id, claimant: receiverId, status: { $in: ["pending", "approved"] } })
      : await Claim.findOne({ item: item._id, claimant: req.user._id, status: { $in: ["pending", "approved"] } });
    if (!claim) return res.status(403).json({ success: false, message: "An active claim is required before messaging." });
    const receiver = isOwner ? claim.claimant : item.reporter;
    const message = await Message.create({ item: item._id, sender: req.user._id, receiver, body: body.trim() });
    await Notification.create({ user: receiver, title: "New FindIt message", message: "You received a message about an item report.", link: `/items/${item._id}` });
    res.status(201).json({ success: true, message });
  } catch (error) { next(error); }
}
