import { Router } from "express";
import { matchesForItem } from "../controllers/matchingController.js";

const router = Router();
router.get("/:id", matchesForItem);
export default router;
