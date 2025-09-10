# Number Guessing Game

A small browser-based Number Guessing Game built with HTML, CSS and vanilla JavaScript.

Features
- Mobile-first responsive layout.
- Modern light UI with blue accents.
- Clickable number choices (1–6), attempts counter (3 attempts).
- Visual dice update, success pulse, and confetti celebration.
- Best score persistence using localStorage (fewest attempts used).

Files
- `index.html` — main page markup.
- `styles.css` — responsive styles, colors, animations.
- `script.js` — game logic, UI wiring, confetti and localStorage.
- `assets/` — dice SVG assets used in the UI.

How to run
1. Open `index.html` in a modern browser.

Optional: run a simple local server from PowerShell (recommended to avoid some browser local-file restrictions):

```powershell
# from project root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Usage
1. Click "Start".
2. Pick a number from the choices.
3. Follow the feedback (higher/lower). You have 3 attempts.
4. If you win, a confetti animation plays and your best score updates.

Troubleshooting
- If the UI doesn't appear or you get "Cannot read property..." errors, ensure you're opening `index.html` from the project root and that `styles.css` and `script.js` are present in the same folder.
- If confetti doesn't show, check that the `#confetti` element exists in `index.html` (it should be present by default).

License
- Feel free to use and adapt for learning or small projects.

If you'd like, I can also add a small test harness or GitHub Pages instructions to deploy this quickly.
