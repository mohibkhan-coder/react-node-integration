# React + Raw Node.js Lab

This is Part 3 of **SED-312 Lab 7**. It connects a React frontend to a raw Node.js backend built with the built-in `http` module (no Express).

## What It Does
- Serves a message from `/api/info` with CORS enabled.
- Fetches and displays `"React is communicating with Node.js"` in React using `useEffect` and `useState`.

## How to Run
1. **Start the backend:**
   ```bash
   cd backend
   node server.js
