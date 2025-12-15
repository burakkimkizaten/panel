"use client";

import { useMemo, useState } from "react";

function Card({ title, children }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 10,
      padding: 16,
      boxShadow: "0 2px 10px rgba(0,0,0,.08)",
      marginBottom: 12
    }}>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

async function apiCall(payload) {
  const res = await fetch("/api/blacklist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);
  return data;
}

export default function Page() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [search, setSearch] = useState("");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);

  const canSubmit = useMemo(() => phone.trim().length >= 8, [phone]);

  const run = async (fn) => {
    setBusy(true);
    setOut("");
    try {
      const data = await fn();
      setOut(JSON.stringify(data, null, 2));
    } catch (e) {
      setOut(String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main style={{ maxWidth: 920, margin: "0 auto", padding: 24 }}>
      <h1 style={{ margin: "6px 0 18px" }}>Blacklist Panel</h1>
      <div style={{ color: "#555", marginBottom: 16 }}>
        Numara sorgula, listele, ekle/sil. (Site girişini korumak için Vercel env: <b>PANEL_USER</b>, <b>PANEL_PASS</b>)
      </div>

      <Card title="Sorgula (Herkes)">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Telefon (örn 5551234567)" style={{ padding: 10, flex: 1, minWidth: 240 }} />
          <button disabled={busy || !search.trim()} onClick={() => run(() => apiCall({ action: "check", phone: search.trim() }))}
            style={{ padding: "10px 14px" }}>
            {busy ? "..." : "Kontrol Et"}
          </button>
          <button disabled={busy} onClick={() => run(() => apiCall({ action: "list" }))}
            style={{ padding: "10px 14px" }}>
            {busy ? "..." : "Listele"}
          </button>
        </div>
      </Card>

      <Card title="Düzenle (Yetkili) — Ekle">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefon" style={{ padding: 10, flex: 1, minWidth: 200 }} />
          <input value={name} onChange={(e) => setName(e.target.value)}
            placeholder="İsim (opsiyonel)" style={{ padding: 10, flex: 1, minWidth: 200 }} />
          <input value={reason} onChange={(e) => setReason(e.target.value)}
            placeholder="Sebep / Not" style={{ padding: 10, flex: 2, minWidth: 240 }} />
          <button
            disabled={busy || !canSubmit}
            onClick={() => run(() => apiCall({ action: "add", phone: phone.trim(), name: name.trim(), reason: reason.trim(), actor: "panel" }))}
            style={{ padding: "10px 14px" }}
          >
            {busy ? "..." : "Ekle"}
          </button>
        </div>
        <div style={{ fontSize: 12, color: "#777", marginTop: 8 }}>
          Not: Asıl yetkilendirmeyi n8n tarafında da yap (Bearer token / allowlist / audit). Statik UI tek başına güvenlik değildir.
        </div>
      </Card>

      <Card title="Düzenle (Yetkili) — Sil / Pasif Et">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="Telefon" style={{ padding: 10, flex: 1, minWidth: 240 }} />
          <button
            disabled={busy || !canSubmit}
            onClick={() => run(() => apiCall({ action: "remove", phone: phone.trim(), actor: "panel" }))}
            style={{ padding: "10px 14px" }}
          >
            {busy ? "..." : "Sil/Pasif Et"}
          </button>
        </div>
      </Card>

      <Card title="Çıktı">
        <pre style={{
          background: "#111",
          color: "#0f0",
          padding: 12,
          borderRadius: 10,
          overflow: "auto",
          maxHeight: 320
        }}>{out || "—"}</pre>
      </Card>

      <div style={{ fontSize: 12, color: "#666", marginTop: 10 }}>
        İpucu: n8n endpoint'in <code>action=add/check/list/remove</code> desteklemeli. Dönüş JSON olmalı.
      </div>
    </main>
  );
}