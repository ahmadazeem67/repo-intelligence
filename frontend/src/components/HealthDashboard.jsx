import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'
import { useRepositoryStore } from '../store/repositoryStore'

function HealthDashboard() {
  const { repository } = useRepositoryStore()

  const metrics = [
    { label: 'Documentation Coverage', value: 72, status: 'good' },
    { label: 'Code Quality', value: 85, status: 'excellent' },
    { label: 'Test Coverage', value: 68, status: 'fair' },
    { label: 'Dependency Health', value: 92, status: 'excellent' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-green-500'
      case 'good':
        return 'text-blue-500'
      case 'fair':
        return 'text-yellow-500'
      default:
        return 'text-red-500'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'excellent':
        return 'bg-green-500'
      case 'good':
        return 'bg-blue-500'
      case 'fair':
        return 'bg-yellow-500'
      default:
        return 'bg-red-500'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Repository Health</h2>
        <p className="text-gray-400">Overall quality metrics for {repository?.name}</p>
      </div>

      {/* Overall Score */}
      <div className="card p-8 bg-gradient-to-br from-primary-600 to-accent-600 bg-opacity-20 border-primary-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-300 mb-2">Overall Health Score</p>
            <p className="text-5xl font-bold text-white">79.25</p>
            <p className="text-sm text-gray-400 mt-2">Good repository health</p>
          </div>
          <TrendingUp className="w-16 h-16 text-primary-500 opacity-50" />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-white">{metric.label}</p>
              <CheckCircle className={`w-5 h-5 ${getStatusColor(metric.status)}`} />
            </div>
            <div className="mb-2">
              <div className="w-full bg-dark-900 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full ${getStatusBg(metric.status)} transition-all duration-500`}
                  style={{ width: `${metric.value}%` }}
                ></div>
              </div>
            </div>
            <p className="text-sm text-primary-400 font-semibold">{metric.value}%</p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="card p-6 border-yellow-500 border-opacity-20">
        <div className="flex gap-4">
          <AlertCircle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-white mb-3">Recommendations</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Increase test coverage by adding more unit tests</li>
              <li>• Add API documentation for public endpoints</li>
              <li>• Review and update outdated dependencies</li>
              <li>• Consider adding type annotations for better IDE support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HealthDashboard
