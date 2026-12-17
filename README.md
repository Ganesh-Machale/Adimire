# Adimire Ent — IT Services & Digital Solutions Website

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application for **Adimire Ent**, an IT services and software solutions company. Built with an interactive **Three.js 3D WebGL UI**, glassmorphic styling, and RESTful API integration.

---

## Tech Stack

- **Frontend:** React 18, React Router v6 (`react-router-dom`), Three.js (`three`), Axios, React Icons (`react-icons`), custom CSS3 (3D perspective tilt, specular glare, glassmorphism)
- **Backend:** Node.js, Express.js (`express`), Mongoose (`mongoose`), CORS (`cors`), dotenv (`dotenv`), Nodemon (`nodemon`)
- **Database:** MongoDB (`mongodb://localhost:27017/adimire`)
- **Tooling:** `concurrently` to run backend and frontend together

---

## Project Structure

```text
Adimire/
├── client/                         # React frontend (port 3000)
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── favicon.png
│   │   ├── index.html
│   │   ├── logo-transparent.png
│   │   └── logo.png
│   ├── src/
│   │   ├── assets/                 # Brand logo assets
│   │   ├── components/
│   │   │   ├── ContactForm.js
│   │   │   ├── Footer.js
│   │   │   ├── HeroSection.js
│   │   │   ├── Navbar.js           # Sticky navbar: Home, Services, Contact Us, Career
│   │   │   ├── ServiceCard.js      # 3D tilt cards with dynamic glare
│   │   │   ├── ThreeBackgroundCanvas.js
│   │   │   └── ThreeHeroCanvas.js  # Interactive WebGL 3D hero scene
│   │   ├── pages/
│   │   │   ├── Career.js
│   │   │   ├── ContactUs.js
│   │   │   ├── Home.js             # Includes Services preview section
│   │   │   └── Services.js         # Full Services showcase with features
│   │   ├── services/
│   │   │   └── api.js              # Axios client (http://localhost:5000/api)
│   │   ├── styles/                 # Component and page stylesheets
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                         # Express + MongoDB backend (port 5000)
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── careerController.js
│   │   ├── contactController.js
│   │   └── serviceController.js
│   ├── data/
│   │   └── seedData.js             # Initial 6 IT services
│   ├── models/
│   │   ├── Career.js
│   │   ├── ContactMessage.js
│   │   └── Service.js
│   ├── routes/
│   │   ├── careerRoutes.js
│   │   ├── contactRoutes.js
│   │   └── serviceRoutes.js
│   ├── .env                        # Environment variables (ignored by Git)
│   ├── index.js                    # Express server & auto-seed on startup
│   └── package.json
├── .gitignore
├── package.json                    # Root scripts
└── README.md
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended) and **npm**
- **MongoDB** running locally on `mongodb://localhost:27017`

---

## Setup & Installation

### 1. Clone and Install Dependencies

From the project root (`Adimire/`):

```bash
# Install root dev dependencies (concurrently)
npm install

# Install both server and client dependencies
npm run install-all
```

Or install each workspace manually:

```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment Variables

Ensure `server/.env` exists (note: `.env` files are excluded in `.gitignore` when cloning fresh):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/adimire

# Nodemailer SMTP configuration for direct delivery to HR (hrd@adimire.com)
HR_EMAIL=hrd@adimire.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
```

> **Gmail SMTP Tip:** For `SMTP_USER` / `SMTP_PASS` with Gmail, generate a 16-character **App Password** in your Google Account security settings (with 2-Step Verification enabled) rather than using your regular Gmail password. Once configured, every Contact Us and Career submission will be emailed directly to `hrd@adimire.com` via Nodemailer.

---

## Running the Project

### Option 1: Run Both Frontend and Backend Together (Recommended)

From the root directory (`Adimire/`):

```bash
npm run dev
```

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

On backend startup, if the `services` collection in MongoDB is empty, `server/index.js` automatically seeds the 6 core IT services from `server/data/seedData.js`.

### Option 2: Run in Separate Terminals

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm start
```

### Production Build (Frontend)

To create an optimized production bundle inside `client/build/`:

```bash
cd client
npm run build
```

---

## Pages & Navigation

The sticky navigation bar includes **Home**, **Services**, **Contact Us**, and **Career**. Services are displayed on **both** the Home page and the dedicated Services page.

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Interactive 3D Three.js hero, 6 core IT services preview, engineering pillars, and CTA |
| Services | `/services` | Full breakdown of all 6 IT services with detailed feature lists |
| Contact Us | `/contact` | Contact inquiry form (`POST /api/contact`) + company contact details |
| Career | `/career` | Active job listings (`GET /api/careers`) and application handling |

---

## Core Services Offered

1. **Web & E-commerce** — Corporate websites, CMS websites, online stores, portals, and landing pages
2. **Applications** — Web applications, mobile apps, dashboards, APIs, and system integrations
3. **Digital Growth** — SEO, digital marketing, paid campaigns, lead generation, and analytics
4. **Creative & Brand** — UI/UX, brochures, brand assets, campaign creatives, and content
5. **Cloud & Support** — Hosting setup, SSL, maintenance, security updates, backups, and support
6. **Custom Software** — Business workflow automation, CRM/ERP, and industry-specific systems

---

## API Endpoints

Base URL: `http://localhost:5000/api` (CORS configured for `http://localhost:3000`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check (`{ message: "Adimire API is running" }`) |
| `GET` | `/api/services` | Fetch all services |
| `GET` | `/api/services/:id` | Fetch a single service by ID |
| `POST` | `/api/contact` | Submit a contact form message |
| `GET` | `/api/careers` | Fetch active job listings |
| `POST` | `/api/careers/apply` | Submit a career application |

---

## Contact Information

- **Contact Person:** Adimire Head
- **Email:** `hrd@adimire.com`
- **Phone / WhatsApp:** `+91 90110 50894`
- **Location:** Pune, Maharashtra, India

---

## Troubleshooting

- **`'react-scripts' is not recognized` when running `npm start`:**
  - **Do not run `npm audit fix --force`** inside `client/`, as it can downgrade `react-scripts` to `^0.0.0`.
  - Verify `client/package.json` uses `"react-scripts": "5.0.1"` and `"react-router-dom": "^6.20.0"`, then run `cd client && npm install`.
- **`Error: listen EADDRINUSE: address already in use :::5000`:**
  - Another Node process is already listening on port `5000`. Stop the existing Node server process or free port `5000` before starting `npm run server`.
- **MongoDB connection errors:**
  - Ensure the local MongoDB service is running on `mongodb://localhost:27017`. Note that the frontend includes fallback service data so the UI can still render if the backend database is offline, though contact form submissions require the backend and MongoDB to be active.
- **Pushing to GitHub:**
  - `.gitignore` excludes `node_modules/`, `client/build/`, and `server/.env` so large dependency packs and environment files are not committed to Git.

---

## License

© 2026 Adimire Ent. All rights reserved.
