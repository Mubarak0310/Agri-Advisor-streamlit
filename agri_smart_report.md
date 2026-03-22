# 🌾 AgriSmart AI – Smart Farmer Advisory System
## Final Year Project Report

---

## 1. INTRODUCTION

### 1.1 Introduction to the System
AgriSmart AI is a comprehensive AI-powered advisory platform designed to assist farmers in making data-driven decisions. By integrating soil chemistry metrics with real-time climate data, the system provides precise recommendations for crop selection, yield estimations, and pest risk management. It leverages advanced Machine Learning (ML) algorithms to transform raw agricultural data into actionable insights, aiming to bridge the gap between traditional farming practices and modern precision agriculture.

### 1.2 Background of the Project
Agriculture remains the backbone of many economies, yet it faces significant challenges due to unpredictable climate change, soil degradation, and pest infestations. Traditional methods of farming often rely on intuition or historical experience, which are increasingly becoming insufficient in the face of rapid environmental shifts. The background of this project lies in the need for a technological intervention that can analyze multiple variables simultaneously to optimize agricultural output.

### 1.3 Why this Project is Needed
Farmers often struggle with the complex relationship between soil nutrients (N, P, K), pH levels, and weather patterns. Choosing the wrong crop for a specific soil type or failing to anticipate pest outbreaks can lead to significant financial losses. This project is needed to provide a simplified, accessible, and intelligent interface where farmers can input their specific conditions and receive expert-level advisory instantly.

### 1.4 Current Scenario
Currently, most small-to-medium scale farmers lack access to specialized agricultural consultants or expensive sensor-based monitoring systems. Information is often fragmented across different sources (weather apps, soil test reports). There is a lack of integrated platforms that can synthesize this data to give a holistic view of the farming environment.

### 1.5 Importance of the System
The AgriSmart AI system is vital for:
- **Increasing Productivity**: Optimizing crop yield through better planning.
- **Resource Management**: Advising on irrigation to prevent water wastage.
- **Risk Mitigation**: Predicting pest threats before they reach critical levels.
- **Economic Stability**: Reducing the probability of crop failure, ensuring more stable incomes for farming communities.

---

## 2. OBJECTIVES OF THE PROJECT

### 2.1 Main Objective
The primary objective of AgriSmart AI is to develop an intelligent, full-stack decision-support system that utilizes Machine Learning to provide accurate crop recommendations, yield forecasts, and pest risk assessments based on soil and climate parameters.

### 2.2 Sub-Objectives
1. To implement a **Crop Recommendation Engine** using the Random Forest Classifier.
2. To develop a **Yield Prediction Module** using the Random Forest Regressor to estimate output per hectare.
3. To design a **Pest Risk Classification System** using Decision Tree algorithms to categorize threats as Low, Medium, or High.
4. To provide **Rule-Based Irrigation Guidance** derived from humidity and rainfall patterns.
5. To create an **Interactive Web Dashboard** for real-time data visualization using Recharts.
6. To build a **Scalable Backend** using Node.js and Express to handle data processing and ML service integration.
7. To implement a **Synthetic Data Generation** system for model retraining and demonstration.
8. To ensure a **Responsive User Interface** using Tailwind CSS and Shadcn UI for accessibility across devices.

---

## 3. PROBLEM DEFINITION

### 3.1 Existing System
The existing system largely consists of manual observations and traditional knowledge passed down through generations. Some farmers may use basic soil testing kits, but the interpretation of these results is often left to the individual without any predictive modeling of climate factors.

### 3.2 Problems in Existing System
- **Inaccuracy**: Intuition-based farming is susceptible to errors in judgement regarding weather and soil compatibility.
- **Reactive instead of Proactive**: Pest control and irrigation are often managed only after visible damage or stress occurs.
- **Data Fragmentation**: Soil data is recorded in silos, disconnected from weather forecasts.
- **Lack of Expertise**: Professional agricultural advice is often expensive and geographically inaccessible.

