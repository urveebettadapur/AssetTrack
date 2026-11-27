# AssetTrack

An AngularJS-based inventory and asset management dashboard for tracking institutional equipment, managing asset records, and monitoring availability and maintenance status.

## Overview

AssetTrack is a web application designed to simplify institutional inventory management. It provides a centralized interface for registering, updating, searching, filtering, and monitoring equipment such as computers, laptops, projectors, printers, and other electronic assets.

## Features

- Dashboard with inventory summary cards.
- Asset registration with form validation.
- Add, edit, and delete asset records.
- Search assets by name or Asset ID.
- Filter assets by category and status.
- Monitor Available, Issued, and Under Maintenance assets.
- Display asset condition and quantity.
- REST API integration using AngularJS $http.
- Centralized API operations through an AngularJS service.
- Loading indicators and error handling.
- Responsive dashboard layout.

## Technology Stack

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- AngularJS 1.8.2
- REST API
- JSONPlaceholder

## Project Structure

AssetTrack/
│
├── index.html
├── README.md
├── .gitignore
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

## Getting Started

1. Clone the repository.

2. Open the project folder in Visual Studio Code.

3. Open the project using Live Server or another local HTTP server.

4. Ensure you have an active internet connection to load the CDN resources and access the REST API.

5. Open the application in your browser.

## API Integration

AssetTrack uses JSONPlaceholder to demonstrate REST API integration.

- GET: Fetches sample inventory data.
- POST: Demonstrates submitting new asset records.

JSONPlaceholder is a testing API. POST requests simulate successful creation and do not permanently store records on the server. Asset changes made through the dashboard are maintained in the application's current session.

## Project Objective

To develop a functional inventory management dashboard using AngularJS fundamentals, form handling, CRUD operations, filtering, and REST API integration.