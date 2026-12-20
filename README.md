# Remy L5 SWD Class Hub

A lightweight, mobile-first class directory and study-group organizer.

## Deploy on Vercel
This is a static HTML/CSS/JavaScript site. No backend, build command, framework preset, or environment variables are required.

- Framework Preset: Other
- Root Directory: ./
- Build Command: leave empty
- Output Directory: leave empty (or `.` if the dashboard requires a value)
- Install Command: leave empty

Vercel automatically deploys commits pushed to the connected GitHub repository.

## Install on a phone or computer

This project is a Progressive Web App (PWA). Deploy it over HTTPS, then:
- **Android / Chrome:** open the site and tap **Install app**, or use the browser menu → **Install app** / **Add to Home screen**.
- **iPhone / iPad / Safari:** open the site, tap **Share**, then **Add to Home Screen**.
- **Desktop:** use the install icon in the browser address bar or browser menu when available.

The app shell is cached for offline reopening after the first successful visit. Student and study-group data stays in that browser on that device; it is not shared or synchronized. This is a frontend-only app and does not call a backend API.

## Features
- Student directory with search and sorting
- Add and edit student records
- Create and remove study groups
- Export the directory as CSV
- Responsive layout for phones and desktop

## Data storage
Student records and groups are saved in the current browser using localStorage. Data is not synchronized between devices or users. A backend/database is intentionally not included for this lightweight demo.

## Class list
Some handwritten names and nicknames are difficult to read. Entries marked for review should be checked with the class before official use.

Developed by Remy | L5 SWD
