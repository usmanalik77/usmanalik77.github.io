const root = document.documentElement;

document.querySelector(".theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (error) {
  }
});

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - box.left}px`);
    card.style.setProperty("--y", `${event.clientY - box.top}px`);
  });
});

const form = document.getElementById("contact-form");
const statusText = form.querySelector(".status");
const sendButton = form.querySelector("button");

const showStatus = (text, state) => {
  statusText.textContent = text;
  statusText.dataset.state = state;
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  sendButton.disabled = true;
  showStatus("Sending...", "busy");
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Form service returned ${response.status}`);
    form.reset();
    showStatus("Your message is on its way to me! No robots were harmed in the delivery.", "ok");
  } catch (error) {
    showStatus("The message was not sent. Please email usmanalik77@gmail.com instead.", "error");
  } finally {
    sendButton.disabled = false;
  }
});
