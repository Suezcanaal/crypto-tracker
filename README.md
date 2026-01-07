# Crypto Portfolio Tracker

A full-stack web application for tracking cryptocurrency portfolios with real-time price data and visual analytics.

## Features

- **Real-time Price Tracking**: Fetches live cryptocurrency prices from CoinGecko API
- **Portfolio Management**: Track holdings of Bitcoin, Ethereum, and Solana
- **Visual Analytics**: Pie chart showing portfolio distribution
- **Responsive Design**: Works on desktop and mobile devices
- **Caching**: Server-side caching for optimized performance

## Tech Stack

### Frontend
- React 18
- Vite (build tool)
- Axios (HTTP client)
- Recharts (data visualization)

### Backend
- Node.js
- Express.js
- Axios (HTTP client)
- CORS (cross-origin resource sharing)
- dotenv (environment variables)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd crypt
   ```

2. Install dependencies for both client and server:
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. Start the development servers:
   ```bash
   # Start the backend server (from server directory)
   cd server
   npm start

   # Start the frontend (from client directory in a new terminal)
   cd client
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

- View your current portfolio holdings in the table
- See the distribution of your portfolio in the pie chart
- Prices are updated automatically from the CoinGecko API
- The server caches prices for 30 seconds to reduce API calls

## API Endpoints

- `GET /api/prices` - Fetches current prices for Bitcoin, Ethereum, and Solana

## Project Structure

```
crypt/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── PortfolioTable.jsx
│   │   │   └── PortfolioPieChart.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/          # Express backend
│   ├── server.js
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC
