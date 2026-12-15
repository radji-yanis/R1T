import express from "express";
import * as rencontreController from "../controllers/rencontre.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", rencontreController.getAll);
router.get("/organisateur/:id", rencontreController.getOrganizedByUserId);
router.get("/:id", rencontreController.getById);
router.post("/create", auth, rencontreController.create);
router.put("/:id/cancel", auth, rencontreController.cancelById);

export default router;
