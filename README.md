# Crypto Market App

A responsive cryptocurrency market dashboard built with React and TypeScript. It displays candlestick charts and live market details for popular crypto pairs across Binance and KuCoin.

The frontend connects directly to each exchange's REST and WebSocket APIs. A separate Express/TypeScript backend is also included for REST and WebSocket market-data services.

## Features

- Candlestick charts with historical and live market data
- Binance and KuCoin exchange selection
- BTC, ETH, BNB, and SOL trading pairs
- Time intervals from 1 minute to 1 day
- Latest price, percentage change, high, low, volume, and update time
- Responsive desktop and mobile layout
- Automatic WebSocket reconnects
- Separate Express API and WebSocket backend

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- ApexCharts
- Axios
- Native WebSocket API

### Backend

- Node.js
- Express
- TypeScript
- WebSocket (`ws`)
- Axios
- Pino
- Mocha and Chai

## Project Structure

```text
crypto-market-app/
├── frontend/
│   ├── src/
│   │   ├── components/      # Chart and market detail components
│   │   ├── config/          # Exchange configurations
│   │   ├── hooks/           # Historical and WebSocket data hook
│   │   └── types/           # Shared frontend types
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── server/
│   │   ├── api/             # Controllers, routes, services, and WebSockets
│   │   └── common/          # Server, logging, and shared helpers
│   ├── test/
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- Internet access for exchange API and WebSocket connections

No API keys are required for the currently configured public endpoints.

## Getting Started

### 1. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at [http://localhost:3001](http://localhost:3001).

### 2. Start the backend

In a separate terminal:

```bash
cd backend
npm install
npm run dev
```

The backend defaults to [http://localhost:3000](http://localhost:3000).

Set a custom backend port with an environment variable:

```bash
PORT=3000 npm run dev
```

The backend can also use `NODE_ENV`, `REQUEST_LIMIT`, and `SESSION_SECRET` environment variables.

## Available Scripts

### Frontend

Run these commands from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Backend

Run these commands from `backend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npm run dev:debug` | Start the server with the debugger enabled |
| `npm start` | Start the TypeScript server |
| `npm run compile` | Compile the server and build output |
| `npm test` | Run the Mocha test suite |
| `npm run lint` | Run ESLint |

## Backend API

Market-data requests use the following route:

```text
GET /api/:exchange/:market
```

Supported market values are `spot` and `futures`.

Example:

```bash
curl "http://localhost:3000/api/binance/spot?symbol=BTCUSDT&interval=1m&limit=100"
```

Query parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| `symbol` | Yes | Trading pair, for example `BTCUSDT` |
| `interval` | Yes | Candle interval, for example `1m` or `1h` |
| `limit` | Yes | Positive number of candles to request |

The backend also exposes a WebSocket server on the same HTTP port. A client can send a JSON payload such as `{"market":"spot"}` to start market connections and receive broadcast candle updates.

## Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Compile and start the backend:

```bash
cd backend
npm run compile
npm start
```

## Notes

- Historical and live exchange data availability depends on the third-party exchange APIs.
- KuCoin intervals are automatically mapped to KuCoin's REST interval names.
- The frontend currently uses Binance and KuCoin configuration directly; the backend supports additional exchange names in its service and WebSocket modules.
