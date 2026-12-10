# Sai Sri Sindhu Portfolio

The portfolio is a React and Vite frontend. Run `npm install` and `npm run dev` from this directory. Run the existing Flask application separately on port 5000 to use the calculators, converter, games, and to-do lists. Use `npm run build` for a production build and `npm run lint` to check the frontend.

## Frontend configuration

Copy `.env.example` to `.env.local` and set any values needed for your installation.

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | HTTPS origin of the existing Flask API for production deployments. Local defaults use port 5000. |
| `VITE_RESUME_URL` | Public Google Drive view link. The bundled PDF is used for viewing when this variable is unset and for all downloads. |
| `VITE_PORTRAIT_URL` | Optional replacement for the bundled portrait. |
| `VITE_CONTACT_FORM_URL` | Optional HTTPS endpoint that accepts a JSON object with `name`, `email`, and `message` and returns a successful status after accepting it. Without an endpoint, the form opens a draft in the visitor’s email app. |

Serve `dist/` with a fallback to `index.html` for direct links to React routes. The Weather App uses Open-Meteo. GitHub statistics use the GitHub REST API, and the calendar uses the public GitHub Contributions API.
