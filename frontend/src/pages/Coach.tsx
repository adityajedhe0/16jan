
import { apiFetch } from "../api/client";
export default function Coach() {
  async function run() {
    const s = await apiFetch("/coach/start", { method: "POST" });
    const r = await apiFetch(`/coach/chat?session_id=${s.session_id}&message=Help`, { method: "POST" });
    alert(r.reply);
  }
  return <button onClick={run}>Career Coach</button>;
}
