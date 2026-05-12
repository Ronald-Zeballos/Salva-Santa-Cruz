import { HostPage } from "./routes/HostPage";
import { PlayPage } from "./routes/PlayPage";
import { ScreenPage } from "./routes/ScreenPage";

export function App() {
  const path = window.location.pathname;
  if (path.startsWith("/host")) return <HostPage />;
  if (path.startsWith("/screen")) return <ScreenPage />;
  return <PlayPage />;
}
