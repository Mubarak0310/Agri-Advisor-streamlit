# 🌾 AgriSmart AI – Smart Farmer Advisory System

An AI-powered dashboard that provides **crop recommendations**, **yield predictions**, **pest risk classification**, and **irrigation guidance** based on soil and weather data.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [How to Run](#how-to-run)
- [API Endpoints](#api-endpoints)
- [Machine Learning Models](#machine-learning-models)
- [Using the App](#using-the-app)
- [Screenshots](#screenshots)

---

## 📖 Overview

AgriSmart AI is a full-stack web application that uses machine learning models (Random Forest & Decision Tree) to help farmers make data-driven decisions about their crops. The system takes soil metrics (N, P, K, pH) and climate data (temperature, humidity, rainfall) as inputs and outputs intelligent farming recommendations.

---

## ✨ Features

| Feature                  | Description                                                                                 |
|--------------------------|---------------------------------------------------------------------------------------------|
| **Crop Recommendation**  | Uses a Random Forest Classifier to recommend the best crop based on soil & weather inputs.  |
| **Yield Prediction**     | Uses a Random Forest Regressor to predict expected crop yield (tonnes/hectare).              |
| **Pest Risk Classification** | Uses a Decision Tree Classifier to classify pest risk as **Low**, **Medium**, or **High**.  |
| **Irrigation Guidance**  | Provides rule-based irrigation advice based on humidity and rainfall levels.                 |
| **Interactive Dashboard**| Real-time metric cards, charts (yield trends & pest risk distribution), and input form.       |
| **Model Retraining**     | One-click "Regenerate Model Data" button to generate synthetic data and retrain all models.  |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** (dev server & bundler)
- **Tailwind CSS** (styling)
- **shadcn/ui** + Radix UI (component library)
- **Recharts** (interactive charts)
- **Framer Motion** (animations)
- **Wouter** (client-side routing)
- **TanStack React Query** (data fetching & caching)

### Backend
- **Node.js** with **Express 5**
- **TypeScript** (via `tsx` runtime)
- **Drizzle ORM** (schema definitions)
- **Zod** (input validation)
- **In-memory storage** (MemStorage – no database setup required)

### Machine Learning (Python)
- **scikit-learn** (Random Forest, Decision Tree)
- **pandas** & **numpy** (data processing)
- **pickle** (model serialization)

---

## 📁 Project Structure

```
Agri-Advisor-Streamlit/
├── client/                     # Frontend (React + Vite)
│   ├── index.html              # HTML entry point
│   ├── public/                 # Static assets (favicon, etc.)
│   └── src/
│       ├── App.tsx             # Root component with routing
│       ├── main.tsx            # React DOM entry
│       ├── index.css           # Global styles
│       ├── pages/
│       │   └── Dashboard.tsx   # Main dashboard page
│       ├── components/
│       │   ├── dashboard/
│       │   │   ├── PredictionForm.tsx    # Input form (soil & weather)
│       │   │   ├── MetricCards.tsx       # Result metric cards
│       │   │   └── PredictionCharts.tsx  # Yield & pest charts
│       │   └── ui/             # shadcn/ui components
│       ├── hooks/
│       │   └── use-predictions.ts       # API hooks (React Query)
│       └── lib/
│           ├── queryClient.ts  # React Query config
│           └── utils.ts        # Utility functions
├── server/                     # Backend (Express + TypeScript)
│   ├── index.ts                # Server entry point
│   ├── routes.ts               # API route handlers
│   ├── storage.ts              # In-memory data storage
│   ├── vite.ts                 # Vite dev server integration
│   ├── static.ts               # Static file serving (production)
│   ├── db.ts                   # Database config placeholder
│   ├── ml_service.py           # Python ML training & prediction script
│   ├── rf_classifier.pkl       # Trained Random Forest Classifier model
│   ├── rf_regressor.pkl        # Trained Random Forest Regressor model
│   ├── dt_classifier.pkl       # Trained Decision Tree Classifier model
│   └── synthetic_data.csv      # Generated training dataset
├── shared/                     # Shared types & contracts
│   ├── schema.ts               # Database schema & Zod validation
│   └── routes.ts               # API route definitions
├── package.json                # Node.js dependencies & scripts
├── pyproject.toml              # Python dependencies
├── vite.config.ts              # Vite configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

---

## 📋 Prerequisites

Before running the project, make sure you have the following installed:

| Tool        | Version     | Download Link                                     |
|-------------|-------------|----------------------------------------------------|
| **Node.js** | v18 or later | [https://nodejs.org](https://nodejs.org)           |
| **npm**     | v9 or later  | Comes with Node.js                                 |
| **Python**  | v3.11+       | [https://python.org](https://python.org) *(optional, for ML retraining)* |

> **Note:** Python is only required if you want to retrain the ML models using `ml_service.py`. The app runs fully without Python since the backend includes JavaScript-based prediction logic as a fallback.

---

## 🚀 How to Run

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Agri-Advisor-Streamlit
```

### Step 2: Install Node.js Dependencies

```bash
npm install
```

### Step 3: Start the Development Server

```bash
npm run dev
```

This starts **both** the Express backend and the Vite frontend dev server on the same port.

### Step 4: Open in Browser

Open your browser and navigate to:

```
http://localhost:5000
```

> If port 5000 is occupied, set a custom port:
> - **Windows (PowerShell):** `$env:PORT=5001; npm run dev`
> - **Linux/macOS:** `PORT=5001 npm run dev`

---

### (Optional) Install Python Dependencies for ML

If you want to use the Python ML models for retraining:

```bash
pip install numpy==1.26.0 pandas==2.1.1 scikit-learn==1.3.2
```

Or using `uv`:

```bash
uv sync
```

---

## 🌐 API Endpoints

| Method | Endpoint              | Description                                        |
|--------|-----------------------|----------------------------------------------------|
| `GET`  | `/api/predictions`    | Fetch all past predictions                         |
| `POST` | `/api/predictions`    | Submit new soil/weather data and get AI prediction  |
| `POST` | `/api/synthetic-data` | Regenerate synthetic training data and retrain models |

### Example: Create a Prediction

**Request:**
```json
POST /api/predictions
Content-Type: application/json

{
  "n": 50,
  "p": 40,
  "k": 35,
  "ph": 6.5,
  "temperature": 25,
  "humidity": 65,
  "rainfall": 120,
  "historicalPests": 3
}
```

**Response:**
```json
{
  "id": 1,
  "n": 50,
  "p": 40,
  "k": 35,
  "ph": 6.5,
  "temperature": 25,
  "humidity": 65,
  "rainfall": 120,
  "historicalPests": 3,
  "cropRecommendation": "Rice",
  "yieldPrediction": 52.78,
  "pestRisk": "Medium",
  "irrigationGuidance": "No irrigation needed. High rainfall detected.",
  "createdAt": "2026-03-08T07:15:00.000Z"
}
```

---

## 🤖 Machine Learning Models

The ML models are trained on a **synthetic dataset** generated in `server/ml_service.py`.

| Model                         | Algorithm                  | Purpose                          | File                  |
|-------------------------------|----------------------------|----------------------------------|-----------------------|
| **Crop Recommendation**       | Random Forest Classifier   | Predicts best crop to grow       | `rf_classifier.pkl`   |
| **Yield Prediction**          | Random Forest Regressor    | Predicts expected yield (t/ha)   | `rf_regressor.pkl`    |
| **Pest Risk Classification**  | Decision Tree Classifier   | Classifies pest risk level       | `dt_classifier.pkl`   |

### Input Features

| Feature            | Range       | Description                     |
|--------------------|-------------|---------------------------------|
| Nitrogen (N)       | 0 – 100     | Soil nitrogen content           |
| Phosphorus (P)     | 0 – 100     | Soil phosphorus content         |
| Potassium (K)      | 0 – 100     | Soil potassium content          |
| pH                 | 5.0 – 8.5   | Soil pH level                   |
| Temperature        | 15 – 35 °C  | Ambient temperature             |
| Humidity           | 30 – 90 %   | Relative humidity               |
| Rainfall           | 20 – 200 mm | Rainfall amount                 |
| Historical Pests   | 0 – 10      | Past pest severity count        |

### Retraining Models

Click the **"Regenerate Model Data"** button in the dashboard, or run manually:

```bash
python server/ml_service.py --generate
```

---

## 📱 Using the App

1. **Open the Dashboard** at `http://localhost:5000`.
2. **Enter Soil Metrics** in the left sidebar: Nitrogen (N), Phosphorus (P), Potassium (K), and pH Level.
3. **Enter Climate Data**: Temperature, Humidity, and Rainfall.
4. **Set Historical Pest Severity** using the slider (0–10 scale).
5. **Click "Run AI Analysis"** to submit and get predictions.
6. **View Results** on the right panel:
   - 🌱 **Recommended Crop** (e.g., Rice, Wheat, Maize)
   - 📊 **Estimated Yield** (tonnes per hectare)
   - 🐛 **Pest Risk Level** (Low / Medium / High)
   - 💧 **Irrigation Guidance** (based on humidity & rainfall)
7. **Interactive Charts** below the results show:
   - Yield prediction trends across analyses
   - Pest risk distribution breakdown

---

## 📜 Available Scripts

| Script           | Command            | Description                                |
|------------------|--------------------|--------------------------------------------|
| **Dev Server**   | `npm run dev`      | Start development server (Express + Vite)  |
| **Build**        | `npm run build`    | Build for production                       |
| **Start**        | `npm run start`    | Run production build                       |
| **Type Check**   | `npm run check`    | Run TypeScript type checking               |
| **DB Push**      | `npm run db:push`  | Push schema to database (if using Postgres)|

---

## 📄 License

MIT License
