import {
  RenderRegister,
  register,
  RenderLogin,
  Login,
  Logout
} from "../controller/authController.js";

import express from "express";
import { authMiddleware , guestMiddleware} from "../middleware.js";

const router = express.Router();


router.get("/register", guestMiddleware, RenderRegister);
router.post("/register", register);

router.get("/login", guestMiddleware, RenderLogin);
router.post("/login", Login);

router.get("/logout", authMiddleware, Logout);

export default router;