# SplitMint — Your Gateway to Karbon 💸

SplitMint is a full-stack expense splitting application inspired by Splitwise.  
It allows users to create groups, add shared expenses, and automatically calculate balances to determine who owes whom.

This project is built to demonstrate real-world full-stack development using the MERN stack.

---
<img width="1919" height="934" alt="image" src="https://github.com/user-attachments/assets/4442d6e1-a856-4ada-984d-8fb499b5a0d5" />


<img width="1919" height="927" alt="image" src="https://github.com/user-attachments/assets/b33ca5cd-57e1-4474-8b68-293a27842fa7" />


## 🚀 Features Implemented (Current Status)

### ✅ Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes (frontend & backend)

---

### ✅ Groups
- Create groups
- Auto-add primary user as a participant
- Fetch all user groups
- Group-level balance calculation

> Note: Group editing & deletion are planned but not implemented yet.

---

### ✅ Participants
- Participants are stored per group
- Used in expense splitting logic

> Note: UI for adding/editing/removing participants is planned.

---

### ✅ Expenses
- Add expense with:
  - Amount
  - Description
  - Date
  - Payer
  - Group association
- Equal split among all participants
- Automatic balance recalculation

---

### ✅ Balance Engine
- Net balance calculation per participant
- Clear indication of:
  - Who owes money
  - Who gets money
- Settlement suggestion logic implemented on backend

---

### ✅ Frontend
- React + Vite
- Tailwind CSS
- Clean UI with reusable components
- Dashboard, Group Details, Add Expense pages

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt

---

## 📂 Project Structure

splitmint/
│
├── backend/
│ ├── src/
│ │ ├── controllers/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── services/
│ │ ├── middleware/
│ │ ├── app.js
│ │ └── index.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── api/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json
│
└── README.md


---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


---

## ▶️ How to Run Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/splitmint.git
cd splitmint
2️⃣ Start Backend
cd backend
npm install
npm run dev
Backend runs on:

http://localhost:5000
3️⃣ Start Frontend
cd frontend
npm install
npm run dev
Frontend runs on:

http://localhost:5173
🧠 Design Decisions
Balance calculations handled on backend for consistency

Frontend kept thin, backend authoritative

Avoided passing critical data through route state

Domain-driven modeling for participants and expenses

🚧 Planned Enhancements
Participant management UI (add/edit/remove)

Custom and percentage split modes

Expense history with filters

Group edit/delete with cascade handling

AI-based expense parsing (MintSense)

Deployment (Render + Vercel)

👨‍💻 Author

Gurmeet Singh Rathor
