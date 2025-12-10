# Ultra-Minimal File Manager 🎯

A beautifully simplified version with just the essentials: animated background, floating logo, and basic server.

## ✨ What's Included

- 🎨 **Beautiful Background**: Animated purple-to-blue gradient with floating shapes
- 🔤 **Centered Logo**: "FM" logo with glassmorphism effect and floating animation
- 🧭 **Minimal Navigation**: Simple header with app name
- 📄 **Clean Footer**: Basic copyright footer
- 🖥️ **Ultra-Simple Server**: Minimal Express.js server with single endpoint

## 🎯 Features

- ✅ **Pure Minimalism**: All complex features removed
- ✅ **Animated Elements**: Smooth floating shapes and logo animation
- ✅ **Modern Design**: Glassmorphism effects with backdrop blur
- ✅ **Responsive Layout**: Works on all screen sizes
- ✅ **Zero Dependencies**: Only essential packages (React + Express)

## 📋 What Was Removed

- ❌ File upload/download functionality
- ❌ Database integration (MySQL)
- ❌ User authentication
- ❌ File management operations
- ❌ Complex routing
- ❌ External libraries (Bootstrap, Firebase, etc.)
- ❌ All unused files and directories

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14+)
- **npm**

### Installation & Run

1. **Install frontend dependencies:**
   ```bash
   npm install
   ```

2. **Install server dependencies:**
   ```bash
   cd server
   npm install
   cd ..
   ```

3. **Start the applications:**

   **Terminal 1 - Frontend:**
   ```bash
   npm start
   ```
   Frontend runs on http://localhost:3000

   **Terminal 2 - Server:**
   ```bash
   cd server
   npm start
   ```
   Server runs on http://localhost:5000

## 📁 Project Structure

```
├── src/
│   ├── JavaScript/
│   │   ├── NavBar.js     # Simple header component
│   │   ├── Home.js       # Logo display component
│   │   └── Footer.js     # Basic footer component
│   ├── Css/
│   │   ├── App.css       # Background and floating animations
│   │   ├── NavBar.css    # Header styling
│   │   ├── Home.css      # Logo styling and animations
│   │   └── Footer.css    # Footer styling
│   └── App.js            # Main app component
├── server/
│   ├── index.js          # Ultra-minimal Express server
│   └── package.json      # Server dependencies (Express only)
└── package.json          # Frontend dependencies (React only)
```

## 🎨 Visual Features

- **Gradient Background**: Smooth purple (#667eea) to blue (#764ba2) gradient
- **Floating Shapes**: Three animated circles with gentle floating motion
- **Central Logo**: Large "FM" text with:
  - Glassmorphism effect (blur + transparency)
  - Floating animation (gentle up/down movement)
  - Glowing text shadow
  - Circular border with glass effect

## 🔗 API Endpoints

The minimal server provides:
- `GET /` - Returns basic server status JSON

## 🏗️ Built With

- **Frontend**: React 18, Pure CSS3
- **Backend**: Express.js
- **Styling**: Modern CSS (Flexbox, Animations, Glassmorphism)
- **No External Dependencies**: Bootstrap, Firebase, MySQL all removed
