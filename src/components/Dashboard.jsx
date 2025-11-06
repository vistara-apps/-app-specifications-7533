import React, { useState } from 'react'
import { Search, Filter, TrendingUp, AlertTriangle } from 'lucide-react'
import MemeCoinCard from './MemeCoinCard'
import StatsCard from './StatsCard'
import TrendingChart from './TrendingChart'
import { mockMemeCoins, mockStats } from '../data/mockData'

const Dashboard = ({ onCoinSelect, selectedCoin }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('volume')
  const [filterRisk, setFilterRisk] = useState('all')

  const filteredCoins = mockMemeCoins
    .filter(coin => 
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(coin => filterRisk === 'all' || coin.riskLevel === filterRisk)
    .sort((a, b) => {
      switch (sortBy) {
        case 'volume':
          return b.tradingVolume24h - a.tradingVolume24h
        case 'marketCap':
          return b.marketCap - a.marketCap
        case 'risk':
          return a.riskScore - b.riskScore
        default:
          return 0
      }
    })

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-gray-800">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold">Meme Coin Discovery</h1>
            <p className="text-gray-400 mt-1">Discover and analyze Solana meme coins</p>
          </div>
          
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search coins..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary w-full sm:w-64"
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="volume">Sort by Volume</option>
              <option value="marketCap">Sort by Market Cap</option>
              <option value="risk">Sort by Risk</option>
            </select>
            
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="p-4 lg:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
          {mockStats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Meme Coins List */}
          <div className="xl:col-span-2">
            <div className="bg-surface rounded-lg border border-gray-800 p-4 lg:p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Trending Meme Coins</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <TrendingUp className="w-4 h-4" />
                  <span>Live Data</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {filteredCoins.map((coin) => (
                  <MemeCoinCard
                    key={coin.tokenAddress}
                    coin={coin}
                    onClick={() => onCoinSelect(coin)}
                    isSelected={selectedCoin?.tokenAddress === coin.tokenAddress}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Trending Chart */}
          <div className="xl:col-span-1">
            <TrendingChart />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard