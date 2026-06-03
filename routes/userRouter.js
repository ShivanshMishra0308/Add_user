import express from "express";
import {
  getAllUsers,
  showUser,
  RenderNewUser,
  createUser,
  renderUpdateUser,
  updateUser,
  destroy,
  search,
} from "../controller/userController.js";

import { authMiddleware } from "../middleware.js";

const router = express.Router();

router
  .route("/")
  .get(getAllUsers)
  .post(authMiddleware, createUser);

router.get("/new", authMiddleware, RenderNewUser);
router.get("/search", authMiddleware, search);

router.get("/:id/edit", authMiddleware, renderUpdateUser);

router
  .route("/:id")
  .get(authMiddleware, showUser)
  .patch(authMiddleware, updateUser)
  .delete(authMiddleware, destroy);

export default router;
