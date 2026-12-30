import { Router } from "express";
import { listMessages, listNotifications, markNotificationRead, sendMessage } from "../controllers/communicationController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/notifications", requireAuth, listNotifications);
router.patch("/notifications/:id/read", requireAuth, markNotificationRead);
router.get("/messages/:itemId", requireAuth, listMessages);
router.post("/messages", requireAuth, sendMessage);
export default router;
