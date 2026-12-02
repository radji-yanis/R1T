import { call } from "./client";

export function addUserInMatch(matchId) {
  return call(`/registration/${matchId}`, { method: "POST" });
}

export function removeUserFromMatch(matchId) {
  return call(`/registration/${matchId}`, { method: "DELETE" });
}

export async function getRegisteredMatches() {
  return call(`/registration/me`, { method: "GET" });
}
