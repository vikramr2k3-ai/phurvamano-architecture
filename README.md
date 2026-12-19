# Phurvamano — architecture company website

A responsive company website for Phurvamano, built using Node.js, Express, EJS,
HTML, CSS and browser JavaScript. The project pages present the residential,
hospitality, infrastructure, workplace, academic and visualization projects
from the supplied reference PDF as Phurvamano company projects.

The visual direction follows the reference: warm paper tones, olive and clay
accents, editorial typography, restrained rules and generous architectural
imagery. Project images in `public/assets/images/` are optimized crops from
the supplied PDF, and the header uses the supplied Phurvamano logo.

## Run locally

Install Node.js 20 or later, then from the project folder run:

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Open `http://localhost:3000`. To run the automated route and project checks:

```powershell
npm test
```

The contact form validates submissions and sends them through SMTP when the
variables below are configured. Without SMTP settings it displays a clear
notice and directs visitors to the published contact email; it does not pretend
the enquiry was sent.

## Deploy on Hostinger hPanel

This version runs as a Node.js web app. Use a Hostinger plan that provides a
Node.js application option in hPanel. PHP and Perl are not used in this
implementation. Plans without Node.js app support need an eligible plan or a
Hostinger VPS; uploading the files as a PHP-only website will not run Express.

1. In hPanel, open the Node.js app setup for the domain and create an app using
   Node.js 20 or later (use a version offered by the account).
2. Upload the project files, or connect the repository. Keep `server.js`,
   `package.json`, `package-lock.json`, `data/`, `views/` and `public/` together
   in the app root. Do not upload `node_modules/`, `.env`, or Python cache files.
3. Set the startup file/command to `server.js` or `npm start`, as requested by
   the panel, and install packages with `npm install`. The server binds to
   `0.0.0.0` and uses the `PORT` provided by Hostinger.
4. Add the environment variables in the hPanel app settings. SMTP is optional;
   it is required only if the contact form should deliver email:

   | Variable | Purpose |
   | --- | --- |
   | `CONTACT_TO` | Inbox that receives Phurvamano project enquiries |
   | `SMTP_HOST` | SMTP server hostname (Hostinger Email: `smtp.hostinger.com`) |
   | `SMTP_PORT` | `465` for implicit TLS or `587` for STARTTLS |
   | `SMTP_USERNAME` | SMTP account username |
   | `SMTP_PASSWORD` | SMTP account password |
   | `SMTP_FROM` | Optional sender address accepted by the mail provider |

   For Hostinger Email, start with port `465`; the app enables TLS automatically
   for that port. Keep credentials in hPanel settings, never in source control.
5. Start/restart the app, connect the domain, enable SSL, and check
   `https://your-domain/healthz`. Also test the home page, project filters,
   individual project pages, the 404 page and contact form.

Local SMTP settings can be placed in `.env` (excluded by `.gitignore`); use
`.env.example` as the variable-name reference. hPanel reads environment
variables from its app settings rather than the local `.env` file.

## Main paths

- `server.js` — Express app, page routes, contact form and health check
- `data/projects.js` — project descriptions, details and facts presented on the site
- `data/company.js` — Phurvamano company description, services and approach
- `views/` — server-rendered HTML templates
- `public/assets/css/style.css` — responsive visual design
- `public/assets/js/site.js` — mobile navigation and project filters
- `public/assets/images/` — optimized visual assets cropped from the PDF and supplied brand logo
- `tests/app.test.js` — route, project content, contact validation and image tests

Project descriptions and facts were prepared from the supplied PDF. Review
spelling, project information and contact details before publishing.

The original `Man_Mohana_M_Portfolio.pdf`, `docs/` materials and
`requirements-docs.txt` are retained separately from the deployed Node.js site.
