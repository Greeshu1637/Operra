# Operra

**AI-powered operations management platform for educational institutions.**

Operra centralizes day-to-day campus operations — student services, mess management, hostel maintenance, complaints, analytics, QR attendance, and future machine learning capabilities — into a single, unified platform.

---

## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | React, Vite, Tailwind CSS           |
| Backend    | Flask                               |
| Database   | PostgreSQL                          |
| ORM        | SQLAlchemy                          |
| ML (future)| Python (see `ml/`)                  |

---

## Project Structure

```
Operra/
├── backend/       # Flask API, models, services, and configuration
├── frontend/      # React + Vite SPA
├── database/      # Migrations, seeds, and schema documentation
├── docs/          # Architecture, API specs, and runbooks
├── datasets/      # Training and evaluation data (not committed by default)
└── ml/            # Machine learning pipelines and experiments
```

---

## Getting Started

> **Note:** Application code is not yet implemented. Follow the steps below once starter files are in place.

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # Windows: copy .env.example .env
# Configure .env with your database credentials
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

See `backend/.env.example` for required backend configuration.

---

## License

Proprietary — All rights reserved.
