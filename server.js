const path = require("node:path");
require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const projects = require("./data/projects");
const company = require("./data/company");

const app = express();
const publicDirectory = path.join(__dirname, "public");
const contactEmail = "manmohanvaishu@gmail.com";
const contactPhones = [
  { label: "India", display: "+91 7019647973", href: "+917019647973" },
  { label: "United Kingdom", display: "+44 7721871719", href: "+447721871719" }
];

app.disable("x-powered-by");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));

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

app.get("/contact/", (req, res) => {
  const status = req.query.sent
    ? { type: "success", text: "Thank you. Your message has been sent." }
    : req.query.preview
      ? {
          type: "notice",
          text: "The enquiry form is not connected to email yet. Please use the email address on this page."
        }
      : null;

  res.render("contact", {
    title: `Contact | ${company.name}`,
    description: "Discuss your architecture, planning, interiors, BIM or visualization project with Phurvamano.",
    status,
    values: {}
  });
});

app.post("/contact/", async (req, res) => {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim();
  const message = String(req.body.message || "").trim();
  const projectType = String(req.body.projectType || "").trim();
  const website = String(req.body.website || "").trim();
  const values = { name, email, message, projectType };

  if (website) {
    return res.redirect(303, "/contact/?sent=1");
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !validEmail || !message) {
    return res.status(400).render("contact", {
      title: `Contact | ${company.name}`,
      description: "Discuss your architecture, planning, interiors, BIM or visualization project with Phurvamano.",
      status: { type: "error", text: "Please enter your name, a valid email address, and a message." },
      values
    });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUsername = process.env.SMTP_USERNAME;
  const smtpPassword = process.env.SMTP_PASSWORD;
  if (!smtpHost || !smtpUsername || !smtpPassword) {
    return res.redirect(303, "/contact/?preview=1");
  }

  const smtpPort = Number.parseInt(process.env.SMTP_PORT || "465", 10);
  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    console.error("Contact email not sent: SMTP_PORT must be a valid port number.");
    return res.status(500).render("contact", {
      title: `Contact | ${company.name}`,
      description: "Discuss your architecture, planning, interiors, BIM or visualization project with Phurvamano.",
      status: { type: "error", text: "The email service is temporarily unavailable. Please email directly." },
      values
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUsername, pass: smtpPassword },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || smtpUsername,
      to: process.env.CONTACT_TO || contactEmail,
      replyTo: email,
      subject: `Website enquiry for ${company.name} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${projectType || "Not specified"}\n\n${message}`
    });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return res.status(502).render("contact", {
      title: `Contact | ${company.name}`,
      description: "Discuss your architecture, planning, interiors, BIM or visualization project with Phurvamano.",
      status: { type: "error", text: "Your message could not be sent. Please email directly or try again later." },
      values
    });
  } finally {
    transporter.close();
  }

  return res.redirect(303, "/contact/?sent=1");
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
