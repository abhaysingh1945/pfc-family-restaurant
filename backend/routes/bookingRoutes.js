import express from "express";

import {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
} from "../controllers/bookingController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Route - Book Table
router.post("/", createBooking);

// Protected Routes - Admin Only
router.get("/", authMiddleware, getBookings);

router.put("/:id", authMiddleware, updateBookingStatus);

router.delete("/:id", authMiddleware, deleteBooking);

export default router;