import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTeamRecruitmentSchema, insertTeamApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/team-recruitments", async (req, res) => {
    try {
      const validatedData = insertTeamRecruitmentSchema.parse(req.body);
      const recruitment = await storage.createTeamRecruitment(validatedData);
      res.status(201).json(recruitment);
    } catch (error) {
      console.error("Error creating team recruitment:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.get("/api/team-recruitments", async (req, res) => {
    try {
      const recruitments = await storage.getAllTeamRecruitments();
      res.json(recruitments);
    } catch (error) {
      console.error("Error fetching team recruitments:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/team-applications", async (req, res) => {
    try {
      const validatedData = insertTeamApplicationSchema.parse(req.body);
      const application = await storage.createTeamApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating team application:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.get("/api/team-applications", async (req, res) => {
    try {
      const applications = await storage.getAllTeamApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching team applications:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (username === "swhjoseph" && password === "12345") {
        res.json({ success: true });
      } else {
        res.status(401).json({ success: false, error: "Invalid credentials" });
      }
    } catch (error) {
      console.error("Error during login:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
