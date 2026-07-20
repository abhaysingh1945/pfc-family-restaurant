import express from "express";
import {
  getMenu,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public Route
router.get("/", getMenu);

// Protected Admin Routes
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  addMenuItem
);

router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateMenuItem
);

router.delete("/:id", authMiddleware, deleteMenuItem);

export default router;