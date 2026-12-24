## Project Structure

```text
backend/
├── config/
│   ├── config.js
│   └── database.js
├── controller/
├── dashboard.controller.js
├── datasetUpload.controller.js
└── datasetHistory.controller.js
├── middleware/
│   └── upload.middleware.js
├── migrations/
├── models/
├── routes/
│   ├── dashboard.routes.js
│   └── datasetUpload.routes.js
├── scripts/
│   └── importStateBoundaries.scripts.js
├── seeders/
├── services/
│   └── datasetImport.service.js
├── uploads/
│   ├── boundaries/
│   └── datasets/
├── .env
├── .gitignore
├── .sequelizerc
├── package.json
└── server.js
```

The backend follows a modular structure:

- **config:** Database connection and environment configuration.
- **controllers:** Handle incoming HTTP requests and responses.
- **middleware:** Handle file uploads and request processing.
- **migrations:** Define and manage database schema changes.
- **models:** Define database entities and relationships using Sequelize.
- **routes:** Register API endpoints.
- **scripts:** Handle database utility operations, including state boundary imports.
- **seeders:** Populate initial database records.
- **services:** Contain dataset processing, validation, and import logic.
- **uploads:** Store uploaded datasets and geographic boundary files.

## Installation and Configuration

### Prerequisites

Before installing the backend, ensure you have:

- Node.js and npm installed.
- PostgreSQL installed.
- PostGIS extension installed.
- Git installed.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd NEIP/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend root directory.

Add the following configuration:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=neip_energy_intelligence
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_DIALECT=postgres
```

Replace `your_database_password` with your PostgreSQL password.

**Important:** Never commit your `.env` file or expose database credentials in version control.

### 4. Database Setup

Create a PostgreSQL database named:

```text
neip_energy_intelligence
```

Connect to the database and enable PostGIS:

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
```

Verify the installation:

```sql
SELECT PostGIS_Full_Version();
```

### 5. Start the Development Server

Run:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

For production:

```bash
npm start
```

## Database Management

The project uses Sequelize CLI to manage database migrations and seeders.

### 1. Run Database Migrations

After configuring the database, run:

```bash
npx sequelize-cli db:migrate
```

This creates the required database tables, relationships, constraints and indexes.

To check migration status:

```bash
npx sequelize-cli db:migrate:status
```

### 2. Seed Initial State Records

Run:

```bash
npx sequelize-cli db:seed:all
```

The state seeder populates the database with Nigeria's 36 states and the Federal Capital Territory (FCT).

### 3. Import State Boundary Geometries

The application uses PostGIS to store and process Nigerian state boundary geometries.

Place the Nigeria state GeoJSON file in:

```text
uploads/boundaries/nigeria-regions.geojson
```

Run the boundary import script:

```bash
node scripts/importStateBoundaries.scripts.js
```

The script matches geographic features to existing state records using their state codes and imports their MultiPolygon geometries into PostGIS.

### 4. Verify State Boundaries

Run this SQL query:

```sql
SELECT
    COUNT(*) AS total_states,
    COUNT(boundary) AS states_with_boundaries,
    COUNT(*) FILTER (
        WHERE ST_IsValid(boundary)
    ) AS valid_boundaries
FROM states;
```

The expected result is:

- Total states: 37
- States with boundaries: 37
- Valid boundaries: 37

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### 1. Dashboard Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/summary` | Retrieves overall dashboard statistics. |
| GET | `/dashboard/states` | Retrieves Nigerian states and their latest energy indicators. |
| GET | `/dashboard/projects` | Retrieves energy project records. |
| GET | `/dashboard/map` | Retrieves state boundary geometries and energy indicators as GeoJSON. |

### 2. Dataset Upload Endpoint

**POST** `/datasets/upload`

Uploads an Excel workbook and imports its energy indicator and project records.

Content-Type: `multipart/form-data`

Request fields:

| Field | Type | Description |
|---|---|---|
| file | File | Excel workbook (`.xlsx` or `.xls`). |
| dataSource | String | Dataset source. |
| collectionDate | Date | Date the data was collected. |
| methodology | String | Data collection methodology. |
| geographicLevel | String | Geographic level of the dataset. |
| confidenceLevel | String | Dataset confidence level. |

Maximum file size: 5 MB.

### 3. Retrieve Dataset Validation Errors

**GET** `/datasets/:uploadId/errors`

Retrieves validation errors associated with a particular dataset upload.

Example:

```http
GET /api/datasets/17/errors
```

The response includes:

- Upload ID.
- Number of validation errors.
- Row number.
- Field containing the invalid value.
- Rejected value.
- Validation error message.

### 4. Dataset Import Responses

A successful import returns an upload summary containing:

- Upload ID.
- Upload status.
- Total rows.
- Successful rows.
- Failed rows.
- Indicator import summary.
- Project import summary.

Possible upload statuses:

| Status | Description |
|---|---|
| success | All records imported successfully. |
| partial | Some records imported while others failed validation. |
| failed | The import could not be completed. |

### 5. Map Response Format

The map endpoint returns a GeoJSON FeatureCollection.

Each feature contains:

- State ID.
- State name.
- State code.
- Reporting year.
- Electricity access percentage.
- Grid reliability percentage.
- Clean cooking access percentage.
- State boundary geometry.

### 4. Dataset Upload History

**GET** `/datasets/history`

Retrieves the latest 20 dataset upload records, ordered from newest to oldest.

The response includes:

- Upload ID.
- Original filename.
- Upload status.
- Total rows processed.
- Successful rows.
- Failed rows.
- Data source.
- Collection date.
- Methodology.
- Geographic level.
- Confidence level.
- Upload date.

This endpoint allows users to review previous dataset uploads and monitor their processing results.


## Dataset Format and Validation

The dataset import service accepts Excel workbooks (`.xlsx` and `.xls`) containing two required worksheets.

### 1. Required Worksheets

**State_Indicators**

Contains state-level energy indicators, including:

- State name and state code.
- Electricity access percentage.
- Grid supply reliability percentage.
- Clean cooking access percentage.
- Mini-grid site count.
- Solar public facility project count.
- Average electricity tariff.
- Population.
- Latitude and longitude.
- Reporting year.

**Demo_Project_Records**

Contains individual energy project records, including:

- Project ID.
- Project name.
- State.
- Project type.
- Project status.
- Installed capacity.
- Number of beneficiaries.
- Geographic coordinates.
- Commissioning year.

### 2. Data Validation Rules

The import service validates:

- Required state names and state codes.
- Percentage values between 0 and 100.
- Valid geographic coordinates.
- Non-negative population, tariff and project values.
- Valid reporting years.
- Required worksheet availability.
- Non-empty worksheet records.
- Duplicate project identifiers within an uploaded workbook.

Invalid rows are excluded from successful imports and recorded in the `dataset_upload_errors` table with their row numbers, rejected values and validation messages.

### 3. Dataset Import Behaviour

The import service supports:

- Processing state indicators and energy project records.
- Updating existing state indicators for the same state and reporting year.
- Updating existing projects instead of creating duplicate records.
- Recording upload summaries.
- Tracking successful and failed rows.
- Transaction-based database operations.

### 4. Synthetic Data Disclaimer

**Important:** This prototype uses synthetic demonstration data supplied for development and assessment purposes.

The energy indicators and project records must not be interpreted as official Nigerian energy statistics.

All dashboard representations should clearly display:

"Demo data — not official statistics."