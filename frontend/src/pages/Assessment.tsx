
import { apiFetch } from "../api/client";
export default function Assessment() {
  async function run() {
    alert(JSON.stringify(await apiFetch("/assessment/submit", {
      method: "POST", body: JSON.stringify({ q1: 4, q2: 5 })
    })));
  }
  return <button onClick={run}>Assessment</button>;
}
