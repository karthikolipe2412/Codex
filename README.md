# React + Vite Login Page (Spring Boot JWT)

Simple login page built with React.js + Vite for a Spring Boot JWT backend with MySQL.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure backend URL:

```bash
cp .env.example .env
```

3. Start dev server:

```bash
npm run dev
```

## Backend expectation

The login form calls:

- `POST /api/auth/login`

With JSON payload:

```json
{
  "username": "your-username-or-email",
  "password": "your-password"
}
```

The frontend accepts any of these response token fields:

- `token`
- `jwt`
- `accessToken`

Token is stored in `localStorage` as `jwtToken`.
