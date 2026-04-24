# nodejs-api

A simple Node.js REST API built with Express.js.

## Setup

### Install Dependencies

```bash
npm install
```

### Run the Server

```bash
node index.js
```

The server starts on **port 8080**.

## Endpoints

### GET /health

Returns the health status of the API.

**Request:**
```
GET http://localhost:8080/health
```

**Response:**
```json
{ "status": "OK" }
```

**Status Code:** `200 OK`

## Project Structure

```
├── index.js          # Main application entry point
├── package.json      # Project metadata and dependencies
├── .gitignore        # Git ignore rules
└── README.md         # Project documentation
```

## Dependencies

| Package | Type | Purpose |
|---|---|---|
| `express` | Production | Web framework for Node.js |
| `@types/express` | Dev | TypeScript type definitions for Express |
