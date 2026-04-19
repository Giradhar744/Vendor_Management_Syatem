# VendorOps — HR Vendor Management System

A full-stack internal tool for HR teams to register and manage vendors (staffing agencies, freelance platforms, and consultants).

Built with **FastAPI** (backend) and **React + TypeScript + Vite** (frontend).

---

## Project Structure

```
DEMO/
├── backend/
│   ├── myenv/              # Python virtual environment (not committed)
│   ├── main.py             # FastAPI application & all endpoints
│   ├── schemas.py          # Pydantic models & validation
│   ├── requirements.txt    # Python dependencies
│   └── .gitignore
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── VendorForm.tsx     # Registration form with validation
    │   │   └── VendorTable.tsx    # Vendor list with filters & actions
    │   ├── services/
    │   │   └── api.ts             # API service layer
    │   ├── types/
    │   │   └── Vendor.ts          # TypeScript type definitions
    │   ├── App.tsx
    │   ├── index.css              # Dark theme styles
    │   └── main.tsx
    ├── package.json
    └── .gitignore
└── Readme.md/    
```

---

## Features

### Core
- Register new vendors with name, category, and contact email
- View all registered vendors in a table
- List auto-updates after adding a new vendor
- In-memory storage — no database required

### Bonus
- Filter vendors by category and status
- Approve vendors (status: Pending Approval → Approved)
- Remove vendors
- Full form validation (required fields, email format, min length)
- Duplicate email detection
- Clean dark-themed responsive UI

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/vendors` | Register a new vendor |
| `GET` | `/vendors` | List all vendors (supports `?category=` & `?status=` filters) |
| `PATCH` | `/vendors/{id}/status` | Update vendor status |
| `DELETE` | `/vendors/{id}` | Remove a vendor |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | React 18, TypeScript, Vite |
| Styling | Pure CSS (no UI library) |
| Storage | In-memory (Python list) |

---

## Running Locally

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm

---

### 1. Clone the repository

```bash
git clone https://github.com/yourname/vendor-management.git
cd vendor-management
```

---

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv myenv

# On macOS/Linux
source myenv/bin/activate

# On Windows
myenv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the backend server
uvicorn main:app --reload --port 8000
```

Backend runs at: **http://localhost:8000**  
API docs available at: **http://localhost:8000/docs**

---

### 3. Frontend Setup

Open a **new terminal window**, then:

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

### 4. Open the app

Visit **http://localhost:5173** in your browser.

> Make sure the backend is running before opening the frontend, otherwise the vendor list will fail to load.

---

## Notes

- Data is stored **in-memory** — restarting the backend clears all vendors
- CORS is configured for `localhost:5173` (Vite default port)
- Both servers must be running simultaneously for the app to work