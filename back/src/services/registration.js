import * as registrationModel from "../models/registration.js";
import * as matchModel from "../models/rencontre.js";
import { ErrorHttp } from "../errors.js";

export const addUserInMatch = async ({ userId, matchId }) => {
  const match = await matchModel.getById(matchId);

  if (!match) {
    throw new ErrorHttp(404, "Match introuvable.");
  }
  if (match.statut === "annulee") {
    throw new ErrorHttp(409, "Ce match est annulé.");
  }
  if (new Date(match.date_heure) < new Date()) {
    throw new ErrorHttp(409, "Ce match est terminé.");
  }

  let availibility;
  if (match.format === "foot5") {
    availibility = 10;
  } else if (match.format === "foot7") {
    availibility = 14;
  } else {
    availibility = 22;
  }

  if (availibility <= Number(match.nb_inscrits)) {
    throw new ErrorHttp(409, "Ce match est déjà plein.");
  }

  await registrationModel.addUserInMatch(userId, matchId);
};

export const removeUserFromMatch = async ({ userId, matchId }) => {
  const match = await matchModel.getById(matchId);

  if (!match) {
    throw new ErrorHttp(404, "Match introuvable.");
  }
  if (match.statut === "annulee") {
    throw new ErrorHttp(409, "Ce match est annulé.");
  }
  if (new Date(match.date_heure) < new Date()) {
    throw new ErrorHttp(409, "Ce match est terminé.");
  }

  const deleted = await registrationModel.removeUserFromMatch(userId, matchId);
  if (!deleted) throw new ErrorHttp(400, "Tu n'es pas inscrit à ce match.");
};

export const getMatchesByUserId = async ({ userId }) => {
  return await registrationModel.getMatchesByUserId(userId);
};
