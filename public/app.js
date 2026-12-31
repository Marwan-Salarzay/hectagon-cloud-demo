fetch("/health")
  .then((r) => r.json())
  .then((h) => {
    document.getElementById("release").textContent =
      `Status: ${h.status} · Version: ${h.version.slice(0, 7)} · Deployed by: ${h.deployedBy}`;
  });

const list = document.getElementById("services");
if (list) {
  fetch("/api/services")
    .then((r) => r.json())
    .then((services) => {
      for (const service of services) {
        const item = document.createElement("li");
        const title = document.createElement("h2");
        const text = document.createElement("p");
        title.textContent = service.name;
        text.textContent = service.summary;
        item.append(title, text);
        list.append(item);
      }
    });
}

const form = document.getElementById("contact");
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const body = await response.json();
    document.getElementById("result").textContent = response.ok ? "Thank you, your message was received." : body.error;
    if (response.ok) form.reset();
  });
}
