import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { handleErrors } from "./middlewares/errors.js";

import rencontreRoutes from "./routes/rencontres.js";
import utilisateurRoutes from "./routes/utilisateur.js";
import { registrationRouter } from "./routes/registration.js";
import { authRouter } from "./routes/auth.js";

import { pool } from "./db.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());

app.use("/api/rencontres", rencontreRoutes);
app.use("/api/utilisateur", utilisateurRoutes);
app.use("/api/registration", registrationRouter);
app.use("/api/auth", authRouter);

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "error" });
  }
});

app.use((req, res) => res.status(404).json({ erreur: "Route inconnue" }));
app.use(handleErrors); // toujours en dernier

export default app;
