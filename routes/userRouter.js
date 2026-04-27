import {
  getAllUsers,
  showUser,
  RenderNewUser,
  createUser,
  renderUpdateUser,
  updateUser,
  destroy,
  search,
  RenderRegister,
  register,
  RenderLogin,
  Login,
  Logout
} from "../controller/userController.js";

import express from "express";
import { authMiddleware , guestMiddleware} from "../middleware.js";

const router = express.Router();


router.route("/register").get(RenderRegister).post(register);
router.route("/login").get(guestMiddleware , RenderLogin).post(Login);
router.get("/logout", Logout);

router.route("/")
  .get(authMiddleware, getAllUsers)
  .post(authMiddleware, createUser);

router.get("/new", authMiddleware, RenderNewUser);
router.get("/search", authMiddleware, search);

router.get("/:id/edit", authMiddleware, renderUpdateUser);

router.route("/:id")
  .get(authMiddleware, showUser)
  .patch(authMiddleware, updateUser)
  .delete(authMiddleware, destroy);

export default router;