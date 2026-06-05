# 🚀 PRIVIO — PHASE 1: BACKEND FOUNDATION

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment
```bash
# Edit .env file with your actual values
cp .env.example .env   # (if .env not present)
```

Make sure MongoDB is running locally, or update `MONGO_URI` to your cloud connection string.

### Step 3: Start the Server
```bash
# Development mode (auto-reload)
npm run dev

# OR production mode
npm start
```

Server will start on `http://localhost:5000`

---

## 📁 Folder Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Register, Login, GetMe
│   ├── noteController.js  # Notes CRUD
│   └── vaultController.js # Vault CRUD
├── middleware/
│   ├── authMiddleware.js  # JWT verification
│   └── errorMiddleware.js # Error handling
├── models/
│   ├── User.js            # User schema
│   ├── Note.js            # Note schema
│   └── Vault.js           # Vault schema
├── routes/
│   ├── authRoutes.js      # /api/auth/*
│   ├── noteRoutes.js      # /api/notes/*
│   └── vaultRoutes.js     # /api/vault/*
├── utils/
│   └── generateToken.js   # JWT token generator
├── .env                   # Environment variables
├── .env.example           # Template
├── package.json           # Dependencies
└── server.js              # Entry point
```

---

## 🔗 API Endpoints Ready to Test

### Auth (No Token Required)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{name, email, password}` | Create account |
| POST | `/api/auth/login` | `{email, password}` | Login |
| GET | `/api/auth/me` | Header: `Bearer <token>` | Get current user |

### Notes (Token Required)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/notes` | `{title, content, category?}` | Create note |
| GET | `/api/notes` | — | Get all YOUR notes |
| PUT | `/api/notes/:id` | `{title?, content?, category?}` | Update note |
| DELETE | `/api/notes/:id` | — | Delete note |

### Vault (Token Required)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/vault` | `{website, username, password, notes?}` | Create entry |
| GET | `/api/vault` | — | Get all YOUR entries |
| PUT | `/api/vault/:id` | `{website?, username?, password?, notes?}` | Update entry |
| DELETE | `/api/vault/:id` | — | Delete entry |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check if server is running |

---

## 🧪 Test with Thunder Client / Postman

### 1. Register a User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Ankitha Rathod",
  "email": "ankitha@privio.com",
  "password": "securepass123"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "ankitha@privio.com",
  "password": "securepass123"
}
```
**Response:** `{ "token": "eyJ...", "user": {...} }`

### 3. Create a Note (Use the token!)
```
POST http://localhost:5000/api/notes
Content-Type: application/json
Authorization: Bearer eyJ...

{
  "title": "My First Secure Note",
  "content": "This is private data only I can see.",
  "category": "personal"
}
```

### 4. Get All Your Notes
```
GET http://localhost:5000/api/notes
Authorization: Bearer eyJ...
```

---

## 🔐 Security Features Already Built In

- ✅ Passwords hashed with bcrypt (salt: 10)
- ✅ JWT tokens with 7-day expiry
- ✅ All protected routes verify token
- ✅ `userId` extracted from JWT (never from body)
- ✅ Every query filters by `userId` — **zero cross-user access**
- ✅ No passwords returned in any response
- ✅ CORS configured for frontend origin
- ✅ Consistent error handling

---

## ⚠️ IMPORTANT: Before Phase 2

Make sure these work perfectly:
1. ✅ Register → returns token
2. ✅ Login → returns token
3. ✅ `GET /api/auth/me` → returns user (no password)
4. ✅ Create note with token → note saved with correct userId
5. ✅ Get notes → only YOUR notes returned
6. ✅ Try accessing notes without token → 401 error

---

## 🎯 Next Phase (Phase 2: Frontend)

Once backend is tested and working:
- React + Vite setup
- Tailwind CSS with Privio dark theme
- AuthContext with localStorage
- Axios interceptors
- Login / Signup pages
- Dashboard, Notes, Vault pages
- Protected routes

**Ready to proceed when you say go.**

---

## 🛠️ Troubleshooting

| Issue | Fix |
|-------|-----|
| `Cannot connect to MongoDB` | Make sure MongoDB is running: `mongod` or use MongoDB Atlas URI |
| `Module not found` | Run `npm install` again |
| `Port already in use` | Change `PORT` in `.env` or kill process on 5000 |
| `CORS error` | Make sure frontend runs on `http://localhost:5173` (Vite default) |

---

Built for Privio 🔐 — Secure Personal Vault System
