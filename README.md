<div align="center">

<br />

```
 █████╗ ██╗   ██╗████████╗ ██████╗ ██╗  ██╗██╗   ██╗██████╗
██╔══██╗██║   ██║╚══██╔══╝██╔═══██╗██║  ██║██║   ██║██╔══██╗
███████║██║   ██║   ██║   ██║   ██║███████║██║   ██║██████╔╝
██╔══██║██║   ██║   ██║   ██║   ██║██╔══██║██║   ██║██╔══██╗
██║  ██║╚██████╔╝   ██║   ╚██████╔╝██║  ██║╚██████╔╝██████╔╝
╚═╝  ╚═╝ ╚═════╝    ╚═╝    ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═════╝
```

### **AutoHub** — Full-Stack Car Dealership Platform

<br />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

<br />

![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Mobile_Ready-Yes-success?style=for-the-badge)
![Auth](https://img.shields.io/badge/Auth-JWT_+_bcrypt_+_OTP-blueviolet?style=for-the-badge)

<br />

> **A full-stack car dealership web platform with real JWT authentication, OTP password recovery, vehicle browsing, an Admin Dashboard, account ban management, and built-in dealer–customer inquiry chat.**

<br />

---

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Security](#-security)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Sharing with Friends (VS Code Port Forwarding)](#-sharing-with-friends-vs-code-port-forwarding)
- [Responsive Design](#-responsive-design)
- [License](#-license)

---

## 🔍 Overview

**AutoHub** combines a sleek **dark glassmorphism frontend** (HTML, CSS, Vanilla JS) with a **TypeScript Express + Prisma + PostgreSQL backend** inside `auth-system/`.

The same Express server on port **`5000`** serves both the static website (`/Templates`, `/Style`, `/Script`, `/Assets`) and all REST API routes (`/api/...`).

---

## ✨ Features

| Feature | Description |
|---|---|
| 🚗 **Browse & Search Cars** | 21 built-in showcase vehicles plus dynamic cars added from the Admin Panel, with live search |
| 📄 **Car Detail & Inquiry Pages** | Dedicated spec pages and Contact Dealer forms for every car |
| 🔐 **Real Authentication** | Register & log in using **email or username** (case-insensitive), backed by `bcrypt` + JWT |
| 🔑 **OTP Password Reset** | Cryptographically random, hashed, expiring 6-digit OTPs with 5-attempt lockout & optional SMTP email |
| 💬 **Inquiry Chat System** | Inquiries go directly to the Admin Panel with built-in chat between the admin and the sender's account (`Messages.html`) |
| 🛠️ **Admin Dashboard** | Role-protected `Admin.html` to view stats, add/edit/delete cars, manage inquiries & chat, and manage accounts |
| 🚫 **Account & Email Bans** | View registered accounts, delete accounts, and ban/unban emails (immediately revokes active sessions and blocks signup/login) |
| 🛡️ **Hardened Security** | Rate limiting, Helmet CSP & headers, CORS allowlist, HS256 JWT pinning, bcrypt (12 rounds), single-use reset tokens, XSS & URL sanitization |
| 📱 **All-Device Responsive UI** | Hamburger mobile navbar, fluid typography (`clamp()`), `100dvh`, touch-friendly inputs, and iOS Safari fixes |
| 👁️ **Password Visibility Toggle** | Eye icon toggle on all password fields + dark-friendly Chrome autofill styling |
| 🚦 **Live Inline Feedback** | Color-coded input underlines and inline status messages across every form |

---

## 🛡️ Security

AutoHub includes defense-in-depth protections across both the backend API and the frontend:

- **Rate limiting** (`security.middleware.ts`): In-memory sliding-window limiters on API routes (`120/min`), login/register (`15/15m`), OTP & password reset (`8/15m`), inquiries (`10/15m`), and chat messages (`30/min`).
- **HTTP security headers & CORS** (`app.ts`): Disabled `X-Powered-By`, Helmet with Content Security Policy (CSP), `frameguard: deny`, `strict-origin-when-cross-origin` referrer policy, `crossOriginResourcePolicy: same-site`, HSTS in production, and an explicit `CORS_ORIGINS` allowlist.
- **JWT & session hardening** (`auth.middleware.ts`, `auth.service.ts`):
  - Pinned to `HS256` on both signing and verification.
  - Ephemeral random secret in dev if unset; enforces a 32+ character `JWT_SECRET` in production.
  - `password_reset` tokens are blocked from session endpoints.
  - Every authenticated request checks the database so **banned or deleted accounts lose access immediately** and always use their live `role`.
- **Password & OTP protection**: `bcrypt` cost factor `12`, dummy password hash compare on unknown login accounts to reduce timing enumeration, 6-digit hashed expiring OTPs with 5-attempt lockout, and **single-use** reset tokens bound to a fingerprint of the user's current password hash.
- **Email safety** (`email.service.ts`): HTML-escapes usernames and OTPs inside reset emails and suppresses raw OTP terminal logs when `NODE_ENV=production`.
- **Input & request hardening**: Strict Zod validation (username character/length rules, safe relative or `http/https` URLs blocking `javascript:`/`data:`/`//`, UUID validation on `:id` routes, safe `decodeURIComponent` handling), `100kb` body limits, `dotfiles: "deny"` on static hosting, and a global error handler that never leaks stack traces.
- **Frontend XSS hygiene**: Escapes backend error messages before rendering HTML, sanitizes dynamic car `imageUrl`/`detailUrl` links, uses `textContent` for login messages, and clears revoked/expired tokens from `localStorage`.

> **Production reminder:** Deploy behind HTTPS, set `NODE_ENV=production`, configure `CORS_ORIGINS` and SMTP credentials, and consider enabling `app.set("trust proxy", 1)` when behind a reverse proxy.

---

## 📁 Project Structure

```text
Car-DealerShip-Website/
├── Assets/                     # Car images, logos, and background imagery
├── Script/
│   └── Script.js               # Shared frontend logic (nav, search, auth, OTP, dynamic cars, chat)
├── Style/
│   └── Style.css               # Unified dark glassmorphism & responsive styles
├── Templates/                  # 54 HTML pages
│   ├── index.html              # Home page
│   ├── Buy-Browse.html         # Vehicle catalog + live search
│   ├── About-us.html           # About page
│   ├── Contact-Us.html         # Contact page
│   ├── Login.html              # Login (email or username)
│   ├── Signup.html             # Registration
│   ├── SendOTP.html            # Password reset step 1
│   ├── OTP.html                # Password reset step 2
│   ├── ChangePass.html         # Password reset step 3
│   ├── Messages.html           # Customer inquiry chat inbox
│   ├── Admin.html              # Admin Dashboard (Cars, Inquiries, Accounts & Bans)
│   ├── 404.html                # Error page
│   └── *.html                  # Individual car detail & contact dealer pages
├── auth-system/                # Backend (Node.js, Express 5, TypeScript, Prisma, PostgreSQL)
│   ├── prisma/
│   │   └── schema.prisma       # User, PasswordResetOtp, Car, Inquiry, InquiryMessage, BannedEmail
│   └── src/
│       ├── app.ts              # Express app, static hosting, API routes
│       ├── server.ts           # Server bootstrap (default port 5000)
│       ├── config/prisma.ts    # Prisma client instance
│       ├── controllers/        # Auth, car, inquiry, and admin user controllers
│       ├── middlewares/        # JWT auth, optional auth, admin guard, rate limiters & UUID validation
│       ├── repositories/       # User database queries
│       ├── routes/             # /api/auth, /api/cars, /api/inquiries, /api/admin
│       ├── services/           # Auth/OTP business logic & Nodemailer SMTP service
│       └── validators/         # Zod request schemas
├── LICENSE
└── README.md
```

---

## 🔌 API Endpoints

### Auth (`/api/auth` & `/auth`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create account (blocked if email is banned) |
| `POST` | `/api/auth/login` | Public | Log in with **email or username** + password |
| `GET` | `/api/auth/me` | Bearer | Get current authenticated user & role |
| `POST` | `/api/auth/forgot-password` | Public | Generate & send 6-digit reset OTP (alias: `/send-otp`) |
| `POST` | `/api/auth/verify-otp` | Public | Verify OTP and issue short-lived `resetToken` |
| `POST` | `/api/auth/reset-password` | Public | Reset password using verified `resetToken` |

### Cars & Inquiries
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/cars` | Public | List all database-managed cars |
| `POST` | `/api/inquiries` | Optional | Submit inquiry to Admin Panel (links account if logged in) |
| `GET` | `/api/inquiries/mine` | Bearer | List inquiries submitted by the logged-in user |
| `GET` | `/api/inquiries/:id/messages` | Bearer | Fetch chat messages (owner or admin only) |
| `POST` | `/api/inquiries/:id/messages` | Bearer | Send a chat message (owner or admin only) |

### Admin (`/api/admin` — requires `role: "admin"`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/stats` | Dashboard counts (users, cars, inquiries, new inquiries) |
| `GET/POST/PUT/DELETE` | `/api/admin/cars` (`/:id`) | Full car inventory CRUD |
| `GET/PATCH/DELETE` | `/api/admin/inquiries` (`/:id`) | List inquiries, update status (`new` / `contacted` / `closed`), delete |
| `GET` | `/api/admin/users` | List registered accounts and ban status |
| `DELETE` | `/api/admin/users/:id` | Delete an account (cannot delete yourself) |
| `GET` | `/api/admin/banned-emails` | List all banned emails |
| `POST` | `/api/admin/ban-email` | Ban an email with optional reason |
| `DELETE` | `/api/admin/ban-email/:email` | Unban an email |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **PostgreSQL** running locally (or a hosted PostgreSQL URL)

### Setup

1. **Install backend dependencies**
   ```powershell
   cd auth-system
   npm install
   ```

2. **Configure `auth-system/.env`** (see [Environment Variables](#-environment-variables))

3. **Push the Prisma schema & generate client**
   ```powershell
   npx prisma db push
   npx prisma generate
   ```

4. **Build and start the server**
   ```powershell
   npm run build
   npm start
   ```

5. **Open the site**
   ```text
   http://localhost:5000/Templates/index.html
   ```

> **Development mode:** run `npm run dev` inside `auth-system/` for auto-reloading TypeScript.

> **Admin access:** register an account, then promote it in Prisma Studio (`npx prisma studio`) by changing its `role` from `"user"` to `"admin"`.

---

## 🔐 Environment Variables

Create `auth-system/.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/auth_system"
JWT_SECRET="your-strong-secret-key-at-least-32-chars"
PORT=5000
NODE_ENV=development

# Comma-separated allowed browser origins (required in production)
CORS_ORIGINS=http://localhost:5000,http://localhost:5500

# Optional: SMTP settings for real OTP reset emails
# (In development, OTP codes print in the terminal if omitted; suppressed in production)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=AutoHub <your-email@gmail.com>
```

---

## 🌐 Sharing with Friends (VS Code Port Forwarding)

1. Keep **`npm start`** running inside `auth-system/`.
2. In VS Code's **Ports** tab, forward port **`5000`** *(not `5500`)*.
3. Right-click the forwarded port → **Port Visibility** → **Public**.
4. Share:
   ```text
   https://<your-5000-tunnel-url>/Templates/index.html
   ```

> Forwarding `5500` (Live Server) only serves static files, so API requests (`POST /api/...`) will return `405 Method Not Allowed`. Always share port **`5000`**.

---

## 📱 Responsive Design

| Breakpoint | Behavior |
|---|---|
| **Large Desktop** (≥ 1440px) | Expanded browse grid and max-width container |
| **Desktop / Laptop** (769px – 1439px) | Full top navbar, multi-column car grid, centered glass cards |
| **Tablet & Mobile** (≤ 768px) | Compact hamburger navigation menu, scroll backgrounds (iOS-safe), 2-column specs |
| **Small Phone** (≤ 480px) | Single-column car grid, stacked search bar, `16px` inputs (prevents iOS auto-zoom) |
| **Short Landscape** | Adjusted padding so auth forms and car details stay scrollable and unclipped |

---

## 📜 License

MIT License — Copyright (c) Patrick. See [LICENSE](LICENSE) for full details.

---

<div align="center">

<br />

**If this project helped you or impressed you — drop a ⭐ on the repo.**

</div>
