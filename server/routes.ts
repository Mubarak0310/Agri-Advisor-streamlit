import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { exec } from "child_process";
import { promisify } from "util";
import path from "path";

const execAsync = promisify(exec);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.predictions.list.path, async (req, res) => {
    try {
      const preds = await storage.getPredictions();
      res.json(preds);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.predictions.create.path, async (req, res) => {
    try {
      const input = api.predictions.create.input.parse(req.body);
      
      // Call python script for prediction
      const scriptPath = path.join(process.cwd(), 'server', 'ml_service.py');
      const { stdout } = await execAsync(`python3 ${scriptPath} --predict '${JSON.stringify(input)}'`);
      
      const mlOutput = JSON.parse(stdout.trim());
      if (mlOutput.error) {
        throw new Error(mlOutput.error);
      }
      
      const prediction = await storage.createPrediction({
        ...input,
        cropRecommendation: mlOutput.cropRecommendation,
        yieldPrediction: mlOutput.yieldPrediction,
        pestRisk: mlOutput.pestRisk,
        irrigationGuidance: mlOutput.irrigationGuidance
      });
      
      res.status(201).json(prediction);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.predictions.syntheticData.path, async (req, res) => {
    try {
      const scriptPath = path.join(process.cwd(), 'server', 'ml_service.py');
      await execAsync(`python3 ${scriptPath} --generate`);
      res.json({ message: "Synthetic data generated and models trained successfully!" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to generate data and train models" });
    }
  });

  return httpServer;
}
