import express from "express";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { logger } from "../middleware/loggerMiddleware.js";

const router = express.Router();

router.use(logger);

router.get("/", getUsers);
router.post("/", authMiddleware, createUser);
router.put("/:id", authMiddleware, updateUser);
router.delete("/:id", authMiddleware, deleteUser);

export default router;
