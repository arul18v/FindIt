# FindIt

**FindIt** is a full-stack lost-and-found platform designed to help people report misplaced belongings, discover possible matches, and manage ownership claims.

## Features

- Email/password registration and login with bcrypt password hashing and JWT authentication.
- Protected user dashboard and report ownership checks.
- Create, browse, search, filter, edit, and delete lost/found reports.
- Optional image upload to Cloudinary (JPG, PNG, WebP; 5 MB maximum).
- Potential-match suggestions using category, keyword overlap, and incident-date proximity.
- Ownership claim requests with private proof details and owner review.
- In-app notifications for claims and messages.
- Private item-related messaging for claim participants.
- Admin-only analytics and report moderation endpoints.
- GitHub Actions CI for frontend build and backend syntax checks.

## Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Image storage | Cloudinary |
| Deployment | Vercel (frontend), Render (backend) |
| CI | GitHub Actions |

## Project structure

```text
FindIt/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── vercel.json
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
├── docs/
├── .github/workflows/ci.yml
└── render.yaml
```

## Run locally

Requirements: Node.js 20+ and a MongoDB database.

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Fill in `MONGODB_URI` and a strong `JWT_SECRET`. Cloudinary variables are needed only for image uploads.

### 2. Frontend

Open another terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## API overview

All routes are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create account |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | User | Current account |
| GET | `/items` | Public | Search and browse reports |
| GET | `/items/:id` | Public | Report details |
| POST | `/items` | User | Create report |
| GET | `/items/mine` | User | My reports |
| PATCH/DELETE | `/items/:id` | Owner/admin | Update or delete report |
| POST | `/uploads/image` | User | Upload image |
| GET | `/matches/:id` | Public | Potential matches |
| POST | `/claims/:itemId` | User | Submit claim |
| GET | `/claims/mine` | User | My claims |
| GET | `/claims/received` | User | Claims on my reports |
| PATCH | `/claims/:id/review` | Report owner/admin | Approve or reject claim |
| GET | `/notifications` | User | List notifications |
| PATCH | `/notifications/:id/read` | User | Mark notification read |
| GET | `/messages/:itemId` | Claim participant | Read item conversation |
| POST | `/messages` | Claim participant | Send message |
| GET | `/admin/analytics` | Admin | Platform metrics |
| PATCH | `/admin/items/:id/status` | Admin | Moderate report |
| GET | `/health` | Public | API/database status |

Protected endpoints require `Authorization: Bearer <token>`.

## Deployment

See [docs/deployment.md](docs/deployment.md) for MongoDB Atlas, Cloudinary, Render, and Vercel setup. A Render blueprint is provided in `render.yaml`; Vercel SPA routing is configured in `client/vercel.json`.

## Security notes

- Passwords are stored as bcrypt hashes, never plaintext.
- JWT and provider secrets must remain in server environment variables.
- Claim proof is excluded from ordinary claim responses and is only returned to the report owner/admin review flow.
- Report owners can edit/delete their own reports; admin routes check the user role.
- Public reports should use general locations, not private home addresses.
- Potential-match scores are suggestions, not proof of ownership.
- The first admin role must be assigned through a trusted database administration session. There is deliberately no public admin-registration endpoint.

## Current status and verification

The application code and deployment configuration are committed. GitHub Actions is configured to build the frontend and check backend JavaScript syntax. A successful CI run and live end-to-end verification still need to be observed after dependencies install. MongoDB Atlas, Cloudinary, Render, and Vercel credentials/configuration must be supplied in their respective dashboards before the public application can be deployed.

## License

MIT
