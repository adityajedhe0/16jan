
import Dashboard from "./pages/Dashboard";
import Resume from "./pages/Resume";
import Coach from "./pages/Coach";
import Assessment from "./pages/Assessment";
import Interview from "./pages/Interview";
import Jobs from "./pages/Jobs";

export default function App() {
  return (
    <div>
      <h1>NextStep Advisor</h1>
      <Dashboard />
      <Resume />
      <Coach />
      <Assessment />
      <Interview />
      <Jobs />
    </div>
  );
}
