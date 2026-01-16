
import { apiFetch } from "../api/client";
export default function Resume() {
  async function run() {
    await apiFetch("/resume/analyze", { method: "POST", body: JSON.stringify({
      overall_score: 80, general_feedback: "Good",
      strengths: ["JS"], improvements: ["DSA"], detailed_feedback: ["Practice"]
    })});
    alert("Resume analyzed");
  }
  return <button onClick={run}>Resume Analyzer</button>;
}
