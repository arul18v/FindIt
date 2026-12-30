import { Router } from "express";
import { analytics, moderateItem } from "../controllers/adminController.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";

const router = Router();
router.use(requireAuth, requireAdmin);
router.get("/analytics", analytics);
router.patch("/items/:id/status", moderateItem);
export default router;
