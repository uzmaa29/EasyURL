# EasyURL
A beginner-friendly URL shortener with Python CLI and Web UI implementation.

This was first implemented using **Python** (CLI-based) to design the
core logic. The same logic was then recreated using **JavaScript** and connected
to a web interface using **HTML and CSS**.

---

## Features

- Generate short codes for long URLs
- Redirect using short codes
- Track visit count (analytics)
- Two implementations:
  - Python (CLI-based)
  - Web (HTML, CSS, JavaScript)
    
---

##  Repository Structure
EasyURL <br>
├── python-version <br>
│   └── url_shortener.py <br>
├── web-version <br>
│   ├── index.html <br>
│   ├── style.css <br>
│   └── script.js <br>
├── screenshots/ <br>
│ ├── python.png <br>
│ └── webpage.png <br>
└── README.md <br>


---

## Python Version (CLI)

The Python version runs in the terminal and allows you to:
- Shorten a URL using hashing
- Access a URL using a short code
- Track how many times a URL is accessed
- View basic analytics

This version was created first to focus on understanding the core logic.

![Python CLI](screenshots/python.png)

---

##  Web Version

The web version uses the **same logic**, rewritten in JavaScript, and provides:
- URL shortening
- Accessing URLs via short codes
- Visit count analytics
- A clean and responsive UI built with HTML & CSS

Note: Data is stored in-memory and resets on page refresh.

![Web UI](screenshots/webpage.png)

---

## How to Run

### Python Version
cd python-version <br>
python url_shortener.py <br>

### Web Version / Live Web Demo
Open web-version/index.html  
OR  
Visit https://uzmaa29.github.io/EasyURL/web-version/

---

## Technologies Used

- Python
- JavaScript
- HTML
- CSS

---



