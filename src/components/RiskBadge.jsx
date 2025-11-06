import React from 'react'
import { Shield, AlertTriangle, XCircle } from 'lucide-react'

const RiskBadge = ({ level, score }) => {
  const getRiskConfig = (level) => {
    switch (level) {
      case 'low':
        return {
          icon: Shield,
          color: 'text-green-400',
          bg: 'bg-green-400/10',
          border: 'border-green-400/20',
          label: 'Low Risk'
        }
      case 'medium':
        return {
          icon: AlertTriangle,
          color: 'text-yellow-400',
          bg: 'bg-yellow-400/10',
          border: 'border-yellow-400/20',
          label: 'Medium Risk'
        }
      case 'high':
        return {
          icon: XCircle,
          color: 'text-red-400',
          bg: 'bg-red-400/10',
          border: 'border-red-400/20',
          label: 'High Risk'
        }
      default:
        return {
          icon: Shield,
          color: 'text-gray-400',
          bg: 'bg-gray-400/10',
          border: 'border-gray-400/20',
          label: 'Unknown'
        }
    }
  }

  const config = getRiskConfig(level)
  const Icon = config.icon

  return (
    <div className={`flex items-center space-x-1 px-2 py-1 rounded-md border ${config.bg} ${config.border}`}>
      <Icon className={`w-3 h-3 ${config.color}`} />
      <span className={`text-xs font-medium ${config.color}`}>
        {score}
      </span>
    </div>
  )
}

export default RiskBadge