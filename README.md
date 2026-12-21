# Phurvamano — architecture company website

A responsive company website for Phurvamano, built using Node.js, Express, EJS,
HTML, CSS and browser JavaScript. The project pages present the residential,
hospitality, infrastructure, workplace, academic and visualization projects
from the supplied reference PDF as Phurvamano company projects.

The Architect & CEO page presents Man Mohana M's professional experience,
education, academic recognition and design tools based on the supplied CV.
Personal contact details and the source CV itself are not published.

The visual direction follows the reference: warm paper tones, olive and clay
accents, editorial typography, restrained rules and generous architectural
imagery. Project images in `public/assets/images/` are optimized crops from
the supplied PDF and project photos, alongside the CV portrait and company logo.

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

The contact page uses direct phone, WhatsApp and email links. It does not use a
web form or require SMTP configuration.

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
4. Start/restart the app, connect the domain, enable SSL, and check
   `https://your-domain/healthz`. Also test the home page, project filters,
   leadership page, individual project pages, the 404 page, and the contact
   page's phone, WhatsApp and email links.

Use `.env.example` for the optional local `PORT` override. Hostinger provides
the application port through hPanel.

## Google search indexing

The site publishes `/robots.txt` to allow crawling and `/sitemap.xml` with its
public pages and project details. After deploying, add the verified domain to
Google Search Console, submit `https://www.phurvamano.com/sitemap.xml`, then
use URL Inspection to request indexing for the homepage. Google controls its
search-result title and description and may take time to refresh them.

## Main paths

- `server.js` — Express app, page routes, direct contact details and health check
- `data/projects.js` — project descriptions, details and facts presented on the site
- `data/company.js` — company content, leadership profile, services and approach
- `views/` — server-rendered HTML templates
- `views/leadership.ejs` — CV-based Architect & CEO page
- `public/assets/css/style.css` — responsive visual design
- `public/assets/js/site.js` — mobile navigation and project filters
- `public/assets/images/` — optimized project imagery, CEO portrait and brand logo
- `tests/app.test.js` — route, leadership, project, contact and image tests

Project descriptions and facts were prepared from the supplied PDF. Review
spelling, project information and contact details before publishing.

The supplied portfolio and CV PDFs and the original `photos/` folder are local
source materials and are excluded from Git. The CV itself is not published;
only the selected, optimized project images and portrait are included in the site.
