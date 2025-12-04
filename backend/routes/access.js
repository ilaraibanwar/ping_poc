import express from "express";
import { checkAccess } from "../controllers/accessController.js";

const router = express.Router();

router.post("/product", checkAccess);

export default router;
