# Wordle.exe

A lightweight, offline Wordle‑style game built with vanilla HTML/CSS/JS.

This project has been refactored to use modern best practices:

- dynamic board generation (no hard‑coded tiles)
- on‑screen and physical keyboard support
- persistent state & statistics via `localStorage`
- modular, class‑based JavaScript for maintainability
- responsive, accessible UI with feedback and stats

## Running

Start a simple HTTP server in the project root (the `runScript` helper file is provided):

```bash
./runScript  # starts `python3 -m http.server 8000`
```

Then open `http://localhost:8000` in your browser.

## Features

- 6 attempts to guess a 5‑letter word
- colour‑coded feedback and keyboard
- restart button
- statistics saved across sessions

Feel free to extend the word list or hook up a backend API.
