import express from "express";
import { getBundles, buyBundle } from "../controllers/bundleController.js";

const router = express.Router();

router.get("/", getBundles);
router.post("/buy/:bundleId", buyBundle);

export default router;
