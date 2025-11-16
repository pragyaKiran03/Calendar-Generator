# Calendar Generator Web App

A full-stack web application for generating and displaying calendars with a modern, responsive UI.

## Technology Stack

- **Backend**: C# ASP.NET Core Web API (.NET 9.0)
- **Frontend**: React 18 with Vite
- **Styling**: TailwindCSS
- **Architecture**: Clean architecture with separation of concerns (Models, Controllers, Services)
- **Containerization**: Docker & Docker Compose

## Project Structure

```
Calendar Generator/
├── backend/                 # C# ASP.NET Core Web API
│   ├── Controllers/        # API Controllers
│   ├── Models/            # Data Models
│   ├── Services/          # Business Logic
│   ├── Program.cs         # Application Entry Point
│   └── CalendarGenerator.csproj
│
└── frontend/              # React Application
    ├── src/
    │   ├── components/    # React Components
    │   ├── pages/         # Page Components
    │   ├── services/      # API Service
    │   └── App.jsx
    └── package.json
```

## Features

- ✅ Modern month-view calendar with grid layout
- ✅ Highlight today's date
- ✅ Highlight weekends with light color
- ✅ Previous/Next month navigation buttons
- ✅ Month and Year dropdown selectors
- ✅ Generate Calendar button
- ✅ **6 Beautiful Themes** (Light, Dark, Ocean, Purple, Nature, Sunset)
- ✅ **Theme Switcher** with persistent preferences
- ✅ **Today Button** for quick navigation
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Smooth animations and transitions
- ✅ Clean, modern UI with TailwindCSS
- ✅ Docker support for easy deployment

## API Endpoints

### GET /api/calendar/{year}/{month}
Returns calendar data for a specific month and year.

**Example Request:**
```
GET /api/calendar/2025/11
```

**Example Response:**
```json
{
  "month": "November",
  "year": 2025,
  "weeks": [
    [
      {
        "date": "2025-10-27",
        "dayNumber": 0,
        "isToday": false,
        "isWeekend": true
      },
      {
        "date": "2025-10-28",
        "dayNumber": 0,
        "isToday": false,
        "isWeekend": false
      },
      ...
    ]
  ]
}
```

### GET /api/calendar/year/{year}
Returns calendar data for all 12 months of a year.

**Example Request:**
```
GET /api/calendar/year/2025
```

**Example Response:**
```json
[
  {
    "month": "January",
    "year": 2025,
    "weeks": [...]
  },
  ...
]
```

## Setup Instructions

### Option 1: Docker (Recommended)

See [README.Docker.md](./README.Docker.md) for detailed Docker setup instructions.

**Quick Start with Docker:**
```bash
docker-compose up --build
```

This will start both services:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Option 2: Local Development

### Prerequisites

- **.NET 9.0 SDK** - [Download here](https://dotnet.microsoft.com/download/dotnet/9.0)
- **Node.js 18+** and **npm** - [Download here](https://nodejs.org/)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore dependencies (if needed):
   ```bash
   dotnet restore
   ```

3. Run the backend server:
   ```bash
   dotnet run
   ```

   The API will be available at:
   - HTTP: `http://localhost:5000`
   - HTTPS: `https://localhost:5001`
   - Swagger UI: `https://localhost:5001/swagger` (in development mode)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

### Running Both Services

You'll need to run both the backend and frontend simultaneously:

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   dotnet run
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`

## Configuration

### CORS Configuration

The backend is configured to allow requests from:
- `http://localhost:3000` (Vite default)
- `http://localhost:5173` (Vite alternative port)

To modify CORS settings, edit `backend/Program.cs` and update the `WithOrigins()` method.

### API Base URL

The frontend API base URL is configured in `frontend/src/services/api.js`. By default, it points to:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

If your backend runs on a different port, update this value accordingly.

## Development

### Backend Development

- The backend uses ASP.NET Core Web API with clean architecture
- Controllers handle HTTP requests
- Services contain business logic
- Models define data structures
- Swagger UI is available in development mode for API testing

### Frontend Development

- React functional components with hooks
- TailwindCSS for styling
- Vite for fast development and building
- Components are modular and reusable

## Building for Production

### Backend

```bash
cd backend
dotnet publish -c Release
```

### Frontend

```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

## Troubleshooting

### CORS Errors

If you encounter CORS errors:
1. Ensure the backend is running
2. Check that the frontend URL matches the CORS configuration in `Program.cs`
3. Verify the API base URL in `frontend/src/services/api.js`

### Port Conflicts

If port 5000 or 3000 is already in use:
- **Backend**: Edit `Properties/launchSettings.json` to change ports
- **Frontend**: Edit `vite.config.js` to change the port

### API Connection Issues

- Verify the backend is running and accessible
- Check the browser console for error messages
- Ensure the API base URL matches your backend port

## License

This project is provided as-is for educational and development purposes.

