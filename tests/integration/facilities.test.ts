// tests/integration/facilities.test.ts
import request from "supertest";
import app from "../../src/app";

describe("GET /facilities", () => {
  it("returns facilities matching a valid query", async () => {
    const response = await request(app)
      .get("/facilities")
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
    const response = await request(app).get("/facilities");

    expect(response.status).toBe(400);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 400 when query is too short", async () => {
    const response = await request(app)
      .get("/facilities")
      .query({ query: "a" }); // less than 2 chars

    expect(response.status).toBe(400);
    expect(typeof response.body.error).toBe("string");
  });

  it("returns 200 with an empty array when no facilities match", async () => {
    const response = await request(app)
      .get("/facilities")
      .query({ query: "NoSuchFacilityName" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(0);
  });

  it("performs a case-insensitive search", async () => {
    const response = await request(app)
      .get("/facilities")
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
      .query({ query: "City" });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    const first = response.body[0];

    // Ensures search results only return summary info
    expect(first).not.toHaveProperty("facilities"); // amenities array
    expect(first).toHaveProperty("id");
    expect(first).toHaveProperty("name");
    expect(first).toHaveProperty("address");
    expect(first).toHaveProperty("location");
  });
});

describe("GET /facilities/:id", () => {
  it("returns facility details for a valid id", async () => {
    const response = await request(app).get("/facilities/facility-001");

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
    const response = await request(app).get("/facilities/non-existent-id");

    expect(response.status).toBe(404);
    expect(typeof response.body.error).toBe("string");
  });
});
