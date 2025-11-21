// tests/integration/facilities.test.ts
import request from "supertest";
import app from "../../src/app";
import { login } from "../../src/assets/auth";

let validToken: string;

beforeAll(async () => {
  const { token } = await login("test@example.com", "password");
  validToken = token;
});

describe("Auth middleware for /facilities (integration)", () => {
  it("returns 401 when Authorization header is missing", async () => {
    const response = await request(app)
      .get("/facilities")
      .query({ query: "City" });

    expect(response.status).toBe(401);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 401 when Authorization header has invalid format", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", "Token some-token")
      .query({ query: "City" });

    expect(response.status).toBe(401);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 401 when token is invalid", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", "Bearer invalid.token.here")
      .query({ query: "City" });

    expect(response.status).toBe(401);
    expect(typeof response.body.error).toBe("string");
  });

  it("allows access with a valid token", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "City" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});

describe("GET /facilities", () => {
  it("returns facilities matching a valid query", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "City" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    const match = response.body.find((f: any) => f.id === "facility-001");

    expect(match).toBeDefined();
    expect(match.name).toBe("City Fitness Central");
    expect(typeof match.address).toBe("string");
  });

  it("returns 400 when query parameter is missing", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`);

    expect(response.status).toBe(400);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 400 when query is too short", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "a" }); // less than 2 chars, per your controller

    expect(response.status).toBe(400);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 200 with an empty array when no facilities match", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "NoSuchFacilityName" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(0);
  });

  it("performs a case-insensitive search", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "city fitness central" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    const match = response.body.find((f: any) => f.id === "facility-001");

    expect(match).toBeDefined();
    expect(match.name).toBe("City Fitness Central");
  });

  it("does not return the full facilities array in search results", async () => {
    const response = await request(app)
      .get("/facilities")
      .set("Authorization", `Bearer ${validToken}`)
      .query({ query: "City" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    const first = response.body[0];

    expect(first).not.toHaveProperty("facilities");
    expect(first).toHaveProperty("id");
    expect(first).toHaveProperty("name");
    expect(first).toHaveProperty("address");
    expect(first).toHaveProperty("location");
  });
});

describe("GET /facilities/:id", () => {
  it("returns facility details for a valid id", async () => {
    const response = await request(app)
      .get("/facilities/facility-001")
      .set("Authorization", `Bearer ${validToken}`);

    expect(response.status).toBe(200);

    const body = response.body;

    expect(body).toBeDefined();
    expect(body.id).toBe("facility-001");
    expect(body.name).toBe("City Fitness Central");
    expect(typeof body.address).toBe("string");

    expect(body.location).toBeDefined();
    expect(typeof body.location.latitude).toBe("number");
    expect(typeof body.location.longitude).toBe("number");

    expect(Array.isArray(body.facilities)).toBe(true);
    expect(body.facilities.length).toBeGreaterThan(0);
  });

  it("returns 404 when facility does not exist", async () => {
    const response = await request(app)
      .get("/facilities/non-existent-id")
      .set("Authorization", `Bearer ${validToken}`);

    expect(response.status).toBe(404);
    expect(typeof response.body.error).toBe("string");
  });
});