### 3.3 Why Automation is Needed
Automation is required to process large datasets (N, P, K, pH, Temp, Humidity, Rain) instantly. Machine Learning models can find patterns and correlations that are not obvious to the human eye. Automation ensures that the advice is consistent, available 24/7, and can be updated immediately as conditions change.

---

## 4. FEASIBILITY STUDY

### 4.1 Technical Feasibility
The project utilizes modern, robust technologies that are well-documented and supported:
- **Technologies Used**: React.js (Frontend), Node.js/Express (Backend), Python (ML Services), scikit-learn (ML Models).
- **Hardware Requirements**:
    - Processor: Dual-core 2.4GHz or higher.
    - RAM: 8GB minimum recommended for running dev servers and ML scripts.
    - Storage: 500MB+ for project files and model weights.
- **Software Requirements**:
    - OS: Windows 10/11, macOS, or Linux.
    - Node.js v18+.
    - Python 3.11+.
    - Modern Browser (Chrome, Firefox, Edge).

### 4.2 Operational Feasibility
- **Ease of Use**: The system features a simple form-based input and visual cards for output, making it usable for individuals with basic digital literacy.
- **User Interaction**: Interactions are designed to be intuitive, with real-time feedback and clear visualizations of trends.

### 4.3 Economic Feasibility
- **Cost Effectiveness**: The system is built using open-source tools (React, Node, Python), minimizing licensing costs.
- **Maintenance Cost**: As it utilizes a lightweight in-memory storage for prototypes (or PostgreSQL for production), maintenance is primarily restricted to model retraining and server hosting.

---

## 5. SYSTEM ANALYSIS

### 5.1 Overview of the System
AgriSmart AI follows a modern full-stack architecture. The user inputs soil and climate data via a React frontend. This data is validated by Zod and sent to an Express backend. The backend utilizes a Python-based ML service to process the data through pre-trained models and returns the results for visualization.

### 5.2 Existing System
Traditional agricultural methods; manual record-keeping; seasonal heuristic-based crop selection.

### 5.3 Proposed System
An AI-driven platform that provides predictive analytics for farming. It centralizes all environmental variables to provide 4-way intelligence: Recommendation, Prediction, Classification, and Guidance.

### 5.4 Advantages of Proposed System
- **Scientific Accuracy**: Leverages established ML algorithms for predictions.
- **Comprehensive View**: Combines soil nutrients and climate in one analysis.
- **Visual Insights**: Uses charts to show historical patterns and risk distributions.
- **Fast Turnaround**: Instant results compared to manual consultation.

---

## 6. SYSTEM DESIGN

### 6.1 Data Flow Diagram (DFD)

#### 6.1.1 0-Level DFD (Context Diagram)
The user provides soil and weather parameters to the AgriSmart AI system. The system processes these inputs and returns agricultural recommendations, yield predictions, and pest risk levels.

#### 6.1.2 1-Level DFD
1. **User Input Phase**: Data is captured and validated on the frontend.
2. **Analysis Phase**: Backend receives data and invokes ML scripts/logic.
3. **Execution Phase**: ML models (RF, DT) process the feature vectors.
4. **Storage Phase**: The analysis result is stored (in-memory or DB).
5. **Output Phase**: Data is sent back to the UI for rendering charts and metrics.

