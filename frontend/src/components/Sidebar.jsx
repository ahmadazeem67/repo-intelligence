import { Upload, MessageSquare, FileText, Activity } from 'lucide-react'
import { useRepositoryStore } from '../store/repositoryStore'

const tabs = [
  { id: 'upload', label: 'Upload Repository', icon: Upload },
  { id: 'query', label: 'Ask Questions', icon: MessageSquare },
  { id: 'documentation', label: 'Documentation', icon: FileText },
  { id: 'health', label: 'Repository Health', icon: Activity },
]

function Sidebar({ activeTab, setActiveTab }) {
  const { repository } = useRepositoryStore()

  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-700 p-6 overflow-y-auto">
      <div className="space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isDisabled = tab.id !== 'upload' && !repository
          
          return (
            <button
              key={tab.id}
              onClick={() => !isDisabled && setActiveTab(tab.id)}
              disabled={isDisabled}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-smooth ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white'
                  : isDisabled
                  ? 'text-gray-600 cursor-not-allowed opacity-50'
                  : 'text-gray-300 hover:bg-dark-700 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {repository && (
        <div className="mt-8 p-4 bg-dark-900 rounded-lg border border-primary-500 border-opacity-20">
          <p className="text-xs text-gray-500 mb-2">CURRENT REPOSITORY</p>
          <p className="text-sm font-semibold text-white truncate">{repository.name}</p>
          <p className="text-xs text-gray-400 mt-1">Files: {repository.fileCount || 0}</p>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
