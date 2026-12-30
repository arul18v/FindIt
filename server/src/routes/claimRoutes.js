import { Router } from "express";
import { createClaim, myClaims, receivedClaims, reviewClaim } from "../controllers/claimController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/mine", requireAuth, myClaims);
router.get("/received", requireAuth, receivedClaims);
router.post("/:itemId", requireAuth, createClaim);
router.patch("/:id/review", requireAuth, reviewClaim);
export default router;
