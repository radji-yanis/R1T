import { describe, test, expect, it, beforeAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("API /matches - tests d'integration", () => {
  let res;
  let rencontre;

  beforeAll(async () => {
    res = await request(app).get("/api/rencontres");
    rencontre = res.body[0];
  });

  it("GET /matches répond 200", () => {
    expect(res.status).toBe(200);
  });

  it("renvoie un tableau non vide", () => {
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("a toutes les propriétés attendues", () => {
    expect(rencontre).toHaveProperty("id");
    expect(rencontre).toHaveProperty("titre");
    expect(rencontre).toHaveProperty("description");
    expect(rencontre).toHaveProperty("lieu");
    expect(rencontre).toHaveProperty("latitude");
    expect(rencontre).toHaveProperty("longitude");
    expect(rencontre).toHaveProperty("date_heure");
    expect(rencontre).toHaveProperty("format");
    expect(rencontre).toHaveProperty("statut");
    expect(rencontre).toHaveProperty("date_creation");
    expect(rencontre).toHaveProperty("organisateur_id");
    expect(rencontre).toHaveProperty("nb_inscrits");
  });

  it("a les bons types", () => {
    expect(typeof rencontre.id).toBe("number");
    expect(typeof rencontre.titre).toBe("string");
    expect(typeof rencontre.lieu).toBe("string");
    expect(typeof rencontre.latitude).toBe("number");
    expect(typeof rencontre.longitude).toBe("number");
    expect(typeof rencontre.format).toBe("string");
    expect(typeof rencontre.statut).toBe("string");
    expect(typeof rencontre.organisateur_id).toBe("number");
  });

  it("a des dates valides", () => {
    expect(Number.isNaN(Date.parse(rencontre.date_heure))).toBe(false);
    expect(Number.isNaN(Date.parse(rencontre.date_creation))).toBe(false);
  });

  it("a des coordonnées GPS cohérentes", () => {
    expect(rencontre.latitude).toBeGreaterThanOrEqual(-90);
    expect(rencontre.latitude).toBeLessThanOrEqual(90);
    expect(rencontre.longitude).toBeGreaterThanOrEqual(-180);
    expect(rencontre.longitude).toBeLessThanOrEqual(180);
  });

  it("renvoie du JSON", () => {
    expect(res.headers["content-type"]).toMatch(/application\/json/);
  });
});