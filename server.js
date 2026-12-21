const path = require("node:path");
require("dotenv").config();
const express = require("express");
const projects = require("./data/projects");
const company = require("./data/company");

const app = express();
const publicDirectory = path.join(__dirname, "public");
const siteOrigin = "https://www.phurvamano.com";
const contactEmail = "lord@phurvamano.com";
const contactPhones = [
  {
    label: "United Arab Emirates",
    display: "+971 56 824 3149",
    href: "+971568243149",
    whatsapp: "https://wa.me/971568243149"
  }
];

app.disable("x-powered-by");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'self'; frame-ancestors 'none'"
  );
  next();
});

app.use(express.static(publicDirectory, { maxAge: "1d" }));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  res.locals.company = company;
  res.locals.contactEmail = contactEmail;
  res.locals.contactPhones = contactPhones;
  next();
});

app.get("/healthz", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/sitemap.xml", (req, res) => {
  const pagePaths = ["/", "/projects/", "/about/", "/leadership/", "/contact/"];
  const projectPaths = projects.map((project) => `/projects/${project.slug}`);
  const urls = [...pagePaths, ...projectPaths]
    .map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`)
    .join("\n");

  res.type("application/xml").send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
  );
});

app.get("/", (req, res) => {
  res.render("home", {
    title: `${company.name} | Architecture, Planning & Construction`,
    description: company.description,
    projects: projects.slice(0, 6),
    projectCount: projects.length
  });
});

app.get("/projects/", (req, res) => {
  res.render("projects", {
    title: `Projects | ${company.name}`,
    description: "Explore Phurvamano projects across architecture, planning, interiors and visualization.",
    projects
  });
});

app.get("/projects/:slug", (req, res, next) => {
  const project = projects.find((item) => item.slug === req.params.slug);
  if (!project) {
    return next();
  }

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug && item.category === project.category)
    .slice(0, 3);

  res.render("project", {
    title: `${project.title} | ${company.name}`,
    description: project.description,
    project,
    relatedProjects
  });
});

app.get("/about/", (req, res) => {
  res.render("about", {
    title: `About | ${company.name}`,
    description: company.description
  });
});

app.get("/leadership/", (req, res) => {
  res.render("leadership", {
    title: `${company.leadership.name} | ${company.leadership.title} at ${company.name}`,
    description: `${company.leadership.name}, ${company.leadership.title} of ${company.name}. Explore professional experience, education and design expertise.`,
    leader: company.leadership
  });
});

app.get("/contact/", (req, res) => {
  res.render("contact", {
    title: `Contact | ${company.name}`,
    description: "Discuss your architecture, planning, interiors, BIM or visualization project with Phurvamano.",
  });
});

app.use((req, res) => {
  res.status(404).render("404", {
    title: `Page not found | ${company.name}`,
    description: "The page you requested could not be found."
  });
});

if (require.main === module) {
  const port = Number.parseInt(process.env.PORT || "3000", 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid port number.");
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`${company.name} listening on port ${port}`);
  });
}

module.exports = app;
