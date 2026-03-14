# Lab 6 - Mini Blog

A Mini Blog/Bulletin Board that consumes the public DummyJSON Posts API.

## Description

Single page app built with pure HTML, CSS and JavaScript that lets you list posts, search them by text and create new ones. Implements the 5 UI States correctly: idle, loading, success, empty and error.

## Features

- Home with post listing in cards
- Search posts by text using query params
- Create new posts with a form (POST with JSON body)
- UI States: idle, loading, success, empty and error with retry button

## Endpoints used

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/posts` | List all posts |
| GET | `/posts/search?q=text` | Search posts by text |
| POST | `/posts/add` | Create a new post |

## Project structure
```
lab5-blog/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── api.js      → API fetch calls
    ├── state.js    → app state management
    ├── render.js   → DOM manipulation
    └── main.js     → event listeners and user logic
```

## Installation

No installation required. Open `index.html` in the browser or serve with any static server:
```bash
python3 -m http.server 8080
```

Then go to `http://localhost:8080`.

## Demo

🎥 [Video walkthrough](https://youtu.be/apnwI00mXAo)

🌐 [GitHub Pages](https://fatupopzz.github.io/lab6-blog/)

## Screenshots


## Tech

Pure HTML, CSS and JavaScript — no libraries or frameworks.
