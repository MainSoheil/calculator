# Calculator

A modern, lightweight, and responsive web calculator built with **HTML, CSS, and vanilla JavaScript**.

The project features a glassmorphism-inspired interface, smooth background transitions, responsive layouts, and a simple calculator interface designed to work across desktop, tablet, and mobile devices.

## Live Demo

<p align="center">
  <a href="https://mainsoheil.github.io/calculator/">
    <img src="https://img.shields.io/badge/Live%20Demo-Calculator-111111?style=for-the-badge" alt="Live Demo">
  </a>
</p>

## Preview

<p align="center">
  <img src="screenshots/Desktop1.png" alt="Calculator Desktop" width="700">
</p>

<p align="center">
  <img src="screenshots/Tablet1.png" alt="Calculator Tablet" width="450">
</p>

<p align="center">
  <img src="screenshots/Mobile1.png" alt="Calculator Mobile" width="300">
</p>

## Features

* Responsive design for desktop, tablet, and mobile
* Basic arithmetic operations
* Mathematical functions such as `sin`
* Degree mode
* Constants such as `e` and `µ`
* Expression and result display
* Delete and clear functionality
* Animated dynamic backgrounds
* Smooth background crossfade transitions
* Glassmorphism-inspired UI
* Lightweight and dependency-free
* No frameworks or external JavaScript libraries

## Technologies

* HTML5
* CSS3
* Vanilla JavaScript

## Project Structure

```text
calculator/
│
├── index.html              # Production version with minified code
├── calculator.html         # Readable/development version
├── favicon.ico
├── favicon.png
│
├── assets/
│   ├── css/
│   │   ├── style.css       # Readable CSS
│   │   └── style_min.css   # Minified CSS
│   │
│   ├── img/
│   │   ├── bg1.jpg
│   │   ├── bg2.jpg
│   │   ├── ...
│   │   └── bg18.jpg
│   │
│   └── js/
│       ├── script.js       # Readable JavaScript
│       └── script_min.js   # Minified JavaScript
│
└── screenshots/
    ├── Desktop1.png
    ├── Tablet1.png
    └── Mobile1.png
```

## Production and Development Files

The project contains both readable and minified versions of the source files.

### Development

The readable files are provided for easier development and modification:

* `calculator.html`
* `assets/css/style.css`
* `assets/js/script.js`

### Production

The production version uses minified assets to reduce file size:

* `index.html`
* `assets/css/style_min.css`
* `assets/js/script_min.js`

The `index.html` file is the main entry point for deployment.

## Getting Started

No build process or package manager is required.

Clone the repository:

```bash
git clone https://github.com/MainSoheil/calculator.git
cd calculator
```

Then open `index.html` in a modern web browser.

## Browser Support

The calculator is designed to work with modern browsers that support:

* HTML5
* CSS3
* CSS Grid
* CSS Custom Properties
* `backdrop-filter`
* Modern JavaScript

## Author

**Rasol Toloey**

GitHub: [MainSoheil](https://github.com/MainSoheil)

## Repository

[github.com/MainSoheil/calculator](https://github.com/MainSoheil/calculator)

## License

This project is available for learning and personal use.
