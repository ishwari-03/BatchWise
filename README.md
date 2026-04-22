# BatchWise 🎓

**BatchWise** is a comprehensive campus placement and career guidance platform designed specifically for Indian engineering students. It bridges the gap between juniors and seniors, allowing for seamless sharing of interview experiences, placement insights, and campus-specific knowledge.

---

## 🚀 Key Features

- **Campus-Specific Feed**: A dedicated space for your institution. Only fellow campus-mates can view and discuss posts specific to your college.
- **General Feed**: Explore placement experiences and technical discussions from all over India.
- **BatchWise AI**: A built-in AI assistant powered by Groq (Llama 3.3) to help with resume tips, DSA questions, and mock interview preparations.
- **Company Tracking**: Detailed views of visiting companies and the experiences of seniors who interviewed there.
- **Communities**: Join specialized groups for DSA, Web Dev, Off-campus opportunities, and more.
- **Karma System**: A gamified experience where users earn "Karma" for helping others and sharing high-quality experiences.
- **Dynamic Profiles**: Manage your bio, track your posts/comments, and showcase your placement journey.

---

## 🛠️ Tech Stack

### **Frontend**
- **React (Vite)**: For a lightning-fast user experience.
- **Tailwind CSS**: For modern, responsive styling.
- **Zustand**: Clean and efficient global state management.
- **Lucide React**: Premium iconography.


### **Backend**
- **Node.js & Express**: Scalable server architecture.
- **MongoDB & Mongoose**: Flexible NoSQL database for managing complex community and post relationships.
- **Groq Cloud API**: Powering the AI assistant with ultra-fast inference.
- **JWT**: Secure, token-based authentication.

---

## ⚙️ Installation & Setup

### **Prerequisites**
- Node.js (v16 or higher)
- MongoDB (Local or Atlas)
- Groq API Key

### **1. Clone the repository**
```bash
git clone https://github.com/ishwari-03/BatchWise.git
cd BatchWise
```

### **2. Server Setup**
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
GROQ_API_KEY=your_groq_api_key
```

### **3. Client Setup**
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚦 Running the App

### **Start Backend**
```bash
cd server
npm run dev
```

### **Start Frontend**
```bash
cd client
npm run dev
```

---
