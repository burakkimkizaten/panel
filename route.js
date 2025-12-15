export async function POST(req) {
  const N8N_URL = process.env.N8N_WEBHOOK_URL;
  if (!N8N_URL) {
    return Response.json({ success: false, message: "N8N_WEBHOOK_URL tanımlı değil" }, { status: 500 });
  }

  let payload = {};
  try {
    payload = await req.json();
  } catch {
    return Response.json({ success: false, message: "Geçersiz JSON" }, { status: 400 });
  }

  // Basit rol kontrolü: check ve list herkese, add/remove sadece "admin" UI'dan çağrılır.
  // Asıl güvenlik: n8n tarafında da kontrol önerilir (token / allowlist / audit).
  const token = process.env.N8N_BEARER_TOKEN;

  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  // Panel kaynağını işaretle
  const body = JSON.stringify({ source: "web", ...payload });

  try {
    const res = await fetch(N8N_URL, { method: "POST", headers, body });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }

    return Response.json(
      { success: res.ok, status: res.status, ...data },
      { status: res.ok ? 200 : res.status }
    );
  } catch (e) {
    return Response.json({ success: false, message: String(e) }, { status: 502 });
  }
}