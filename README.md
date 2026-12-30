# FindIt

A full-stack Lost & Found platform that helps people report, discover, and safely claim misplaced items.

## Project status
**Phase 1: Foundation** — repository scaffold, React client, Express API, and MongoDB model baseline.

## Planned features
- Account registration and login
- Create and browse lost/found reports
- Search and filter by category, type, date, and location
- Image uploads through Cloudinary
- Potential-match suggestions
- Ownership claims with review workflow
- Notifications and item-return status
- Admin moderation and basic analytics

## Technology
- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas with Mongoose
- Authentication: JWT and bcrypt
- Image storage: Cloudinary
- API testing: Postman
- Deployment target: Vercel (client) and Render (server)

## Run locally
### Requirements
Node.js 20+ and an accessible MongoDB database.

### Backend
```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### Frontend
In another terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The API health endpoint is `GET /api/health`.

## Authentication API
- `POST /api/auth/register` — create an account with name, email, and password.
- `POST /api/auth/login` — authenticate and receive a short-lived JWT.
- `GET /api/auth/me` — return the current account; requires `Authorization: Bearer <token>`.

Passwords are hashed with bcrypt before storage. The browser session token is kept in session storage and is cleared when the user logs out or the browser session ends. Configure a strong, private `JWT_SECRET` and a valid `MONGODB_URI` before testing authentication.

## Environment variables
See `server/.env.example` and `client/.env.example`. Never commit real credentials or API keys.

## Privacy and safety
FindIt should not expose a reporter's private phone number or exact home address publicly. Claims must be reviewed using non-public proof details before an item is marked returned.

## License
MIT
