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
| 🚫 **Account & Email Bans** | View registered accounts, delete accounts, and ban/unban emails (blocks both signup and login) |
| 📱 **All-Device Responsive UI** | Hamburger mobile navbar, fluid typography (`clamp()`), `100dvh`, touch-friendly inputs, and iOS Safari fixes |
| 👁️ **Password Visibility Toggle** | Eye icon toggle on all password fields + dark-friendly Chrome autofill styling |
| 🚦 **Live Inline Feedback** | Color-coded input underlines and inline status messages across every form |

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
│       ├── middlewares/        # JWT auth, optional auth, and admin role guards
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
JWT_SECRET="your-strong-secret-key"
PORT=5000
NODE_ENV=development

# Optional: SMTP settings for real OTP reset emails
# (If omitted, 6-digit OTP codes print in the backend terminal)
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
