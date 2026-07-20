import express from "express";

import {
  createOrder,
  getOrders,
  updateOrderStatus,
  getDashboard,
  trackOrder,
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// ===================== Public Routes =====================

// Customer Order + Payment Screenshot
router.post(
  "/place-order",
  upload.single("paymentScreenshot"),
  createOrder
);

// Customer Track Order
router.get("/track/:orderId", trackOrder);

// ===================== Protected Admin Routes =====================

// Admin Dashboard
router.get("/dashboard", authMiddleware, getDashboard);

// Get All Orders
router.get("/", authMiddleware, getOrders);

// Update Order Status
router.put("/:id", authMiddleware, updateOrderStatus);

export default router;