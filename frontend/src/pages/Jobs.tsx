
import { apiFetch } from "../api/client";
export default function Jobs() {
  async function run() {
    alert(JSON.stringify(await apiFetch("/jobs/search", {
      method: "POST", body: JSON.stringify({ role: "Backend" })
    })));
  }
  return <button onClick={run}>Job Search</button>;
}
