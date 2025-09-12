# 🚀 MaintenanceAI

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Build](https://img.shields.io/badge/build-passing-brightgreen)](https://render.com/)
[![Made with React](https://img.shields.io/badge/React-18+-61dafb?logo=react)](https://react.dev/)
[![Made with Flask](https://img.shields.io/badge/Flask-2+-000?logo=flask)](https://flask.palletsprojects.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

> **A modern, full-stack expert system for intelligent equipment maintenance scheduling.**
>
> Built with React (Vite), TypeScript, Flask, and TailwindCSS. Designed for reliability, mobile responsiveness, and seamless deployment on Render.

---

## ✨ Features

- **🤖 AI-Driven Maintenance Recommendations**  
  Rule-based expert system backend (Flask) analyzes equipment data and predicts optimal maintenance schedules. Confidence scoring and risk assessment for every recommendation.
- **💎 Modern, Responsive UI**  
  Built with React, TypeScript, and TailwindCSS for a fast, mobile-first experience. Animated, accessible, and professional design using Framer Motion.
- **📊 Equipment History & Analytics**  
  View detailed maintenance history, expert reasoning, and recommendations. Visual confidence meters, status indicators, and cost/risk breakdowns.
- **🚀 Seamless Integration & Deployment**  
  Unified deployment on Render (or any cloud) with environment-based API routing. Local development proxy for smooth frontend-backend integration.

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite, TailwindCSS, Framer Motion, Heroicons  
- **Backend:** Python, Flask  
- **Deployment:** Render.com (or any platform supporting Python & Node.js)

---

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Python 3.9+

### Local Development

1. **Clone the repository:**
   ```sh
   git clone https://github.com/Buzz-brain/maintenance-ai.git
   cd maintenance-scheduling-expert-system
   ```
2. **Install frontend dependencies:**
   ```sh
   npm install
   ```
3. **Install backend dependencies:**
   ```sh
   pip install -r backend/requirements.txt
   ```
4. **Set up environment variables:**
   - Create a `.env` file in the root:
     ```env
     VITE_API_BASE_URL=http://localhost:5000/api
     ```
5. **Start the backend (Flask):**
   ```sh
   python backend/app.py
   ```
6. **Start the frontend (Vite):**
   ```sh
   npm run dev
   ```
7. **Access the app:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:5000/api](http://localhost:5000/api)

---


## 🖼️ Screenshots

Below are real screenshots of the application to showcase its main features and user interface:

### Home Page
![Home Page](images/home.png)
*Landing page introducing the expert system.*

### Dashboard
![Dashboard](images/dashboard.png)
*Main dashboard for scheduling and viewing equipment maintenance.*

### Dashboard (Mobile View)
![Dashboard Mobile](images/dashboard2.png)
*Dashboard optimized for mobile devices.*

### History Page
![History](images/history.png)
*View of maintenance history records.*

### History (Mobile View)
![History Mobile](images/history2.png)
*History page on a mobile device.*

### Alternate Home Views
![Home Alt 1](images/home1.png)
![Home Alt 2](images/home2.png)
*Additional landing page variations.*

---
## 🚀 Deployment (Render)

1. **Build Command:**
   ```sh
   npm install && npm run build && pip install -r backend/requirements.txt
   ```
2. **Start Command:**
   ```sh
   python backend/app.py
   ```
3. **Environment Variables:**
   - Set `VITE_API_BASE_URL` to `/api` in the Render dashboard.

---

## 📁 Project Structure

```text
maintenance-scheduling-expert-system/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── ...
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx
│   │   ├── EquipmentForm.tsx
│   │   ├── History.tsx
│   │   ├── LandingPage.tsx
│   │   ├── ResultsDisplay.tsx
│   │   └── ViewDetailsModal.tsx
│   ├── utils/
│   │   └── storage.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── ...
├── public/
├── .env
├── .env.production
├── package.json
├── vite.config.ts
└── ...
```

---

## 📡 API Reference

- **POST `/api/analyze`**
  - Request: Equipment data JSON
  - Response: Maintenance recommendation JSON

---

## 🧩 Customization & Extensibility
- Add new equipment fields or rules in `backend/app.py` and `src/utils/storage.ts`.
- Update UI/UX in `src/components/` as needed.
- TailwindCSS and Framer Motion make it easy to adjust styles and animations.

---

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

---

## 🙏 Credits

- Built by Buzz-brain.
- Powered by React, Flask, TailwindCSS, and Render.
