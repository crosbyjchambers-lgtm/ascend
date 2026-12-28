const screen = document.querySelector("#access");
const input = document.querySelector("#password");
const eye = document.querySelector("#visibility");
const submit = document.querySelector("#unlock");
const label = submit.querySelector("span");
const status = document.querySelector("#status");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
if (motion.matches) {
  const field = document.querySelector(".embers");
  for (let i = 0; i < 36; ++i) {
    const spark = document.createElement("i");
    spark.style.left = 38 + Math.random() * 60 + "%";
    spark.style.animationDuration = 6 + Math.random() * 12 + "s";
    spark.style.animationDelay = -Math.random() * 16 + "s";
    field.append(spark);
  }
}

function reveal(on) {
  input.type = on ? "text" : "password";
  eye.setAttribute("aria-pressed", String(on));
  eye.title = on ? "Hide password" : "Show password";
  eye.setAttribute("aria-label", eye.title);
}
eye.addEventListener("click", () => {
  reveal(input.type === "password");
  input.focus();
});
input.addEventListener("input", () => {
  status.textContent = "";
  input.removeAttribute("aria-invalid");
});

function mount({ css, js }) {
  // Use the current origin and URL so existing browser data and deep links survive.
  window.lockAscend = () => {
    document.documentElement.style.visibility = "hidden";
    location.reload();
  };
  window.addEventListener("pagehide", () => {
    document.documentElement.style.visibility = "hidden";
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.lockAscend();
  });
  const root = document.createElement("div");
  root.id = "root";
  const style = document.createElement("style");
  style.textContent = css;
  document.body.replaceChildren(root);
  document.body.className = "";
  document.head.querySelector("style").replaceWith(style);
  const app = document.createElement("script");
  app.type = "module";
  app.textContent = js;
  document.head.append(app);
}

/* unlock-function */

screen.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = input.readOnly = eye.disabled = true;
  label.textContent = "Unlocking…";
  status.textContent = "";
  reveal(false);
  try {
    const result = await unlock(input.value);
    if (!result?.js || !result?.css) throw new Error();
    input.value = "";
    label.textContent = "Access granted";
    document.body.classList.add("granted");
    if (motion.matches) await new Promise((done) => setTimeout(done, 430));
    mount(result);
  } catch (error) {
    const wrong = error.name === "OperationError" || error.status === 401;
    const message = wrong
      ? "Incorrect password. Try again."
      : error.status === 429
        ? "Too many attempts. Wait a minute and try again."
        : "Couldn’t unlock Ascend. Please try again.";
    input.value = "";
    submit.disabled = input.readOnly = eye.disabled = false;
    input.setAttribute("aria-invalid", String(wrong));
    status.textContent = message;
    label.textContent = "Unlock Ascend";
    input.focus();
  }
});
