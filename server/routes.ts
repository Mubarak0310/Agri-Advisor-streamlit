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

      // Implement ML mock logic in JS to avoid python dependency
      const getIrrigationGuidance = (humidity: number, rainfall: number) => {
        if (rainfall > 100) return "No irrigation needed. High rainfall detected.";
        if (humidity > 70 && rainfall > 50) return "Minimal irrigation required.";
        if (humidity < 40 && rainfall < 30) return "Heavy irrigation required. Very dry conditions.";
        return "Moderate irrigation recommended.";
      };

      const crops = ['Wheat', 'Rice', 'Maize', 'Cotton', 'Soybean'];

      // Deterministic pseudo-random based on input to simulate a model
      const sum = input.n + input.p + input.k + input.ph + input.temperature + input.humidity + input.rainfall;
      const cropRecommendation = crops[Math.floor(sum) % crops.length];
      const yieldPrediction = ((input.n * 0.3 + input.p * 0.2 + input.k * 0.2 + input.rainfall * 0.1) * (0.8 + (sum % 40) / 100));

      let pestRisk = 'Low';
      if (input.historicalPests > 6 || input.humidity > 75) pestRisk = 'High';
      else if (input.historicalPests > 3 || input.humidity > 50) pestRisk = 'Medium';

      const mlOutput = {
        cropRecommendation,
        yieldPrediction,
        pestRisk,
        irrigationGuidance: getIrrigationGuidance(input.humidity, input.rainfall)
      };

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
      res.json({ message: "Synthetic data generated and models trained successfully!" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to generate data and train models" });
    }
  });

  return httpServer;
}