#### 6.1.3 2-Level DFD
Focuses on the ML Service interaction where the [ml_service.py](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py) receives a JSON object, loads [.pkl](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/rf_regressor.pkl) model files, executes the [predict()](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py#83-119) function, and returns a JSON response to the [routes.ts](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/shared/routes.ts) handler.

### 6.2 Entity Relationship Diagram (ER)
**Entities**:
- **Prediction**: The central entity representing a single analysis session.

**Attributes of Prediction**:
- [id](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/routes.ts#30-37) (Primary Key)
- `n` (Nitrogen)
- `p` (Phosphorus)
- `k` (Potassium)
- `ph` (pH Level)
- `temperature`, `humidity`, `rainfall`
- `historical_pests`
- `crop_recommendation` (ML Output)
- `yield_prediction` (ML Output)
- `pest_risk` (ML Output)
- [irrigation_guidance](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py#16-25) (Rule-based Output)
- `created_at` (Timestamp)

**Relationships**:
While currently a single-table system for simplicity, it is designed to be expandable to `Users` and `Fields` entities in future revisions.

### 6.3 System Architecture
- **Three-Tier Architecture**:
    1. **Presentation Tier**: React.js SPA (Single Page Application).
    2. **Logic Tier**: Node.js/Express server handling routes and Python ML execution.
    3. **Data Tier**: In-memory storage (MemStorage) with Drizzle ORM schema definitions.

### 6.4 Database Design
**Table: predictions**
| Field | Type | Constraint |
|---|---|---|
| id | Serial | Primary Key |
| n, p, k, ph | Double | Not Null |
| temperature, humidity, rainfall | Double | Not Null |
| historical_pests | Integer | Not Null |
| crop_recommendation | Text | Not Null |
| yield_prediction | Double | Not Null |
| pest_risk | Text | Not Null |
| irrigation_guidance | Text | Not Null |
| created_at | Timestamp | Default Now |

---

## 7. TOOLS AND TECHNOLOGIES USED

### 7.1 Programming Languages
- **TypeScript/JavaScript**: Used for both frontend (React) and backend (Express) for type-safety and asynchronous processing.
- **Python**: Used for the core Machine Learning logic due to its extensive ecosystem (pandas, scikit-learn).

### 7.2 Frameworks
- **React 18**: For building a dynamic, component-based user interface.
- **Express 5**: Fast, unopinionated minimalist web framework for the backend.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI styling.

### 7.3 Database / ORM
- **Drizzle ORM**: Used for defining the schema and facilitating potential PostgreSQL integration.
- **In-Memory Storage**: Used for temporary persistence during development.

### 7.4 IDE and Other Tools
- **VS Code**: Primary IDE.
- **Vite**: Frontend build tool and dev server.
- **Git**: Version control.

---

## 8. HARDWARE AND SOFTWARE REQUIREMENTS

**Software:**
- **Operating System**: Windows / Linux / macOS.
- **Server Platform**: Node.js (Runtime).
- **ML Environment**: Python 3.x with venv/uv.
- **Browser**: Chrome (v90+), Safari (v14+), Firefox.

**Hardware:**
- **Processor**: Intel i5 or equivalent.
- **RAM**: 8 GB RAM (16 GB for heavy ML training).
- **Disk Space**: 1 GB available space.

---

## 9. TESTING

### 9.1 Definition of Testing
Testing is the process of evaluating a system's components to ensure they meet specified requirements and are free of defects.

### 9.2 Unit Testing
Testing individual components like the [get_irrigation_guidance](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py#16-25) function or React UI components in isolation.

### 9.3 Integration Testing
Ensuring the Express backend correctly communicates with the Python [ml_service.py](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py) script via child processes.

### 9.4 System Testing
Full end-to-end testing of the application from data input on the dashboard to the final render of charts.

### 9.5 Black Box Testing
Testing the functionality of the "Run AI Analysis" button without knowing the internal ML model weights, focusing on inputs vs outputs.

### 9.6 White Box Testing
Reviewing the logic in [routes.ts](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/shared/routes.ts) and [ml_service.py](file:///h:/delivery/files/Agri-Advisor-Streamlit/Agri-Advisor-Streamlit/server/ml_service.py) to ensure all branches of `if-else` (e.g., irrigation logic) are covered.

### 9.7 Security Testing
Validating that Zod correctly rejects malformed or malicious JSON payloads.

### 9.8 Performance Testing
Measuring the latency of the ML prediction round-trip from the client to the backend and back.

---

## 10. INPUT / OUTPUT SCREENS

### 10.1 Dashboard Page
- **Description**: The main hub of the application.
- **Sidebar**: Contains the "New Analysis" form with sliders and numeric inputs.
- **Main Section**: Shows the "Field Intelligence Overview" with Metric Cards and interactive Charts.

### 10.2 Analysis Results (Metric Cards)
- **🌱 Recommended Crop**: Displayed in a green-themed card.
- **📊 Est. Yield**: Shows the predicted tonnes per hectare.
- **🐛 Pest Risk**: Color-coded (Red for High, Amber for Medium, Green for Low).
- **💧 Irrigation**: Text-based guidance for water management.

### 10.3 Trends and Distribution (Charts)
- **Line Chart**: Shows the trend of yield predictions over multiple entries.
- **Pie Chart**: Visualizes the historical distribution of pest risk levels.

---

## 11. ADVANTAGES
- **Scalable Architecture**: Can easily be connected to a production SQL database.
- **High Performance**: Vite and Express ensure a fast user experience.
- **ML Accuracy**: Uses Random Forest, one of the most reliable algorithms for agriculture datasets.
- **Animation & Aesthetics**: Uses Framer Motion for a premium, modern feel.

---

## 12. LIMITATIONS
- **In-Memory Storage**: In the current implementation, data is lost upon server restart (if not using a persistent Postgres DB).
- **Synthetic Data**: The models are currently trained on synthetic data; for real-world accuracy, a massive historical dataset is required.
- **Offline Mode**: The system requires an active Node.js/Python server; no full offline PWA support yet.

---

## 13. SECURITY
- **Validation**: Strict schema validation using **Zod** on both client and server.
- **Type Safety**: Full TypeScript implementation prevents common runtime errors.
- **Environment Separation**: Secure handling of ports and API calls.
- **Input Sanitization**: Numeric coercion ensures no script injection through form fields.

---

## 14. FUTURE SCOPE
- **Real-time IoT Integration**: Connecting soil sensors directly to the API for automatic data entry.
- **User Authentication**: Implementing Passport.js for farmer profiles and field history.
- **Multi-language Support**: Translating the interface into regional languages for better rural reach.
- **Mobile App**: Developing a React Native version for field-use without a laptop.

---

## 15. CONCLUSION
AgriSmart AI successfully demonstrates the potential of integrating modern web technologies with Machine Learning in the agricultural sector. By meeting all objectives—from crop recommendation to risk analysis—the system provides a solid foundation for a real-world decision-support tool. It empowers farmers with data, leading to more sustainable and profitable agricultural practices.

---

## 16. BIBLIOGRAPHY
1. Breiman, L. (2001). "Random Forests". Machine Learning, 45, 5-32.
2. React Documentation - https://reactjs.org
3. Express.js API Reference - https://expressjs.com
4. Scikit-learn User Guide - https://scikit-learn.org
5. Drizzle ORM Documentation - https://orm.drizzle.team

---

## SUPPLEMENTARY INFORMATION

### Folder Structure Explanation
- `/client`: React frontend source code, components, and static assets.
- `/server`: Node.js/Express backend logic and Python ML integration.
- `/shared`: Common TypeScript types and Zod schemas shared by both ends.
- `/shared/schema.ts`: Defines the unified data contract.

### API Endpoints
- `GET /api/predictions`: Retrieves the history of all analyzed records.
- `POST /api/predictions`: Submits new data and triggers ML analysis.
- `POST /api/synthetic-data`: Manually triggers model retraining and data generation.

### Third-Party Libraries Used
- **Frontend**: Lucide React (Icons), Recharts (Charts), Framer Motion (Animations), TanStack Query (State Mgmt).
- **Backend**: Drizzle (ORM), Zod (Validation), Express (Server).
- **Python**: Scikit-learn, Pandas, Numpy.

### Security Mechanisms Implemented
- **Zod Schema Validation**: Ensures data integrity at the API boundary.
- **Pseudo-random Fallback**: Implemented JS-based fallback logic in `routes.ts` if Python is unavailable, ensuring system resilience.
- **CORS/Credentials**: Configured for secure cross-origin resource sharing.

### Version Details
- **Project Version**: 1.0.0
- **Node.js**: Recommended 18.x or 20.x
- **Python**: Preferred 3.11+
- **Tailwind**: v3/v4 compatible
