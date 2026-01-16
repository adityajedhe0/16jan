
import { apiFetch } from "../api/client";
export default function Interview() {
  async function run() {
    alert(JSON.stringify(await apiFetch("/interview/start?role=Developer", { method: "POST" })));
  }
  return <button onClick={run}>Mock Interview</button>;
}
