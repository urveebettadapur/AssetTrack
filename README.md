# AssetTrack

An AngularJS-based inventory and asset management dashboard for tracking institutional equipment, managing asset records, and monitoring availability, condition, and maintenance status.

## Overview

AssetTrack is a web application designed to simplify institutional inventory management. It provides a centralized interface for registering, updating, searching, filtering, and monitoring equipment such as computers, laptops, projectors, printers, and other electronic assets.

The application integrates a local REST API using JSON Server to persist inventory records and support complete CRUD operations.

## Features

- Dashboard with five inventory summary cards:
  - Total Assets
  - Available
  - Issued
  - Under Maintenance
  - Damaged
- Asset registration with form validation.
- Add, edit, and delete asset records.
- Persistent inventory updates through REST API requests.
- Search assets by name or Asset ID.
- Filter assets by category, status, and condition.
- Combine multiple filters and clear them when required.
- Monitor asset quantity, condition, and availability.
- Centralized API operations through an AngularJS service.
- Loading indicators, success messages, and error handling.
- Responsive dashboard layout.

## Technology Stack

- HTML5
- CSS3
- Bootstrap 5.3.3
- JavaScript
- AngularJS 1.8.2
- JSON Server
- REST API
- Node.js and npm

## Project Structure

```text
AssetTrack/
│
├── index.html
├── README.md
├── .gitignore
├── db.json
├── package.json
├── package-lock.json
│
├── css/
│   └── style.css
│
└── js/
    ├── app.js
    ├── controllers/
    │   └── assetController.js
    │
    └── services/
        └── assetService.js
```

## Getting Started

### Prerequisites

- [Node.js and npm](https://nodejs.org/)
- Visual Studio Code
- Live Server extension for Visual Studio Code

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd AssetTrack
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

### Running the Application

**Step 1: Start the JSON Server**

Open a terminal in the project directory and run:

```bash
npx json-server db.json --port 3000
```

The REST API will be available at:

```text
http://localhost:3000/assets
```

Keep this terminal running while using the application.

**Step 2: Launch the frontend**

1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Right-click and select **Open with Live Server**.
4. The AssetTrack dashboard will open in your browser.

Both the JSON Server and frontend server must be running for the application to work correctly.

## REST API Integration

AssetTrack uses JSON Server as a local REST API backend to manage inventory records.

The AngularJS `$http` service communicates with the API through a centralized `assetService`.

**API Base URL:**

```text
http://localhost:3000/assets
```

### Supported Operations

| HTTP Method | Endpoint | Operation |
|---|---|---|
| GET | `/assets` | Retrieve all asset records |
| POST | `/assets` | Register a new asset |
| PUT | `/assets/:id` | Update an existing asset |
| DELETE | `/assets/:id` | Delete an asset |

### Data Persistence

- Inventory records are stored in `db.json`.
- New assets are saved through POST requests.
- Existing records are updated through PUT requests.
- Deleted records are removed through DELETE requests.
- Changes are persisted in the local JSON Server database and remain available after refreshing the application.

**Note:** JSON Server provides a lightweight local backend for development and demonstration. It is not a production database or hosted backend.

## Project Objective

To develop a functional inventory management dashboard using AngularJS fundamentals, form handling, CRUD operations, filtering, and REST API integration, while understanding how frontend applications communicate with a backend service and persist data.