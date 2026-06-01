# 🌍 AI Travel Planner Frontend

A modern AI-powered travel planning application built with Next.js that helps users generate personalized travel itineraries, budget estimates, and hotel recommendations using artificial intelligence.

## ✨ Features

* User Authentication (Login & Registration)
* AI-Powered Travel Itinerary Generation
* Budget Estimation
* Hotel Recommendations
* Trip History Management
* Regenerate Individual Travel Days
* Responsive Design
* Protected Routes
* JWT Authentication Support

---

## 🛠️ Tech Stack

### Frontend

* Next.js
* React.js
* Tailwind CSS
* Axios
* React Context API

### Backend Integration

* Express.js API
* MongoDB
* JWT Authentication
* Groq AI

---

## 📂 Project Structure

```text
frontend/
│
├── app/
├── components/
├── context/
├── services/
├── hooks/
├── public/
├── styles/
├── .env.local
├── package.json
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone <repository_url>
```

### Navigate to Frontend

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🔗 Backend Connection

The frontend communicates with the backend API through:

```text
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

Production Example:

```text
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api/v1
```

---

## 🌍 Deployment (Vercel)

1. Push code to GitHub
2. Open Vercel
3. Import Repository
4. Configure Environment Variable

```env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api/v1
```

5. Click Deploy

---

## 📱 Main Pages

* Home Page
* Login Page
* Register Page
* Create Trip Page
* Trip Details Page
* Profile Page
* Trip History Page

---

## 👨‍💻 Author

**Prathviraj Gowda**

LinkedIn: https://linkedin.com/in/prathviraj-gowda

GitHub: https://github.com/gPrathvi

---


