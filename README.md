# Nigeria Energy Intelligence Platform (NEIP)

A full-stack energy intelligence dashboard providing insights into electricity access, energy indicators, and energy projects across Nigeria's 36 states and the Federal Capital Territory.

> **Data notice:** This project uses synthetic demonstration data. It does not represent official Nigerian energy statistics.

## Overview

The platform provides an interactive dashboard for exploring energy indicators across Nigeria. It includes geographical visualisation, state-level comparisons, energy project records, and administrative dataset uploads.

## Features

- National energy overview and summary statistics.
- Interactive map displaying energy indicators across Nigerian states.
- State-level energy intelligence.
- Charts comparing electricity access across states.
- Energy projects directory.
- Administrative dataset upload and validation.
- Dataset upload history and error reporting.
- Responsive dashboard interface.

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Leaflet
- Recharts

### Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- PostGIS

## Project Structure

```text
NEIP/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── seeders/
│   ├── services/
│   └── README.md
│
├── frontend/
│   ├── src/
│   └── README.md
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/olajidepraisekehinde-coder/neip-energy-intelligence-platform.git
cd neip-energy-intelligence-platform
```

### 2. Backend setup

```bash
cd backend
npm install
```

Configure the required environment variables in a `.env` file, then run the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Configure the frontend API base URL:

```env
VITE_API_BASE_URL=https://neip-energy-intelligence.onrender.com/api
```

Start the development server:

```bash
npm run dev
```

## API

The backend provides endpoints for:

- Dashboard summary and state indicators.
- Energy projects.
- Geographical map data.
- Dataset uploads.
- Dataset upload history.
- Upload validation errors.

See the backend README for detailed API documentation.

## Documentation

- `backend/README.md` — Backend setup, database, migrations, and API documentation.
- `frontend/README.md` — Frontend setup and application documentation.

## Author

Developed as a prototype for the Nigeria Energy Intelligence assessment.