# Adspective Analytics (Vue + Node)

Vue 3 dashboard with a Node.js API and MongoDB. Campaign, audience, creative, report, profile, settings, and notification data is stored in MongoDB.

## Run locally

```sh
npm i
npm run dev
```

Open the Vite URL (usually http://localhost:5173). The API runs on http://localhost:4000 and Vite proxies `/api` to it.

Production is on Vercel: the Vue app and Express `/api` routes deploy together, with MongoDB Atlas as the database.

If MongoDB is not installed, the API starts an embedded MongoDB and stores files in `.mongo-data`. With Docker you can instead run `docker compose up -d`.

Demo login: `cs@adspective.io` / `demo1234`

## Screens

- `/` Performance overview
- `/campaigns` Campaign manager
- `/audience` Audience insights
- `/creatives` Creative performance
- `/reports` Reports & attribution
- `/profile` User profile
- `/settings` Account, linked ads accounts, notifications, billing, security
- `/login` Sign in
