# Basic File Manager

A simplified version of the file management system with just the essential components:
- Clean header navigation
- Animated background elements
- Basic home page content
- Simple footer
- Minimal Node.js server

## Features

- **Simple Design**: Clean and minimal interface
- **Floating Background**: Animated shapes in the background
- **Responsive Layout**: Works on different screen sizes
- **Basic Server**: Simple Express.js server running on port 5000

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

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

### Running the Application

1. **Start the server (Terminal 1):**
   ```bash
   npm run server
   ```
   Server will run on http://localhost:5000

2. **Start the frontend (Terminal 2):**
   ```bash
   npm start
   ```
   Frontend will run on http://localhost:3000

### Project Structure

```
├── src/
│   ├── JavaScript/
│   │   ├── NavBar.js       # Header navigation component
│   │   ├── Home.js         # Main content component
│   │   └── Footer.js       # Footer component
│   ├── Css/
│   │   ├── App.css         # Main app styles with background
│   │   ├── NavBar.css      # Navigation styles
│   │   ├── Home.css        # Home page styles
│   │   └── Footer.css      # Footer styles
│   └── App.js              # Main app component
├── server/
│   ├── index.js            # Basic Express server
│   └── package.json        # Server dependencies
└── package.json            # Frontend dependencies
```

### API Endpoints

- `GET /api/health` - Server health check
- `GET /api/info` - Basic server information

## What Was Removed

The following complex features were removed to create this basic version:

- File upload/download functionality
- Database integration (MySQL)
- User authentication
- File management operations
- Complex routing
- External dependencies (Bootstrap, Firebase, etc.)
- Complex animations and effects

## Technologies Used

- **Frontend**: React.js, CSS3
- **Backend**: Node.js, Express.js
- **Styling**: Pure CSS with gradient backgrounds and glassmorphism effects