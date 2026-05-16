import { useState } from 'react'
import { useRepositoryStore } from './store/repositoryStore'
import { useChatStore } from './store/chatStore'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import RepositoryInput from './components/RepositoryInput'
import QuestionInterface from './components/QuestionInterface'
import DocumentationViewer from './components/DocumentationViewer'
import HealthDashboard from './components/HealthDashboard'

function App() {
  const [activeTab, setActiveTab] = useState('upload')
  const { repository } = useRepositoryStore()
  const { messages } = useChatStore()

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-dark-900 via-dark-900 to-dark-800">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 overflow-auto">
          <div className="p-8 max-w-7xl mx-auto">
            {/* Upload Tab */}
            {activeTab === 'upload' && (
              <RepositoryInput />
            )}

            {/* Query Tab */}
            {activeTab === 'query' && repository && (
              <div className="space-y-6">
                <QuestionInterface />
                {messages.length > 0 && (
                  <div className="mt-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Conversation History</h2>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {messages.map((msg, idx) => (
                        <div key={idx} className={`card p-4 ${msg.role === 'user' ? 'bg-primary-700 bg-opacity-20 border-primary-500' : 'bg-accent-600 bg-opacity-20 border-accent-500'}`}>
                          <p className="text-sm font-semibold text-primary-400">{msg.role.toUpperCase()}</p>
                          <p className="mt-2 text-gray-100">{msg.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Documentation Tab */}
            {activeTab === 'documentation' && repository && (
              <DocumentationViewer />
            )}

            {/* Health Tab */}
            {activeTab === 'health' && repository && (
              <HealthDashboard />
            )}

            {/* No Repository Selected */}
            {!repository && activeTab !== 'upload' && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-400 mb-4">No Repository Selected</p>
                  <p className="text-gray-500">Please upload a repository first to access this feature</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
