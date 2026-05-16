import { useState } from 'react'
import { Upload, Github, AlertCircle } from 'lucide-react'
import { useRepositoryStore } from '../store/repositoryStore'

function RepositoryInput() {
  const [uploadType, setUploadType] = useState('zip')
  const [githubUrl, setGithubUrl] = useState('')
  const [file, setFile] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const { setRepository, setLoading, setError, loading, error } = useRepositoryStore()

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type !== 'dragleave' && e.type !== 'dragend')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleZipUpload = async () => {
    if (!file) return
    
    setLoading(true)
    setError(null)
    
    try {
      // Simulate upload - replace with actual API call
      setTimeout(() => {
        setRepository({
          id: '1',
          name: file.name.replace('.zip', ''),
          fileCount: 45,
          size: '2.4 MB',
          uploadedAt: new Date().toLocaleString()
        })
        setLoading(false)
      }, 2000)
    } catch (err) {
      setError('Failed to upload repository')
      setLoading(false)
    }
  }

  const handleGitHubUpload = async () => {
    if (!githubUrl) return
    
    setLoading(true)
    setError(null)
    
    try {
      // Simulate GitHub clone - replace with actual API call
      setTimeout(() => {
        const repoName = githubUrl.split('/').pop().replace('.git', '')
        setRepository({
          id: '2',
          name: repoName,
          fileCount: 52,
          size: '3.1 MB',
          uploadedAt: new Date().toLocaleString(),
          url: githubUrl
        })
        setLoading(false)
      }, 2000)
    } catch (err) {
      setError('Failed to clone repository')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold text-white mb-2">Upload Your Repository</h1>
      <p className="text-gray-400 mb-8">Choose how you'd like to upload your codebase for analysis</p>

      {error && (
        <div className="flex items-center gap-3 p-4 mb-6 bg-red-500 bg-opacity-10 border border-red-500 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Upload Type Selector */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => setUploadType('zip')}
          className={`p-4 rounded-lg border-2 transition-smooth ${
            uploadType === 'zip'
              ? 'border-primary-500 bg-primary-500 bg-opacity-10'
              : 'border-dark-700 bg-dark-800 hover:border-dark-600'
          }`}
        >
          <Upload className="w-8 h-8 mx-auto mb-2" />
          <p className="font-semibold text-white">ZIP Upload</p>
          <p className="text-xs text-gray-400 mt-1">Upload local repository as ZIP</p>
        </button>

        <button
          onClick={() => setUploadType('github')}
          className={`p-4 rounded-lg border-2 transition-smooth ${
            uploadType === 'github'
              ? 'border-primary-500 bg-primary-500 bg-opacity-10'
              : 'border-dark-700 bg-dark-800 hover:border-dark-600'
          }`}
        >
          <Github className="w-8 h-8 mx-auto mb-2" />
          <p className="font-semibold text-white">GitHub URL</p>
          <p className="text-xs text-gray-400 mt-1">Clone from GitHub repository</p>
        </button>
      </div>

      {/* Upload Area */}
      <div className="card p-8 border-2 border-dashed">
        {uploadType === 'zip' ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative p-12 rounded-lg border-2 border-dashed transition-smooth ${
              dragActive
                ? 'border-primary-500 bg-primary-500 bg-opacity-10'
                : 'border-dark-700 bg-dark-900'
            }`}
          >
            <input
              type="file"
              accept=".zip"
              onChange={(e) => setFile(e.target.files?.[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="text-center pointer-events-none">
              <Upload className="w-12 h-12 mx-auto mb-4 text-primary-500" />
              <p className="text-lg font-semibold text-white mb-2">Drop your ZIP file here</p>
              <p className="text-gray-400 text-sm">or click to browse your computer</p>
              {file && <p className="text-primary-400 text-sm mt-4">Selected: {file.name}</p>}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="https://github.com/username/repository.git"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="input-field"
            />
            <p className="text-sm text-gray-400">Enter the HTTPS or SSH URL of your GitHub repository</p>
          </div>
        )}
      </div>

      {/* Upload Button */}
      <button
        onClick={uploadType === 'zip' ? handleZipUpload : handleGitHubUpload}
        disabled={loading || (uploadType === 'zip' && !file) || (uploadType === 'github' && !githubUrl)}
        className="w-full mt-6 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : 'Upload & Analyze'}
      </button>

      {/* Features Preview */}
      <div className="grid grid-cols-3 gap-4 mt-12">
        <div className="card p-4 text-center">
          <p className="text-2xl mb-2">🤖</p>
          <p className="font-semibold text-white">AI Analysis</p>
          <p className="text-xs text-gray-400 mt-2">Powered by IBM Granite LLM</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl mb-2">📚</p>
          <p className="font-semibold text-white">Auto Docs</p>
          <p className="text-xs text-gray-400 mt-2">Generate documentation</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl mb-2">💡</p>
          <p className="font-semibold text-white">Smart Q&A</p>
          <p className="text-xs text-gray-400 mt-2">Ask about your codebase</p>
        </div>
      </div>
    </div>
  )
}

export default RepositoryInput
