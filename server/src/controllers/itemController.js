import Item from "../models/Item.js";
import Notification from "../models/Notification.js";

const safeItem = (item) => item;

export async function listItems(req, res, next) {
  try {
    const { q = "", type, category, status = "active", page = 1, limit = 12 } = req.query;
    const filter = {};
    if (status !== "all") filter.status = status;
    if (["lost", "found"].includes(type)) filter.type = type;
    if (category) filter.category = category;
    if (q.trim()) filter.$text = { $search: q.trim() };
    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(40, Math.max(1, Number(limit) || 12));
    const [items, total] = await Promise.all([
      Item.find(filter).populate("reporter", "name avatarUrl").sort({ createdAt: -1 }).skip((pageNumber - 1) * pageSize).limit(pageSize),
      Item.countDocuments(filter)
    ]);
    res.json({ success: true, items: items.map(safeItem), pagination: { page: pageNumber, limit: pageSize, total, pages: Math.ceil(total / pageSize) } });
  } catch (error) { next(error); }
}

export async function getItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id).populate("reporter", "name avatarUrl");
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    res.json({ success: true, item });
  } catch (error) { next(error); }
}

export async function createItem(req, res, next) {
  try {
    const { title, description, category, type, locationName, incidentDate, latitude, longitude } = req.body;
    if (!title || !description || !category || !locationName || !incidentDate || !["lost", "found"].includes(type)) {
      return res.status(400).json({ success: false, message: "Complete all required item fields." });
    }
    const coordinates = {};
    if (latitude !== undefined && latitude !== "") coordinates.latitude = Number(latitude);
    if (longitude !== undefined && longitude !== "") coordinates.longitude = Number(longitude);
    const item = await Item.create({
      reporter: req.user._id, title, description, category, type, locationName, incidentDate,
      coordinates, imageUrls: Array.isArray(req.body.imageUrls) ? req.body.imageUrls.slice(0, 5) : []
    });
    res.status(201).json({ success: true, item });
  } catch (error) { next(error); }
}

export async function updateItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    if (item.reporter.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ success: false, message: "You cannot edit this report." });
    const allowed = ["title", "description", "category", "locationName", "incidentDate", "status"];
    for (const key of allowed) if (req.body[key] !== undefined) item[key] = req.body[key];
    await item.save();
    res.json({ success: true, item });
  } catch (error) { next(error); }
}

export async function deleteItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found." });
    if (item.reporter.toString() !== req.user._id.toString() && req.user.role !== "admin") return res.status(403).json({ success: false, message: "You cannot delete this report." });
    await item.deleteOne();
    res.json({ success: true, message: "Report deleted." });
  } catch (error) { next(error); }
}

export async function myItems(req, res, next) {
  try {
    const items = await Item.find({ reporter: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (error) { next(error); }
}
