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

const sampleProject = {
  title: "Portfolio Website",
  description: "A personal portfolio built with React and Node.js",
  technologies: ["React", "Node.js", "MongoDB"],
  githubUrl: "https://github.com/user/portfolio",
  liveUrl: "https://portfolio.example.com",
  date: "2025-01-15T00:00:00.000Z",
};

describe("Project API Endpoints", () => {
  // ── CREATE ──────────────────────────────────────────────
  describe("POST /api/projects", () => {
    it("should create a new project", async () => {
      const res = await request(app)
        .post("/api/projects")
        .send(sampleProject)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(sampleProject.title);
      expect(res.body.data.description).toBe(sampleProject.description);
      expect(res.body.data.technologies).toEqual(sampleProject.technologies);
    });

    it("should return 400 if title is missing", async () => {
      const res = await request(app)
        .post("/api/projects")
        .send({ description: "No title provided" })
        .expect(400);

      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
    });

    it("should return 400 if description is missing", async () => {
      const res = await request(app)
        .post("/api/projects")
        .send({ title: "No Description" })
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  // ── READ ALL ────────────────────────────────────────────
  describe("GET /api/projects", () => {
    it("should return an empty array when no projects exist", async () => {
      const res = await request(app).get("/api/projects").expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(0);
      expect(res.body.data).toEqual([]);
    });

    it("should return all projects", async () => {
      await request(app).post("/api/projects").send(sampleProject);
      await request(app)
        .post("/api/projects")
        .send({ ...sampleProject, title: "Second Project" });

      const res = await request(app).get("/api/projects").expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(2);
    });
  });

  // ── READ ONE ────────────────────────────────────────────
  describe("GET /api/projects/:id", () => {
    it("should return a single project by ID", async () => {
      const created = await request(app)
        .post("/api/projects")
        .send(sampleProject);

      const res = await request(app)
        .get(`/api/projects/${created.body.data._id}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(sampleProject.title);
    });

    it("should return 404 for non-existent project", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/projects/${fakeId}`)
        .expect(404);

      expect(res.body.success).toBe(false);
    });

    it("should return 400 for invalid ID format", async () => {
      const res = await request(app)
        .get("/api/projects/invalid-id")
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  // ── UPDATE ──────────────────────────────────────────────
  describe("PUT /api/projects/:id", () => {
    it("should update a project", async () => {
      const created = await request(app)
        .post("/api/projects")
        .send(sampleProject);

      const res = await request(app)
        .put(`/api/projects/${created.body.data._id}`)
        .send({ ...sampleProject, title: "Updated Title" })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Updated Title");
    });

    it("should return 404 when updating non-existent project", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .put(`/api/projects/${fakeId}`)
        .send(sampleProject)
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });

  // ── DELETE ──────────────────────────────────────────────
  describe("DELETE /api/projects/:id", () => {
    it("should delete a project", async () => {
      const created = await request(app)
        .post("/api/projects")
        .send(sampleProject);

      const res = await request(app)
        .delete(`/api/projects/${created.body.data._id}`)
        .expect(200);

      expect(res.body.success).toBe(true);

      // Verify deletion
      await request(app)
        .get(`/api/projects/${created.body.data._id}`)
        .expect(404);
    });

    it("should return 404 when deleting non-existent project", async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .delete(`/api/projects/${fakeId}`)
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });
});
