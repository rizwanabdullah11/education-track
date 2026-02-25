# Future Track AI

AI-powered Smart Attendance, Assignment, and Academic Progress Monitoring System

## Tech Stack

- Frontend: React.js + Vite
- State Management: Zustand
- Icons: React Icons
- Storage: IndexedDB (Async Storage)
- Authentication: Client-side

## Features

- User Authentication (Student/Admin roles)
- CV/Resume Upload & Parsing
- AI-powered Job Recommendations
- Course Recommendations
- Career Path Suggestions
- Face Recognition Attendance
- Admin Dashboard
- Dark/Light Theme
- Profile Management

## Setup

```bash
npm install
npm run dev
```

## Project Structure

```
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── store/          # Zustand state management
│   ├── utils/          # Async storage utilities
│   └── main.jsx        # Entry point
└── package.json
```

## Storage

All data is stored locally using IndexedDB:
- Users (with email index)
- Profiles (linked to users)
- Attendance records
- Recommendations

No backend required - fully client-side application.
