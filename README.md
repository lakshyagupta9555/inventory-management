# Money Management System

A complete business management system with product inventory, billing, lending/credit management, and analytics.

## Features

- 📦 Product Management (CRUD operations)
- 💰 Billing & Checkout with tax and discount
- 🏦 Lending/Credit Management for customers
- 📊 Business Analytics Dashboard
- 💾 Export data to Excel (CSV)
- 🗑️ Data management tools
- 📱 Responsive dark theme UI

## Technology Stack

- Pure HTML5, CSS (Tailwind CSS), JavaScript
- IndexedDB for client-side data storage
- No backend required - fully client-side

## Deployment

This app is designed to run entirely in the browser with no backend server needed.

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):
```bash
npm install -g vercel
```

2. Deploy from the project directory:
```bash
vercel
```

3. Follow the prompts to deploy

### Manual Setup

Simply host all HTML, JS files on any static web server. The app uses IndexedDB for storage, which persists data locally in the user's browser.

## Local Development

1. Open `index.html` in a web browser
2. Or use a local server like:
   - `python -m http.server 8000`
   - VS Code Live Server extension
   - `npx serve`

## Pages

- **index.html** - Landing page for role selection (Admin/User)
- **admin.html** - Product management, tax settings, data export
- **user.html** - Customer product catalog
- **billing.html** - Invoice generation and checkout
- **lending.html** - Credit/lending customer management
- **analytics.html** - Business analytics and reports
- **database.js** - IndexedDB wrapper for data persistence

## Data Storage

All data is stored locally in the browser using IndexedDB. Data persists across sessions but is browser-specific.

## License

MIT
