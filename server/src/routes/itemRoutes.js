import { Router } from "express";
import { createItem, deleteItem, getItem, listItems, myItems, updateItem } from "../controllers/itemController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/", listItems);
router.get("/mine", requireAuth, myItems);
router.get("/:id", getItem);
router.post("/", requireAuth, createItem);
router.patch("/:id", requireAuth, updateItem);
router.delete("/:id", requireAuth, deleteItem);
export default router;
