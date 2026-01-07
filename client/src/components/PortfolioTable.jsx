import React from 'react'

const PortfolioTable = ({ portfolio, prices }) => {
  const calculateValue = (asset) => {
    const price = prices[asset.id]?.usd || 0
    return asset.amount * price
  }

  const totalValue = portfolio.reduce((total, asset) => total + calculateValue(asset), 0)

  return (
    <div>
      <h2>Portfolio Holdings</h2>
      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Symbol</th>
            <th>Amount Held</th>
            <th>Current Price</th>
            <th>Market Value</th>
          </tr>
        </thead>
        <tbody>
          {portfolio.map(asset => (
            <tr key={asset.id}>
              <td>{asset.name}</td>
              <td>{asset.symbol}</td>
              <td>{asset.amount}</td>
              <td>${prices[asset.id]?.usd?.toFixed(2) || 'N/A'}</td>
              <td>${calculateValue(asset).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="4">Total Portfolio Value</td>
            <td>${totalValue.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default PortfolioTable
