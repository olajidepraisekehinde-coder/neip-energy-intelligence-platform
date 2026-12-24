# Nigeria Energy Intelligence Platform (NEIP)

A web-based energy intelligence dashboard designed to provide insights into electricity access, grid reliability, clean cooking access, and energy projects across Nigeria's 36 states and the Federal Capital Territory.

The platform presents energy indicators through interactive visualisations, geographical mapping, comparative charts, and state-level intelligence.

## Features

- **National Energy Dashboard:** Displays key national energy indicators, including electricity access, grid reliability, clean cooking access, and energy projects.
- **Interactive Nigeria Map:** Visualises electricity access indicators across Nigerian states using geographical boundaries.
- **State Intelligence:** Explore individual state energy indicators with search and filtering capabilities.
- **Energy Projects:** Browse and analyse recorded energy projects across states.
- **Energy Performance:** Visualise national energy performance indicators.
- **State Rankings:** Compare states based on electricity access performance.
- **Regional Comparison:** Compare energy access across Nigeria's six geopolitical zones.
- **Dataset Management:** Upload Excel datasets through an administrative interface.
- **Upload History:** View previous dataset uploads and their processing results.
- **Responsive Interface:** Designed to work across desktop, tablet, and mobile devices.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Recharts
- React Leaflet
- Leaflet
- Lucide React
- react-icons

### Backend
- Node.js
- Express.js
- Sequelize ORM

### Database and Geospatial Technology
- PostgreSQL
- PostGIS

## Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   └── layout/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   └── apiRequest.js
│   │
│   ├── hooks/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Application Pages

| Page | Description |
|---|---|
| Dashboard | National energy indicators and visualisations. |
| Overview | Summary of national energy performance. |
| State Intelligence | State-level energy indicator exploration. |
| Energy Projects | Project records and project analysis. |
| Data Management | Dataset uploading and upload history. |

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/olajidepraisekehinde-coder/neip-energy-intelligence.git
```

Navigate to the frontend directory:

```bash
cd neip-energy-intelligence/frontend
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the frontend root directory.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For production, configure the variable with the deployed backend API address.

### Run Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The production build will be generated inside the `dist` directory.

## API Integration

The frontend communicates with the Express backend through HTTP requests.

The API handles:

- National energy summaries.
- State-level energy indicators.
- Energy project records.
- Geographical data for map visualisation.
- Dataset uploads.
- Dataset upload history.
- Dataset validation errors.

## Dataset Information

The platform uses the demonstration workbook supplied for the NEIP prototype challenge.

The dataset contains synthetic energy indicators and illustrative project records for Nigeria's 36 states and the Federal Capital Territory.

These records are intended for demonstration and testing purposes.

## Deployment

The frontend can be deployed using platforms such as Vercel or Netlify.

Configure the production environment variable:

```env
VITE_API_BASE_URL=https://your-backend-domain/api
```

Ensure the deployed backend permits requests from the frontend domain through CORS configuration.

## Disclaimer

**Demo data — not official statistics.**

The energy indicators and project records presented on this platform are synthetic demonstration data. They should not be interpreted as verified or officially published Nigerian energy statistics.

# Nigeria Energy Intelligence Platform (NEIP)

A prototype energy intelligence platform designed to provide insights into electricity access, grid reliability, clean cooking access, and energy projects across Nigeria.

NEIP combines geographical visualisation, interactive dashboards, comparative analytics, and dataset management to make energy indicators easier to explore and understand.

## Project Overview

The platform provides a centralised view of energy indicators across Nigeria's 36 states and the Federal Capital Territory.

It consists of two main applications:

- **Frontend:** An interactive dashboard for exploring energy indicators and managing dataset uploads.
- **Backend:** A REST API responsible for data processing, database operations, geographical data and dataset management.

## Key Features

- National energy performance dashboard.
- Interactive map showing electricity access across Nigerian states.
- State-level energy intelligence.
- Electricity access comparison charts.
- Regional energy performance comparisons.
- Energy project records and exploration.
- Excel dataset upload and validation.
- Dataset upload history and error reporting.
- Geospatial data storage and processing using PostGIS.
- Responsive public-facing interface.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Mapping | Leaflet, React Leaflet |
| Backend | Node.js, Express.js |
| ORM | Sequelize |
| Database | PostgreSQL |
| Geospatial Extension | PostGIS |
| Dataset Processing | XLSX |
| Deployment | Render, Neon PostgreSQL |

## Project Architecture

```text
neip-energy-intelligence/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── seeders/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   └── README.md
│
└── README.md
```

## Getting Started

To run the complete application locally, configure both the frontend and backend.

### Prerequisites

- Node.js
- npm
- PostgreSQL
- PostGIS
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/olajidepraisekehinde-coder/neip-energy-intelligence.git

cd neip-energy-intelligence
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the backend environment variables using the instructions in `backend/README.md`.

Run database migrations and seeders according to the backend documentation.

Start the development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## API Overview

The backend provides endpoints for:

| Endpoint | Description |
|---|---|
| `/api/dashboard/summary` | National energy summary |
| `/api/dashboard/states` | State-level energy indicators |
| `/api/dashboard/projects` | Energy project records |
| `/api/dashboard/map` | Geographical state data |
| `/api/datasets/upload` | Upload energy datasets |
| `/api/datasets/history` | Retrieve dataset upload history |
| `/api/datasets/:uploadId/errors` | Retrieve dataset validation errors |

For detailed API documentation, refer to `backend/README.md`.

## Database and Geospatial Data

The platform uses PostgreSQL for structured data storage and PostGIS for geographical data management.

State boundaries are stored as MultiPolygon geometries using the WGS 84 coordinate reference system (SRID 4326).

This enables geographical visualisation of energy indicators across Nigerian states.

## Dataset Information

The prototype uses the demonstration workbook supplied for the development challenge.

It contains synthetic state-level energy indicators and illustrative energy project records.

Dataset uploads are processed through the backend, validated, and stored in PostgreSQL.

## Deployment

- Frontend: neip-electricity.netlify.app
- Backend API: https://neip-energy-intelligence.onrender.com
- Database: Neon PostgreSQL

## Important Disclaimer

**Demo data — not official statistics.**

The energy indicators and project records displayed on this platform are synthetic demonstration data. They are intended for prototype development and testing and should not be interpreted as verified or officially published Nigerian energy statistics.

## Project Purpose

This platform was developed as a prototype for the NEIP development challenge to demonstrate the integration of web technologies, database management, geospatial data, data visualisation, and dataset processing in an energy intelligence application.