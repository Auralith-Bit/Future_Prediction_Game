# Auralith Bit: Future Prediction Game

A playful, browser-based fortune-telling game. Answer seven questions and get a fictional 2027 prediction, including a future identity, career, success score, and illustrated portrait. Predictions are for entertainment only.

## Features

- Three quiz modes: Relaxed, Classic, and Quick
- Personalized future predictions and a downloadable future ID card
- Friends Battle for comparing fictional future scores
- Hall of Fame stored in the browser
- Light and dark themes, optional sound, and fullscreen mode
- Responsive layout for desktop and mobile
- No backend or package installation required

## Run Locally

Open `index.html` in a browser, or serve the project directory with a local web server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to Vercel

The project is a static site and has no build step. Import the repository into Vercel and deploy from the project root. The included `vercel.json` selects the Other framework preset and serves files from the root directory.

## Project Files

- `index.html` - Page structure and asset references
- `styles.css` - Layout, themes, and responsive styling
- `app.js` - Game flow, predictions, and browser interactions
- `Logo.png` - Site logo
- `vercel.json` - Vercel static deployment configuration

The app runs entirely in the browser. Preferences and Hall of Fame entries are saved in that browser's local storage; they are not shared across devices.
