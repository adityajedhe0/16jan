
import { apiFetch } from "../api/client";
export default function Dashboard() {
  async function load() {
    alert(JSON.stringify(await apiFetch("/dashboard/summary")));
  }
  return <button onClick={load}>Dashboard</button>;
}
