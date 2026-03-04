import { pgTable, text, serial, integer, doublePrecision, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const predictions = pgTable("predictions", {
  id: serial("id").primaryKey(),
  n: doublePrecision("n").notNull(),
  p: doublePrecision("p").notNull(),
  k: doublePrecision("k").notNull(),
  ph: doublePrecision("ph").notNull(),
  temperature: doublePrecision("temperature").notNull(),
  humidity: doublePrecision("humidity").notNull(),
  rainfall: doublePrecision("rainfall").notNull(),
  historicalPests: integer("historical_pests").notNull(), // 0 to 10 scale or count
  
  // Model outputs
  cropRecommendation: text("crop_recommendation").notNull(),
  yieldPrediction: doublePrecision("yield_prediction").notNull(),
  pestRisk: text("pest_risk").notNull(),
  irrigationGuidance: text("irrigation_guidance").notNull(),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// === BASE SCHEMAS ===
export const insertPredictionSchema = createInsertSchema(predictions).omit({
  id: true,
  createdAt: true,
  cropRecommendation: true,
  yieldPrediction: true,
  pestRisk: true,
  irrigationGuidance: true
});

// === EXPLICIT API CONTRACT TYPES ===
export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type PredictionRequest = InsertPrediction;
export type PredictionResponse = Prediction;
export type PredictionsListResponse = Prediction[];
