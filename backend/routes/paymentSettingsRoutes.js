import express from "express";
import {
  savePaymentSettings,
  getPaymentSettings,
} from "../controllers/paymentSettingsController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public Route
router.get("/", getPaymentSettings);

// Admin Route
router.post(
  "/",
  authMiddleware,
  upload.single("qrCode"),
  savePaymentSettings
);

export default router;