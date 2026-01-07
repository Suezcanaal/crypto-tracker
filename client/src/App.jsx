import { useState, useEffect } from 'react'
import axios from 'axios'
import PortfolioTable from './components/PortfolioTable'
import PortfolioPieChart from './components/PortfolioPieChart'
import './App.css'

function App() {
  const [portfolio, setPortfolio] = useState([
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', amount: 0.5 },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', amount: 2.0 },
    { id: 'solana', name: 'Solana', symbol: 'SOL', amount: 10.0 }
  ])
  const [prices, setPrices] = useState({})

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/prices')
        setPrices(response.data)
      } catch (error) {
        console.error('Error fetching prices:', error)
      }
    }
    fetchPrices()
  }, [])

  return (
    <div className="App">
      <h1>Crypto Portfolio Tracker</h1>
      <PortfolioTable portfolio={portfolio} prices={prices} />
      <PortfolioPieChart portfolio={portfolio} prices={prices} />
    </div>
  )
}

export default App
