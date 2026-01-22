# Weather Agent Chat App

This project is a simple chat interface built for the Frontend Engineer assignment.  
It allows users to ask weather-related questions for any city and get real-time weather information.

---

## Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- OpenWeather API
- Deployed on Vercel

---

## Features
- Chat-based UI for weather queries
- User messages on the right, agent replies on the left
- Auto scroll to latest message
- Initial greeting from the agent
- Loading and error handling
- Works on mobile and desktop

---

## Live Demo
https://weather-agent-beryl.vercel.app

---

## GitHub Repository
https://github.com/Roshankumar200/weather-agent

---

## How It Works
- User types a city name or weather question
- App fetches weather data from API
- Weather details are shown in chat format
- If API fails, a proper error message is shown

---

## Known Limitations
- Weather data depends on external API availability
- Chat history is not stored after refresh

---

## Local Setup
```bash
npm install
npm run dev
