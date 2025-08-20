# StudyPeach - AI Tutoring Platform

A comprehensive AI-powered tutoring platform built with Next.js, featuring a chatbot, timer, to-do list, leaderboard, and Firebase authentication.

## Features

- 🤖 **AI ChatBot**: Powered by Google Gemini AI for intelligent tutoring
- ⏰ **Focus Timer**: Pomodoro timer with animated egg hatching
- 📝 **To-Do List**: Task management with subject categorization
- 🏆 **Leaderboard**: Student progress tracking
- 🔐 **Authentication**: Firebase authentication with email/password
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-tutor
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory and add your API keys:
```env
# Gemini AI
GEMINI_API_KEY=your-gemini-api-key-here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

4. Get your API keys:
- **Gemini API**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- **Firebase**: 
  - Go to [Firebase Console](https://console.firebase.google.com/)
  - Create a new project or select existing one
  - Go to Project Settings > General
  - Scroll down to "Your apps" section
  - Click "Add app" and select Web
  - Copy the configuration values

5. Enable Firebase Authentication:
- In Firebase Console, go to Authentication > Sign-in method
- Enable "Email/Password" provider

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

- **Home** (`/`): Landing page with features and testimonials
- **AI ChatBot** (`/ai-chatbot`): Interactive AI tutor powered by Gemini
- **Timer** (`/timer`): Focus timer with Pomodoro technique
- **To-Do List** (`/to-do-list`): Task management system
- **Leaderboard** (`/leaderboard`): Student progress tracking
- **Sign In** (`/signin`): User authentication
- **Sign Up** (`/signup`): User registration

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini AI
- **Authentication**: Firebase Auth
- **Icons**: Heroicons (SVG)
- **Fonts**: Geist Sans & Geist Mono

## API Routes

- `/api/chat`: Handles AI chat requests using Gemini API

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | Yes |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | Yes |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID | Yes |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | Yes |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID | Yes |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID | Yes |

## Authentication Features

- **Email/Password Sign Up**: Users can create accounts with email and password
- **Email/Password Sign In**: Secure authentication for existing users
- **User Profile**: Display user email and sign out functionality
- **Protected Routes**: Authentication state management across the app
- **Persistent Sessions**: Users stay logged in across browser sessions

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
