async function unlock(password) {
  const response = await fetch("/unlock", {
    method: "POST",
    credentials: "same-origin",
    mode: "same-origin",
    redirect: "error",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
    signal: AbortSignal.timeout(45000),
  });
  if (!response.ok) throw response;
  return response.json();
}
