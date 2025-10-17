# Swag Labs UI Automation (Playwright + JS)

Lightweight Playwright UI test scaffold using the Page Object Model, mirroring the Selenium project.

## Prerequisites

- Node.js 18+
- macOS with Chrome installed

## Setup

```bash
# From this directory
npm install
# Install browsers
npm run prepare
```

## Configuration

- Base URL: env var `BASE_URL` (default: `https://www.saucedemo.com/`)
- Headless mode: env var `HEADLESS=1` (default: headless on)

You can also create a `.env` file (optional):

```env
BASE_URL=https://www.saucedemo.com/
HEADLESS=1
```

## Running tests

```bash
# CLI
npm test

# Headed mode
npm run test:headed

# UI mode
npm run test:ui

# Open last HTML report
npm run test:report
```

## Project structure

```
swg_labs_playwright/
  pages/
    basePage.js
    loginPage.js
  tests/
    login.spec.js
  playwright.config.js
  package.json
  README.md
```


