import React, { useState } from 'react'
import { 
  ArrowLeft, 
  ExternalLink, 
  Shield, 
  Users, 
  TrendingUp,
  Twitter,
  MessageCircle,
  Globe,
  Copy,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import RiskBadge from './RiskBadge'

const MemeCoinDetail = ({ coin, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const priceData = [
    { time: '1h', price: 0.00012 },
    { time: '2h', price: 0.00015 },
    { time: '3h', price: 0.00018 },
    { time: '4h', price: 0.00016 },
    { time: '5h', price: 0.00019 },
    { time: '6h', price: 0.00022 },
    { time: '7h', price: 0.00025 },
  ]

  const holderDistribution = [
    { name: 'Top 10 Holders', value: coin.top10HolderPercentage, color: '#EF4444' },
    { name: 'Other Holders', value: 100 - coin.top10HolderPercentage, color: '#10B981' },
  ]

  const riskFactors = [
    { 
      factor: 'Liquidity Lock', 
      status: coin.liquidityPoolStatus === 'locked' ? 'safe' : 'warning',
      description: coin.liquidityPoolStatus === 'locked' ? 'Liquidity is locked' : 'Liquidity not locked'
    },
    { 
      factor: 'Ownership Renounced', 
      status: coin.ownershipRenounced ? 'safe' : 'danger',
      description: coin.ownershipRenounced ? 'Contract ownership renounced' : 'Owner can modify contract'
    },
    { 
      factor: 'Contract Audit', 
      status: coin.contractAuditStatus === 'audited' ? 'safe' : 'warning',
      description: coin.contractAuditStatus === 'audited' ? 'Contract has been audited' : 'No audit available'
    },
  ]

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'risk', label: 'Risk Analysis' },
    { id: 'community', label: 'Community' },
    { id: 'developer', label: 'Developer' },
  ]

  return (
    <div className="fixed inset-0 bg-bg z-50 overflow-auto">
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-surface border-b border-gray-800 p-4 lg:p-6">
          <div className="flex items-center space-x-4 mb-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                {coin.symbol.slice(0, 2)}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{coin.name}</h1>
                <p className="text-gray-400">{coin.symbol}</p>
              </div>
            </div>
            <RiskBadge level={coin.riskLevel} score={coin.riskScore} />
          </div>

          {/* Token Address */}
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-sm text-gray-400">Token Address:</span>
            <code className="text-sm bg-gray-800 px-2 py-1 rounded font-mono">
              {coin.tokenAddress.slice(0, 8)}...{coin.tokenAddress.slice(-8)}
            </code>
            <button
              onClick={() => copyToClipboard(coin.tokenAddress)}
              className="p-1 hover:bg-gray-800 rounded transition-colors"
            >
              {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 lg:p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Price Chart */}
              <div className="lg:col-span-2 bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Price Chart (24h)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceData}>
                      <XAxis 
                        dataKey="time" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9CA3AF', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9CA3AF', fontSize: 12 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        stroke="hsl(280, 85%, 60%)" 
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="space-y-6">
                <div className="bg-surface rounded-lg border border-gray-800 p-6">
                  <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm">Market Cap</p>
                      <p className="text-xl font-bold">${(coin.marketCap / 1000000).toFixed(2)}M</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">24h Volume</p>
                      <p className="text-xl font-bold">${(coin.tradingVolume24h / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Holders</p>
                      <p className="text-xl font-bold">{coin.holderCount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Launch Date</p>
                      <p className="text-lg font-semibold">{new Date(coin.launchDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-surface rounded-lg border border-gray-800 p-6">
                  <h3 className="text-lg font-semibold mb-4">Social Links</h3>
                  <div className="space-y-3">
                    {coin.xAccount && (
                      <a href="#" className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded-lg transition-colors">
                        <Twitter className="w-5 h-5 text-blue-400" />
                        <span>@{coin.xAccount}</span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </a>
                    )}
                    {coin.telegramLink && (
                      <a href="#" className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded-lg transition-colors">
                        <MessageCircle className="w-5 h-5 text-blue-400" />
                        <span>Telegram</span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </a>
                    )}
                    {coin.websiteLink && (
                      <a href="#" className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded-lg transition-colors">
                        <Globe className="w-5 h-5 text-green-400" />
                        <span>Website</span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'risk' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Risk Factors */}
              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Risk Assessment</h3>
                <div className="space-y-4">
                  {riskFactors.map((factor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          factor.status === 'safe' ? 'bg-green-400' :
                          factor.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                        }`} />
                        <div>
                          <p className="font-medium">{factor.factor}</p>
                          <p className="text-sm text-gray-400">{factor.description}</p>
                        </div>
                      </div>
                      {factor.status === 'danger' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Holder Distribution */}
              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Holder Distribution</h3>
                <div className="h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={holderDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {holderDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {holderDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Community Health</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Community Score</span>
                    <span className="text-2xl font-bold text-primary">{coin.communityScore}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Social Mentions (24h)</span>
                    <span className="text-xl font-semibold">{coin.socialMentions24h}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Twitter Sentiment</span>
                    <span className={`font-semibold ${
                      coin.twitterSentiment > 0.6 ? 'text-green-400' :
                      coin.twitterSentiment > 0.4 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {(coin.twitterSentiment * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">On-Chain Activity</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Activity Score</span>
                    <span className="text-2xl font-bold text-accent">{coin.onChainActivity}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Unique Holders</span>
                    <span className="text-xl font-semibold">{coin.holderCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Top 10 Concentration</span>
                    <span className={`font-semibold ${
                      coin.top10HolderPercentage > 50 ? 'text-red-400' :
                      coin.top10HolderPercentage > 30 ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {coin.top10HolderPercentage}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'developer' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Developer Profile</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Developer Score</span>
                    <span className="text-2xl font-bold text-primary">{coin.developerScore}/100</span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
                    <div className="flex items-center space-x-2">
                      <code className="text-sm bg-gray-800 px-2 py-1 rounded font-mono">
                        {coin.developerWalletAddress.slice(0, 8)}...{coin.developerWalletAddress.slice(-8)}
                      </code>
                      <button
                        onClick={() => copyToClipboard(coin.developerWalletAddress)}
                        className="p-1 hover:bg-gray-800 rounded transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {coin.xAccount && (
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Twitter Profile</p>
                      <div className="flex items-center space-x-2">
                        <Twitter className="w-4 h-4 text-blue-400" />
                        <span>@{coin.xAccount}</span>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-surface rounded-lg border border-gray-800 p-6">
                <h3 className="text-lg font-semibold mb-4">Contract Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Ownership Status</span>
                    <span className={`font-semibold ${
                      coin.ownershipRenounced ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {coin.ownershipRenounced ? 'Renounced' : 'Not Renounced'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Liquidity Status</span>
                    <span className={`font-semibold ${
                      coin.liquidityPoolStatus === 'locked' ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {coin.liquidityPoolStatus === 'locked' ? 'Locked' : 'Unlocked'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Audit Status</span>
                    <span className={`font-semibold ${
                      coin.contractAuditStatus === 'audited' ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {coin.contractAuditStatus === 'audited' ? 'Audited' : 'Not Audited'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MemeCoinDetail