# Crypto Market App

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)

A responsive cryptocurrency market dashboard built with React and TypeScript. View interactive candlestick charts, live exchange updates, and market details for major USDT trading pairs.

The repository contains two independent applications:

- **Frontend:** a Vite/React dashboard that connects directly to public Binance and KuCoin APIs.
- **Backend:** an Express/TypeScript REST and WebSocket server that can aggregate market data from additional exchanges.

> [!NOTE]
> Market data is provided by third-party exchanges. Availability, rate limits, and data accuracy depend on each exchange.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Available Scripts](#available-scripts)
- [Backend API](#backend-api)
- [Backend WebSocket](#backend-websocket)
- [Environment Variables](#environment-variables)
- [Production Build](#production-build)
- [Troubleshooting](#troubleshooting)

## Features

- Interactive candlestick chart powered by ApexCharts
- Binance and KuCoin exchange selection
- BTC, ETH, BNB, and SOL USDT pairs
- 1m, 5m, 15m, 1h, 4h, and 1d chart intervals
- Historical candle loading and live WebSocket updates
- Latest price, candle change, high, low, volume, and update time
- Automatic WebSocket reconnection
- Responsive desktop and mobile layout
- Separate REST and WebSocket backend service
- Express request validation and centralized error handling

## Tech Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React 18 | User interface |
| TypeScript | Static typing |
| Vite | Development server and production bundler |
| Tailwind CSS | Responsive styling |
| ApexCharts | Candlestick visualization |
| Axios | Historical market-data requests |
| Native WebSocket API | Live candle updates |
| date-fns | Timestamp formatting |
| Lucide React | Interface icons |

### Backend

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express 4 | REST API server |
| TypeScript | Static typing |
| `ws` | WebSocket server and upstream connections |
| Axios | Exchange API requests |
| Joi | Request validation |
| Pino | Structured logging |
| Mocha and Chai | Backend tests |

## Project Structure

```text
crypto-market-app/
├── frontend/
│   ├── src/
│   │   ├── components/      # Chart and market detail UI
│   │   ├── config/          # Binance and KuCoin configuration
│   │   ├── hooks/           # Historical and WebSocket data hook
│   │   └── types/           # Frontend TypeScript types
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── server/
│   │   ├── api/
│   │   │   ├── controllers/ # REST routes and controllers
│   │   │   ├── services/    # Exchange request implementations
│   │   │   ├── websockets/  # WebSocket aggregation server
│   │   │   └── middlewares/ # Validation and error handling
│   │   └── common/          # Server, logging, and shared helpers
│   ├── test/                # Mocha tests
│   └── package.json
└── README.md
```

## Architecture

```text
┌────────────────────┐       Public REST/WebSocket APIs
│  React Dashboard   │──────────────────────────────────┐
│  Frontend :3001    │                                  │
└────────────────────┘                                  ▼
                                               Binance / KuCoin

┌────────────────────┐       Exchange REST/WebSocket APIs
│  Express Backend   │──────────────────────────────────┐
│  REST + WS :3000   │                                  │
└────────────────────┘                                  ▼
                                      Multiple configured exchanges
```

The frontend is the primary dashboard and does not require the backend to run. The backend is a standalone service for REST and WebSocket market-data integration.

## Prerequisites

- Node.js 18 or newer
- npm
- Internet access for exchange REST and WebSocket endpoints

No API keys are required for the public endpoints currently used by the dashboard.

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/vishalranaut/crypto-market-app.git
cd crypto-market-app
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

### 3. Start the optional backend

In a separate terminal:

```bash
cd backend
npm install
npm run dev
```

The backend starts at [http://localhost:3000](http://localhost:3000).

## Available Scripts

### Frontend

Run these commands from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3001 |
| `npm run build` | Create an optimized build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Backend

Run these commands from `backend/`:

| Command | Description |
| --- | --- |
| `npm start` | Start the server with `ts-node` |
| `npm run dev` | Start with Nodemon and formatted Pino logs |
| `npm run dev:debug` | Start with the Node debugger enabled |
| `npm run compile` | Build the TypeScript application |
| `npm test` | Run the Mocha test suite |
| `npm run test:debug` | Run tests with the Node debugger |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and apply fixes |

## Backend API

Market-data requests use:

```text
GET /api/:exchange/:market
```

- `exchange`: exchange identifier, such as `binance`, `kucoin`, `bybit`, or `mexc`
- `market`: `spot` or `futures`
- `symbol`: trading pair, such as `BTCUSDT`
- `interval`: candle interval, such as `1m` or `1h`
- `limit`: positive integer number of candles

Example:

```bash
curl "http://localhost:3000/api/binance/spot?symbol=BTCUSDT&interval=1m&limit=100"
```

Example response shape:

```json
{
  "data": {},
  "message": "Crypto data fetched successfully",
  "error": false
}
```

The response data shape varies according to the selected upstream exchange.

Supported exchange service entries include Binance, Bybit, KuCoin, MEXC, CoinGecko, CryptoCompare, CoinAPI, Kraken, and Bitfinex. Support can vary because upstream endpoints and response formats differ.

## Backend WebSocket

The backend WebSocket server uses the same HTTP server and port as Express.

Send a JSON message after connecting to select a market:

```json
{"market":"spot"}
```

or:

```json
{"market":"futures"}
```

The server starts upstream WebSocket connections for configured exchanges and broadcasts received candle data to connected clients.

```javascript
const socket = new WebSocket("ws://localhost:3000");

socket.addEventListener("open", () => {
  socket.send(JSON.stringify({ market: "spot" }));
});

socket.addEventListener("message", (event) => {
  console.log(JSON.parse(event.data));
});
```

## Environment Variables

The backend loads environment variables from a `.env` file.

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP and WebSocket server port |
| `REQUEST_LIMIT` | `100kb` | Maximum JSON, URL-encoded, and text request body size |
| `SESSION_SECRET` | `undefined` | Cookie signer secret |
| `NODE_ENV` | `undefined` | Runtime environment |

Example:

```dotenv
PORT=3000
REQUEST_LIMIT=100kb
SESSION_SECRET=replace-with-a-long-random-secret
NODE_ENV=development
```

## Production Build

### Frontend

```bash
cd frontend
npm run build
```

Deploy the generated `frontend/dist/` directory to a static host.

### Backend

```bash
cd backend
npm run compile
npm start
```

Set `PORT` and other environment variables for the target runtime.

## Troubleshooting

### Frontend cannot load market data

- Confirm internet access to `api.binance.com` or `api.kucoin.com`.
- Check the browser console for CORS or exchange rate-limit errors.
- Try switching exchanges or pairs.
- The Binance API may be unavailable in some regions or networks.

### WebSocket reconnects repeatedly

- Confirm the exchange WebSocket endpoint is reachable.
- Check whether a VPN, firewall, proxy, or browser extension is blocking WebSockets.
- Wait for the built-in retry delay; the frontend retries every five seconds.

### Backend returns an upstream API error

- Verify the exchange, market, symbol, interval, and limit values.
- Some exchange and interval combinations are not valid.
- Review Pino logs for the complete upstream request URL and error.

## Disclaimer

This project is for market visualization and educational purposes only. It does not provide financial advice, trading guarantees, or historical-data completeness.
