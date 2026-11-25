import * as z from "zod";
import * as registrationService from "../services/registration.js";
import { ErrorHttp } from "../errors.js";

const UserSchema = z.object({
  userId: z.coerce.number().positive(),
  matchId: z.coerce.number().positive(),
});

export const addUserInMatch = async (req, res) => {
  const parsed = UserSchema.safeParse({
    userId: req.user.id,
    matchId: req.params.id,
  });
  if (!parsed.success) throw new ErrorHttp(422, "Données invalides.");

  try {
    await registrationService.addUserInMatch(parsed.data);
    res.status(201).json({ message: "Inscription réussie" });
  } catch (err) {
    if (err.code === "23505") {
      throw new ErrorHttp(409, "Tu es déjà inscrit à ce match.");
    }
    throw err;
  }
};

export const removeUserFromMatch = async (req, res) => {
  const parsed = UserSchema.safeParse({
    userId: req.user.id,
    matchId: req.params.id,
  });
  if (!parsed.success) throw new ErrorHttp(422, "Données invalides.");

  try {
    await registrationService.removeUserFromMatch(parsed.data);
    res.status(200).json({ message: "Désinscription réussie" });
  } catch (err) {
    throw err;
  }
};

const getMatchsByUserIdSchema = z.object({
  userId: z.coerce.number().positive(),
});

export const getMatchesByUserId = async (req, res) => {
  const parsed = getMatchsByUserIdSchema.safeParse({
    userId: req.user.id,
  });
  if (!parsed.success) throw new ErrorHttp(422, "Données invalides.");

  try {
    const matches = await registrationService.getMatchesByUserId(parsed.data);
    res.status(200).json(matches);
  } catch (err) {
    throw err;
  }
};
