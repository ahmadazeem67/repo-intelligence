import { useState } from 'react'
import { Download, Copy, Eye } from 'lucide-react'
import { useRepositoryStore } from '../store/repositoryStore'
import Markdown from 'react-markdown'

const mockDocumentation = `# Project Documentation

## Overview
This is an automatically generated documentation for your repository.

## Installation
\`\`\`bash
npm install
\`\`\`

## Usage
\`\`\`javascript
import { component } from './component'

component.init()
\`\`\`

## API Reference

### Function: processData()
Processes and transforms data according to specifications.

**Parameters:**
- input: Array of objects
- options: Configuration object

**Returns:** Transformed data

## Contributing
Please follow the code style guidelines.
`

function DocumentationViewer() {
  const [showPreview, setShowPreview] = useState(true)
  const { repository } = useRepositoryStore()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(mockDocumentation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/markdown;charset=utf-8,' + encodeURIComponent(mockDocumentation))
    element.setAttribute('download', 'README.md')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Generated Documentation</h2>
          <p className="text-gray-400">AI-powered documentation for {repository?.name}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="btn-secondary"
            title="Copy to clipboard"
          >
            <Copy className="w-5 h-5" />
          </button>
          <button
            onClick={handleDownload}
            className="btn-primary"
            title="Download as Markdown"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {copied && (
        <div className="p-3 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg text-green-400 text-sm">
          ✓ Copied to clipboard!
        </div>
      )}

      {/* View Toggle */}
      <div className="flex gap-2 border-b border-dark-700">
        <button
          onClick={() => setShowPreview(true)}
          className={`px-4 py-2 font-medium transition-smooth ${
            showPreview
              ? 'text-primary-500 border-b-2 border-primary-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Eye className="w-4 h-4 inline mr-2" />
          Preview
        </button>
        <button
          onClick={() => setShowPreview(false)}
          className={`px-4 py-2 font-medium transition-smooth ${
            !showPreview
              ? 'text-primary-500 border-b-2 border-primary-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Source
        </button>
      </div>

      {/* Content */}
      <div className="card p-8">
        {showPreview ? (
          <div className="prose prose-invert max-w-none">
            <Markdown>{mockDocumentation}</Markdown>
          </div>
        ) : (
          <pre className="bg-dark-900 p-4 rounded-lg overflow-x-auto text-sm">
            <code className="text-gray-300">{mockDocumentation}</code>
          </pre>
        )}
      </div>
    </div>
  )
}

export default DocumentationViewer
