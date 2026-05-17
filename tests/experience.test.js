const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const app = require("../server");

let mongoServer;

// Setup in-memory MongoDB before all tests
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

// Clean up the database between tests
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

// Disconnect and stop the in-memory server after all tests
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

const sampleExperience = {
  title: "Software Engineer",
  company: "Tech Corp",
  description: "Developed full-stack web applications using MERN stack",
  location: "Hyderabad, India",
  from: "2024-01-01T00:00:00.000Z",
  to: "2025-06-01T00:00:00.000Z",
  current: false,
};

describe("Experience API Endpoints", () => {
  // ── CREATE ──────────────────────────────────────────────
  describe("POST /api/experiences", () => {
    it("should create a new experience", async () => {
      const res = await request(app)
        .post("/api/experiences")
        .send(sampleExperience)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(sampleExperience.title);
      expect(res.body.data.company).toBe(sampleExperience.company);
    });

    it("should return 400 if title is missing", async () => {
      const { title, ...noTitle } = sampleExperience;
      const res = await request(app)
        .post("/api/experiences")
        .send(noTitle)
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
    });

    it("should return 400 if company is missing", async () => {
      const { company, ...noCompany } = sampleExperience;
      const res = await request(app)
        .post("/api/experiences")
        .send(noCompany)
        .expect(400);

      expect(res.body.success).toBe(false);
    });

    it("should return 400 if from date is missing", async () => {
      const { from, ...noFrom } = sampleExperience;
      const res = await request(app)
        .post("/api/experiences")
        .send(noFrom)
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  // ── READ ALL ────────────────────────────────────────────
  describe("GET /api/experiences", () => {
    it("should return an empty array when no experiences exist", async () => {
      const res = await request(app).get("/api/experiences").expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(0);
      expect(res.body.data).toEqual([]);
    });

    it("should return all experiences", async () => {
      await request(app).post("/api/experiences").send(sampleExperience);
      await request(app)
        .post("/api/experiences")
        .send({ ...sampleExperience, title: "Senior Engineer" });

      const res = await request(app).get("/api/experiences").expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(2);
    });
  });

  // ── READ ONE ────────────────────────────────────────────
  describe("GET /api/experiences/:id", () => {
    it("should return a single experience by ID", async () => {
      const created = await request(app)
        .post("/api/experiences")
        .send(sampleExperience);

      const res = await request(app)
        .get(`/api/experiences/${created.body.data._id}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(sampleExperience.title);
    });

    it("should return 404 for non-existent experience", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/experiences/${fakeId}`)
        .expect(404);

      expect(res.body.success).toBe(false);
    });

    it("should return 400 for invalid ID format", async () => {
      const res = await request(app)
        .get("/api/experiences/invalid-id")
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  // ── UPDATE ──────────────────────────────────────────────
  describe("PUT /api/experiences/:id", () => {
    it("should update an experience", async () => {
      const created = await request(app)
        .post("/api/experiences")
        .send(sampleExperience);

      const res = await request(app)
        .put(`/api/experiences/${created.body.data._id}`)
        .send({ ...sampleExperience, title: "Lead Engineer" })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Lead Engineer");
    });

    it("should return 404 when updating non-existent experience", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .put(`/api/experiences/${fakeId}`)
        .send(sampleExperience)
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });

  // ── DELETE ──────────────────────────────────────────────
  describe("DELETE /api/experiences/:id", () => {
    it("should delete an experience", async () => {
      const created = await request(app)
        .post("/api/experiences")
        .send(sampleExperience);

      const res = await request(app)
        .delete(`/api/experiences/${created.body.data._id}`)
        .expect(200);

      expect(res.body.success).toBe(true);

      // Verify deletion
      await request(app)
        .get(`/api/experiences/${created.body.data._id}`)
        .expect(404);
    });

    it("should return 404 when deleting non-existent experience", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .delete(`/api/experiences/${fakeId}`)
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });
});
