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
  for (const route of ["/", "/projects/", "/about/", "/contact/"]) {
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

test("portfolio lists all fifteen projects and their original titles", async () => {
  const response = await fetch(`${origin}/projects/`);
  const html = await response.text();

  assert.equal(projects.length, 15);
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

test("contact form rejects incomplete or malformed enquiries", async () => {
  const response = await fetch(`${origin}/contact/`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ name: "A", email: "not-an-email", message: "" })
  });

  assert.equal(response.status, 400);
  assert.match(await response.text(), /valid email address/);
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

test("the supplied brand mark is served as a local image", async () => {
  const response = await fetch(`${origin}/assets/images/phurvaman-logo.png`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/png/);
});
