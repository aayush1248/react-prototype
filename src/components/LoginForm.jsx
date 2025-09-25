import React, { useState } from "react";

// This uses a test API (reqres.in). In production, use your own HTTPS endpoint.
async function loginRequest(credentials) {
  const res = await fetch("https://reqres.in/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Login failed");
  }
  return data;
}

const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const validate = () => {
    if (!emailRE.test(email)) return "Please enter a valid email.";
    if (pw.length < 6) return "Password must be at least 6 characters.";
    return null;
    // CSRF is a server concern; SPAs should use same-site cookies or tokens server-side.
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setMsg({ type: "error", text: err });
    try {
      setBusy(true);
      setMsg(null);
      const res = await loginRequest({ email, password: pw });
      setMsg({ type: "ok", text: `Success! Token: ${res.token}` });
    } catch (error) {
      setMsg({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main>
      <h2>Login (Validation + API)</h2>
      <form onSubmit={onSubmit} className="col">
        <label>
          Email
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="eve.holt@reqres.in"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="any 6+ chars"
            minLength={6}
            required
          />
        </label>
        <button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
      {msg && <p className={msg.type === "ok" ? "ok" : "error"} role="status">{msg.text}</p>}
      <p className="hint">
        Try email <code>eve.holt@reqres.in</code> with any 6+ char password for a 200 response.
      </p>
    </main>
  );
}
