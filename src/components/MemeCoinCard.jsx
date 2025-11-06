import React from 'react'
import { TrendingUp, TrendingDown, Shield, Users, ExternalLink } from 'lucide-react'
import RiskBadge from './RiskBadge'

const MemeCoinCard = ({ coin, onClick, isSelected }) => {
  const formatNumber = (num) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`
    return `$${num.toFixed(2)}`
  }

  const formatVolume = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const isPositive = coin.priceChange24h >= 0

  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-lg border transition-all cursor-pointer hover:shadow-card ${
        isSelected 
          ? 'border-primary bg-primary/5' 
          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white font-bold">
            {coin.symbol.slice(0, 2)}
          </div>
          <div>
            <h3 className="font-semibold text-white">{coin.name}</h3>
            <p className="text-sm text-gray-400">{coin.symbol}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <RiskBadge level={coin.riskLevel} score={coin.riskScore} />
          {coin.xAccount && (
            <ExternalLink className="w-4 h-4 text-gray-400 hover:text-white" />
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <div>
          <p className="text-gray-400">Market Cap</p>
          <p className="font-semibold text-white">{formatNumber(coin.marketCap)}</p>
        </div>
        
        <div>
          <p className="text-gray-400">24h Volume</p>
          <p className="font-semibold text-white">{formatVolume(coin.tradingVolume24h)}</p>
        </div>
        
        <div>
          <p className="text-gray-400">24h Change</p>
          <div className={`flex items-center space-x-1 font-semibold ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            <span>{Math.abs(coin.priceChange24h).toFixed(1)}%</span>
          </div>
        </div>
        
        <div>
          <p className="text-gray-400">Holders</p>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3 text-gray-400" />
            <span className="font-semibold text-white">{coin.holderCount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-700">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">
              Community: <span className="text-white font-semibold">{coin.communityScore}/100</span>
            </span>
            <span className="text-gray-400">
              Dev: <span className="text-white font-semibold">{coin.developerScore}/100</span>
            </span>
          </div>
          <span className="text-gray-400">
            {new Date(coin.launchDate).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MemeCoinCard