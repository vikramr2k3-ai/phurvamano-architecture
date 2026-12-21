const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const path = require("node:path");
const fs = require("node:fs");
const app = require("../server");
const projects = require("../data/projects");

let server;
let origin;

before(async () => {
  server = await new Promise((resolve) => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
  });
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("primary pages render successfully", async () => {
  for (const route of ["/", "/projects/", "/about/", "/leadership/", "/contact/"]) {
    const response = await fetch(`${origin}${route}`);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get("content-type"), /text\/html/);
  }
});

test("top navigation uses company-site links instead of Selected work", async () => {
  const response = await fetch(`${origin}/`);
  const html = await response.text();

  assert.match(html, /<a href="\/"[^>]*>Home<\/a>/);
  assert.match(html, />Projects<\/a>/);
  assert.match(html, />Services<\/a>/);
  assert.match(html, /href="\/leadership\/"[^>]*>Architect &amp; CEO<\/a>/);
  assert.doesNotMatch(html, />Selected work<\/a>/);
});

test("company pages use Phurvamano branding and not a personal profile", async () => {
  for (const route of ["/", "/projects/", "/about/", "/contact/"]) {
    const response = await fetch(`${origin}${route}`);
    const html = await response.text();

    assert.match(html, /Phurvamano/i, route);
    assert.doesNotMatch(html, /Man Mohana M/, route);
  }
});

test("turnkey services appear on the home page", async () => {
  const home = await fetch(`${origin}/`);
  const homeHtml = await home.text();
  assert.match(homeHtml, /End-to-end design &amp; construction/);
  assert.match(homeHtml, /procurement, construction and final handover/);
  assert.match(homeHtml, /Construction delivery &amp; handover/);
});

test("contact page uses updated direct phone, WhatsApp and email links without a form", async () => {
  const contact = await fetch(`${origin}/contact/`);
  const contactHtml = await contact.text();
  assert.match(contactHtml, /href="mailto:lord@phurvamano\.com"/);
  assert.match(contactHtml, /href="tel:\+971568243149"/);
  assert.match(contactHtml, /href="https:\/\/wa\.me\/971568243149"/);
  assert.match(contactHtml, /\+971 56 824 3149/);
  assert.doesNotMatch(contactHtml, /<form|Send enquiry|manmohanvaishu@gmail\.com|7019647973/i);
});

test("leadership page presents CV-based professional details without personal contact data", async () => {
  const response = await fetch(`${origin}/leadership/`);
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /href="\/leadership\/" aria-current="page">Architect &amp; CEO<\/a>/);
  assert.match(html, /Man Mohana M/);
  assert.match(html, /Architect &amp; CEO/);
  assert.match(html, /Coventry University/);
  assert.match(html, /KAF \(Kembhavi\) Architects/);
  assert.match(html, /Sustainable Apartment Design/);
  assert.doesNotMatch(html, /\+91 701964797|phurvamano@gmail\.com|11\/38 14th main|01\/09\/1997/i);
  assert.match(html, /src="\/assets\/images\/man-mohana-m-ceo\.jpg"/);

  const biography = html.match(/<p class="leadership-biography">([^<]+)<\/p>/);
  assert.ok(biography, "leadership biography is rendered");
  const biographyWordCount = biography[1].trim().split(/\s+/).length;
  assert.ok(
    biographyWordCount >= 100 && biographyWordCount <= 150,
    `expected 100–150 biography words, received ${biographyWordCount}`
  );

  const portraitPath = path.join(__dirname, "..", "public", "assets", "images", "man-mohana-m-ceo.jpg");
  assert.ok(fs.existsSync(portraitPath));
  const portrait = await fetch(`${origin}/assets/images/man-mohana-m-ceo.jpg`);
  assert.equal(portrait.status, 200);
  assert.match(portrait.headers.get("content-type"), /image\/jpeg/);
});

