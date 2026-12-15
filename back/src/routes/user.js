import { Router } from "express";
import * as userController from "../controllers/user.js";
import { auth } from "../middlewares/auth.js";

export const userRouter = Router();

userRouter.get("/:id", auth, userController.getById);
userRouter.put("/:id", auth, userController.updateById);
