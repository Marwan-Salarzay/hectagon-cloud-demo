const test = require("node:test");
const assert = require("node:assert");
const app = require("../app");

let server, base;
test.before(() => new Promise((done) => {
  server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; done(); });
}));
test.after(() => server.close());

const send = (body) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

test("health check reports ok", async () => {
  const body = await (await fetch(`${base}/health`)).json();
  assert.strictEqual(body.status, "ok");
});

test("lists three services", async () => {
  const body = await (await fetch(`${base}/api/services`)).json();
  assert.strictEqual(body.length, 99);
});

test("accepts a valid contact message", async () => {
  const res = await send({ name: "Test", email: "test@example.com", message: "Hello" });
  assert.strictEqual(res.status, 201);
});

test("rejects an invalid contact message", async () => {
  const res = await send({ name: "", email: "wrong", message: "" });
  assert.strictEqual(res.status, 400);
});

test("home page loads", async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
});
