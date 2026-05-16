# Repo Intelligence - Frontend

Beautiful React frontend for AI-powered code documentation and analysis.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
cd frontend
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` and set your API URL:
```
VITE_API_URL=http://localhost:8000/api
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   ├── store/              # Zustand stores
│   ├── services/           # API services
│   ├── App.jsx             # Main component
│   └── index.css           # Global styles
├── public/                 # Static files
└── index.html              # HTML template
```

## ✨ Features

- ✅ Repository Upload (ZIP/GitHub)
- ✅ AI-powered Q&A Interface
- ✅ Auto-generated Documentation
- ✅ Repository Health Dashboard
- ✅ Beautiful Dark Theme
- ✅ Responsive Design
- ✅ Real-time Chat Interface

## 🛠 Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
