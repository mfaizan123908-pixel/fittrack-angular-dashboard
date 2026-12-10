# FitTrack — Fitness Dashboard

A polished, responsive Angular frontend for a personal fitness dashboard. This project is frontend-only: it has no backend, API, account system, or database. The dashboard uses demo data in the Angular component; hydration interactions update locally in the current browser session.

## Requirements

- **Node.js 20.19+ or 22.12+** (npm is included with Node.js)
- **Visual Studio Code**
- Internet connection during `npm install` to download the Angular dependencies

You do not need to install Angular globally, a database, a backend, or an API key. VS Code extensions are optional; Angular Language Service is helpful but not required.

## Run in VS Code

1. Extract `fittrack-angular.zip` to a folder.
2. In VS Code, choose **File → Open Folder…** and select the extracted `fittrack-angular` folder.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm start
   ```

6. The browser should open automatically at `http://localhost:4200`. If not, open that address yourself. Stop the server with **Ctrl+C** in the terminal.

## Features

- Responsive premium dashboard layout with mobile navigation
- Weekly goal ring, activity summary cards, and step chart
- Recent workouts, hydration tracker, and progress navigation
- Local demo data; no external service or backend required

Google Fonts are loaded from Google Fonts when internet is available. The app itself does not require a remote API.

## Production build

```bash
npm run build
```

The generated static site is in `dist/fittrack-dashboard/browser/`.
