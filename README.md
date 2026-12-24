# Catering Order Planner (Frontend)

A modern, production-style React frontend application for **Catering Order Planner**, featuring a public-facing bespoke catering website and a role-based operations & order management dashboard.

## Tech Stack

- **React 18+** with **Vite**
- **Tailwind CSS** (Warm Cream, Forest Green & Amber Orange design system)
- **React Router DOM** (Public, Auth, and Role-Protected Dashboard routes)
- **Lucide React** (Crisp UI iconography)
- **Axios** (Pre-configured API client ready for Java / Spring Boot / MySQL backend integration)

## Demo Credentials

> **Note:** This frontend uses clearly documented demo authentication backed by `localStorage` for demonstration purposes. It is not intended as production security; replace `src/services/api.js` and `src/context/AuthContext.jsx` endpoints when connecting the Spring Boot backend.

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@catering.com` | `Admin123` |
| **Manager** | `manager@catering.com` | `Manager123` |
| **Customer** | `customer@catering.com` | `Customer123` |

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```
