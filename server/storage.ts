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

export class MemStorage implements IStorage {
  private predictions: Prediction[] = [];
  private currentId = 1;

  async getPredictions(): Promise<Prediction[]> {
    return this.predictions.slice().sort((a, b) => {
      const timeA = a.createdAt ? a.createdAt.getTime() : 0;
      const timeB = b.createdAt ? b.createdAt.getTime() : 0;
      return timeA - timeB;
    });
  }

  async createPrediction(pred: InsertPrediction & {
    cropRecommendation: string;
    yieldPrediction: number;
    pestRisk: string;
    irrigationGuidance: string;
  }): Promise<Prediction> {
    const newPrediction: Prediction = {
      ...pred,
      id: this.currentId++,
      createdAt: new Date(),
    };
    this.predictions.push(newPrediction);
    return newPrediction;
  }
}

export const storage = new MemStorage();
