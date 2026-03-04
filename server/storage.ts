import { db } from "./db";
import { predictions, type InsertPrediction, type Prediction } from "@shared/schema";

export interface IStorage {
  getPredictions(): Promise<Prediction[]>;
  createPrediction(pred: InsertPrediction & {
    cropRecommendation: string;
    yieldPrediction: number;
    pestRisk: string;
    irrigationGuidance: string;
  }): Promise<Prediction>;
}

export class DatabaseStorage implements IStorage {
  async getPredictions(): Promise<Prediction[]> {
    return await db.select().from(predictions).orderBy(predictions.createdAt);
  }

  async createPrediction(pred: InsertPrediction & {
    cropRecommendation: string;
    yieldPrediction: number;
    pestRisk: string;
    irrigationGuidance: string;
  }): Promise<Prediction> {
    const [inserted] = await db.insert(predictions).values(pred).returning();
    return inserted;
  }
}

export const storage = new DatabaseStorage();