test("portfolio lists all sixteen projects and their original titles", async () => {
  const response = await fetch(`${origin}/projects/`);
  const html = await response.text();

  assert.equal(projects.length, 16);
  for (const project of projects) {
    assert.ok(html.includes(project.title.replace(/&/g, "&amp;")), project.title);
    assert.ok(html.includes(`/projects/${project.slug}`), project.slug);
  }
});

test("project routes render details and unknown slugs return the branded 404", async () => {
  const detail = await fetch(`${origin}/projects/mhaevaa-luxury-apartments`);
  assert.equal(detail.status, 200);
  assert.match(await detail.text(), /Chennai, India/);

  const missing = await fetch(`${origin}/projects/not-a-project`);
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Page not found/);
});

test("contact form submission endpoint is no longer available", async () => {
  const response = await fetch(`${origin}/contact/`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ name: "A", email: "a@example.com", message: "Project" })
  });

  assert.equal(response.status, 404);
  assert.match(await response.text(), /Page not found/);
});

test("project images are present and served locally", async () => {
  for (const project of projects) {
    const imagePath = path.join(__dirname, "..", "public", project.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(imagePath), project.image);
  }

  const response = await fetch(`${origin}${projects[0].image}`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/jpeg/);
});

test("supporting project gallery images render and are served locally", async () => {
  const projectsWithGallery = projects.filter((project) => project.gallery?.length);
  assert.ok(projectsWithGallery.length > 0);

  for (const project of projectsWithGallery) {
    const response = await fetch(`${origin}/projects/${project.slug}`);
    assert.equal(response.status, 200, project.slug);
    const html = await response.text();

    for (const image of project.gallery) {
      const imagePath = path.join(__dirname, "..", "public", image.image.replace(/^\//, ""));
      assert.ok(fs.existsSync(imagePath), image.image);
      assert.ok(html.includes(`src="${image.image}"`), image.image);
      const imageResponse = await fetch(`${origin}${image.image}`);
      assert.equal(imageResponse.status, 200, image.image);
      assert.match(imageResponse.headers.get("content-type"), /image\/jpeg/);
    }
  }
});

test("the supplied brand mark is served as a local image", async () => {
  const response = await fetch(`${origin}/assets/images/phurvaman-logo.png`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/png/);
});

test("browser tabs use the supplied brand favicon", async () => {
  const page = await fetch(`${origin}/`);
  const html = await page.text();
  assert.match(html, /<link rel="icon" href="\/favicon\.ico\?v=1" type="image\/x-icon">/);

  const faviconPath = path.join(__dirname, "..", "public", "favicon.ico");
  assert.ok(fs.existsSync(faviconPath));
  const favicon = await fetch(`${origin}/favicon.ico?v=1`);
  assert.equal(favicon.status, 200);
  assert.match(favicon.headers.get("content-type"), /image\/x-icon/);
});

test("search crawlers are allowed and the sitemap covers site pages and projects", async () => {
  const robots = await fetch(`${origin}/robots.txt`);
  assert.equal(robots.status, 200);
  const robotsText = await robots.text();
  assert.match(robotsText, /User-agent: \*/);
  assert.match(robotsText, /Allow: \//);
  assert.match(robotsText, /Sitemap: https:\/\/www\.phurvamano\.com\/sitemap\.xml/);

  const sitemap = await fetch(`${origin}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /application\/xml/);
  const sitemapXml = await sitemap.text();
  assert.match(sitemapXml, /https:\/\/www\.phurvamano\.com\/projects\/mhaevaa-luxury-apartments/);
  assert.equal((sitemapXml.match(/<url>/g) || []).length, projects.length + 5);
});

test("Google Search Console verification file is served from the site root", async () => {
  const response = await fetch(`${origin}/google4864070acdb7608b.html`);
  assert.equal(response.status, 200);
  assert.equal(
    (await response.text()).trim(),
    "google-site-verification: google4864070acdb7608b.html"
  );
});
