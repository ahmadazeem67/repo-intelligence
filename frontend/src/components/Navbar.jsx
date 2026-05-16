import { Code2, Zap } from 'lucide-react'

function Navbar() {
  return (
    <nav className="bg-dark-800 border-b border-dark-700 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-primary-500 to-accent-600 rounded-lg">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Repo Intelligence</h1>
            <p className="text-xs text-gray-400">AI-Powered Documentation & Code Understanding</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1 bg-accent-600 bg-opacity-20 border border-accent-500 rounded-full">
          <Zap className="w-4 h-4 text-accent-500" />
          <span className="text-sm text-accent-400 font-medium">Powered by IBM Granite</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
