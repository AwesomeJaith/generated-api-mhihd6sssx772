# Generated Express.js Companies API

This is a complete, self-contained Express.js API written in TypeScript to fetch structured information about companies, their primary location, and multiple contact information entries.

## Features

- GET `/api/companies`: Fetch a list of companies, optionally filtered by name query parameter.
- GET `/api/companies/:id`: Fetch detailed structured information about a specific company by its unique ID.
- Request validation using Zod.
- Proper error handling.
- CORS enabled.
- In-memory mock data.

## Requirements

- Node.js 18 or higher recommended

## Installation and Running

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. The API will be available at `http://localhost:3000`

## API Endpoints

### GET /api/companies

Query Parameters:

- `name` (optional): Filter companies by name (case-insensitive substring match).

Response:

```json
[
  {
    "id": 1,
    "name": "Acme Corporation",
    "industry": "Manufacturing",
    "description": "Leading manufacturer of road runner traps."
  },
  ...
]
```

### GET /api/companies/:id

Response:

```json
{
  "id": 1,
  "name": "Acme Corporation",
  "industry": "Manufacturing",
  "description": "Leading manufacturer of road runner traps.",
  "primaryLocation": {
    "address_line1": "123 Trap St",
    "address_line2": "Suite 100",
    "city": "Desert",
    "state": "CA",
    "postal_code": "90001",
    "country": "USA"
  },
  "contacts": [
    {
      "id": 1,
      "type": "phone",
      "value": "+1-555-1234",
      "is_primary": true
    },
    {
      "id": 2,
      "type": "email",
      "value": "contact@acme.com",
      "is_primary": false
    }
  ]
}
```

## Notes

- This API uses in-memory data and is intended for sandbox or development use only.
- To add more data, modify `src/data/mockData.ts`.
