import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import fs from "node:fs";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import { handleErrors } from "./middlewares/errors.js";

import rencontreRoutes from "./routes/rencontres.js";
import { userRouter } from "./routes/user.js";
import { registrationRouter } from "./routes/registration.js";
import { authRouter } from "./routes/auth.js";
import helmet from "helmet";

const openapi = YAML.parse(fs.readFileSync("./docs/openapi.yaml", "utf8"));
const app = express();

app.use(helmet());

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());

app.use("/api/rencontres", rencontreRoutes);
app.use("/api/user", userRouter);
app.use("/api/registration", registrationRouter);
app.use("/api/auth", authRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.get("/test-error", (req, res, next) => {
  const err = new Error("Test de mon logger.error");
  err.status = 500;
  err.details = "Détail supplémentaire pour vérifier le log";
  next(err); // Envoie directement dans ton middleware d'erreur
});

app.use((req, res) => res.status(404).json({ erreur: "Route inconnue" }));
app.use(handleErrors); // toujours en dernier

export default app;
