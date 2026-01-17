import { Router } from "express";
import { claimDeal } from "../controllers/claim.controller.js";
import { discoverDeals } from "../controllers/deals.controller.js";

const router = Router();

router.get("/", discoverDeals);
router.post("/:dealId/claim", claimDeal);

export default router;
