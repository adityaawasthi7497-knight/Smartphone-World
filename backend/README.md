# Smartphone World Backend

## Render deployment
- Create a new **Web Service** and connect your GitHub repository.
- Set **Root Directory** to `My Website/backend` (or the backend folder name in your repository).
- Runtime: Node.
- Build command: `npm install`
- Start command: `npm start`
- No environment variables required. Render supplies `PORT`.

## API endpoints
- `GET /` service status
- `GET /api/health` health check
- `POST /api/contact` JSON `{name,email,subject,message}`
- `POST /api/newsletter` JSON `{email}`

This starter validates requests and logs submissions to the service console. It does not persist submissions to a database.

After deploying, replace `API_BASE_URL` in the frontend `script.js` with the Render service URL, then redeploy the frontend on Vercel.
