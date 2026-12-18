# Women Support and Awareness Portal

A MERN stack web app where any visitor can browse and search information on women's rights, government schemes, helplines and support organizations. An admin logs in to add, edit and delete that information.

**Live app:** https://women-support-portal-4qyn.vercel.app
**Test admin login:** `admin@portal.com` / `Admin@123` (created by `npm run seed`; change it before real use)

## Features
**Visitors (no login):** home page with links to the four categories, resource list filtered by category, search by title, full details page for each resource.
**Admin:** login and logout, add / edit / delete resources, dashboard table of all resources. Admin pages and write APIs are protected with JWT.

## Technologies
React (Vite), React Router, Fetch API, Node.js, Express, MongoDB Atlas, Mongoose, bcrypt (`bcryptjs`), JSON Web Tokens, Postman for API testing.

## Project structure
```
client/   React frontend (pages, components, api.js)
server/   Express API (models, routes, middleware, seed.js)
```

## Setup (run locally)
Requirements: Node.js 18+, a free MongoDB Atlas cluster.

**1. Backend**
```bash
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
# edit .env: set MONGO_URI and JWT_SECRET
npm run seed              # creates the admin + 8 sample resources (run once)
npm run dev               # API on http://localhost:5000
```
**2. Frontend** (new terminal)
```bash
cd client
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev               # app on http://localhost:5173
```

## Environment variables (names only)
`server/.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
`client/.env`: `VITE_API_URL`

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login, returns JWT |
| GET | `/api/resources` | Public | All resources. Optional `?category=Helpline&search=women` |
| GET | `/api/resources/:id` | Public | One resource |
| POST | `/api/resources` | Admin | Add resource |
| PUT | `/api/resources/:id` | Admin | Update resource |
| DELETE | `/api/resources/:id` | Admin | Delete resource |

Admin requests send the header `Authorization: Bearer <token>`.

## Resource fields
`title` (required), `category` (Rights / Scheme / Helpline / Organization), `description` (required, min 20 chars), `contactNumber` (optional), `websiteLink` (optional, valid URL), `dateAdded` (automatic).

## Deployment
1. **Database:** MongoDB Atlas free cluster, Network Access allows `0.0.0.0/0`, copy the connection string into `MONGO_URI`.
2. **Backend on Render:** Web Service, root directory `server`, build `npm install`, start `npm start`. Add env vars `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your frontend URL, no trailing slash).
3. **Frontend on Vercel or Netlify:** root directory `client`, build `npm run build`, output `dist`. Add env var `VITE_API_URL=https://<your-render-service>.onrender.com/api`.
4. Run `npm run seed` once against the Atlas database (locally with the Atlas `MONGO_URI` in `.env`).

## Data accuracy
Helpline numbers, scheme details and organization names in the sample data were checked against official government and organization websites before submission.
