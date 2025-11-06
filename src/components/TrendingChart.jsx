import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts'

const TrendingChart = () => {
  const trendingData = [
    { time: '00:00', volume: 120, mentions: 45 },
    { time: '04:00', volume: 180, mentions: 67 },
    { time: '08:00', volume: 250, mentions: 89 },
    { time: '12:00', volume: 320, mentions: 134 },
    { time: '16:00', volume: 280, mentions: 156 },
    { time: '20:00', volume: 380, mentions: 198 },
    { time: '24:00', volume: 420, mentions: 234 },
  ]

  const riskDistribution = [
    { risk: 'Low', count: 45, color: '#10B981' },
    { risk: 'Medium', count: 32, color: '#F59E0B' },
    { risk: 'High', count: 18, color: '#EF4444' },
  ]

  return (
    <div className="space-y-6">
      {/* Trading Volume Trend */}
      <div className="bg-surface rounded-lg border border-gray-800 p-4 lg:p-6">
        <h3 className="text-lg font-semibold mb-4">24h Trading Volume</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendingData}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="volume" 
                stroke="hsl(280, 85%, 60%)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Social Mentions */}
      <div className="bg-surface rounded-lg border border-gray-800 p-4 lg:p-6">
        <h3 className="text-lg font-semibold mb-4">Social Mentions</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendingData}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="mentions" 
                stroke="hsl(45, 95%, 55%)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="bg-surface rounded-lg border border-gray-800 p-4 lg:p-6">
        <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
        <div className="space-y-3">
          {riskDistribution.map((item) => (
            <div key={item.risk} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-300">{item.risk} Risk</span>
              </div>
              <span className="text-sm font-semibold text-white">{item.count}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={riskDistribution}>
              <XAxis 
                dataKey="risk" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <YAxis hide />
              <Bar dataKey="count" fill="hsl(280, 85%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default TrendingChart