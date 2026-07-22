# Deploy to Render in Under 5 Minutes

## Prerequisites
- A [Render](https://render.com) account (free to sign up)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (free tier works) — grab your connection string
- This repo pushed to GitHub/GitLab

## Option A: One-Click Blueprint Deploy (fastest)

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Add Render deployment config"
   git push origin main
   ```

2. In the Render Dashboard, click **New +** → **Blueprint**, select this repo. Render will detect `render.yaml` automatically and create the web service.

3. Set the required secret env vars when prompted (or after creation, under **Environment**):
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `CORS_ORIGIN` = your Render app URL (e.g. `https://dtssss-app.onrender.com`)

That's it — Render builds the Docker image and deploys. Your app will be live at `https://dtssss-app.onrender.com`.

## Option B: Manual Web Service Setup

1. **Push to Git:**
   ```bash
   git push origin main
   ```

2. **Create the service** in Render Dashboard:
   - New + → Web Service → connect your repo
   - Environment: **Docker**
   - Health Check Path: `/healthz`

3. **Add environment variables** in the Render dashboard (Environment tab):
   ```
   NODE_ENV=production
   PORT=10000
   MONGO_URI=<your-atlas-connection-string>
   CORS_ORIGIN=<your-render-app-url>
   ```

Render auto-builds using the `Dockerfile` and deploys on every push to `main`.

## Enable Auto-Deploy via GitHub Actions (optional, already configured)

1. In Render, go to your service → **Settings** → **Deploy Hook**, copy the URL.
2. In GitHub, go to **Settings → Secrets and variables → Actions**, add:
   - `RENDER_DEPLOY_HOOK_URL` = the copied deploy hook URL
3. Every push to `main` will run tests, build, and trigger a Render deploy automatically via `.github/workflows/deploy.yml`.

## Local Testing Before Deploy

```bash
docker compose up --build
```

Visit `http://localhost:10000/healthz` to confirm the app is running.

## Troubleshooting
- **Build fails on client:** confirm `client/package.json` has a `build` script and outputs to `client/build` (CRA) or update Dockerfile's `COPY --from=client-build` path if using Vite (`client/dist`).
- **Health check fails:** ensure `server/index.js` has a `GET /healthz` route returning HTTP 200.
- **DB connection errors:** verify `MONGO_URI` is set correctly in Render's Environment tab and that Atlas Network Access allows `0.0.0.0/0` (or Render's IPs).