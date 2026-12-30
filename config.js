const SUPABASE_URL = "https://qjfpdzwqablnacnasbsh.supabase.co";
const SUPABASE_KEY = "sb_publishable_9z1wv3XjzA4Tw2jX2m-4Mg_XqPwyMJe";
async function rpc(fn, body = {}, token) {
  const h = { apikey: SUPABASE_KEY, "Content-Type": "application/json" };
  if (token) h.Authorization = "Bearer " + token;
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: "POST", headers: h, body: JSON.stringify(body) });
  const d = await r.json().catch(() => null);
  if (!r.ok) throw new Error(d?.message || "Request failed");
  return d;
}
