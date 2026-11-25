import { Router } from "express";
import * as registrationController from "../controllers/registration.js";
import { auth } from "../middlewares/auth.js";

export const registrationRouter = Router();

registrationRouter.post("/:id", auth, registrationController.addUserInMatch);
registrationRouter.delete(
  "/:id",
  auth,
  registrationController.removeUserFromMatch,
);
registrationRouter.get("/me", auth, registrationController.getMatchesByUserId);
