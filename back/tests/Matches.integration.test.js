import { describe, test, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("API /matches - tests d'integration", () => {
  test("GET /matches répond 200", async () => {
    const res = await request(app).get("/api/rencontres");

    expect(res.status).toBe(200);
    //expect(res.body).toEqual({ status: "ok" });
  });
});
