# AI Smart Farmer Advisory System

An AI-powered dashboard that provides crop recommendations, yield predictions, and pest risk classifications based on soil and weather data.

## Overview

This application is built with:
- **Frontend**: React, Tailwind CSS, Recharts, and shadcn/ui.
- **Backend**: Node.js and Express.
- **Machine Learning**: Python and scikit-learn.
- **Database**: PostgreSQL with Drizzle ORM.

## Features

1. **Crop Recommendation**: Uses a Random Forest Classifier to recommend the best crop based on N, P, K, pH, temperature, humidity, and rainfall.
2. **Yield Prediction**: Uses a Random Forest Regressor to predict the crop yield.
3. **Pest Risk Classification**: Uses a Decision Tree to classify pest risk as Low, Medium, or High.
4. **Irrigation Guidance**: Provides simple rule-based irrigation advice based on humidity and rainfall.

## Machine Learning Models

The machine learning models are trained on a synthetic dataset generated from scratch. 
To regenerate the dataset and retrain the models, you can click the "Regenerate Model Data" button in the dashboard or make a POST request to `/api/synthetic-data`.

The models are stored as pickle files (`.pkl`) in the `server` directory:
- `rf_classifier.pkl`: Random Forest Classifier for crop recommendation.
- `rf_regressor.pkl`: Random Forest Regressor for yield prediction.
- `dt_classifier.pkl`: Decision Tree Classifier for pest risk classification.

## How to Run

1. The environment is managed by Replit, with dependencies already configured.
2. Click the **Run** button to start the application (this runs `npm run dev`).
3. The frontend will be available on the provided Replit URL.

## Using the App

1. Upon first run, if the ML models are not yet trained, they will automatically be generated and trained when the first prediction is requested. You can also explicitly trigger this via the dashboard.
2. Enter soil and weather metrics in the left sidebar form.
3. Click **Predict**.
4. The dashboard will update with the recommended crop, predicted yield, pest risk, and irrigation guidance.
5. Historical predictions are shown in the charts below the current result.
