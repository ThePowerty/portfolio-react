import { useSyncExternalStore } from "react";
import { Home, Resume } from "./pages";

function subscribeToHash(callback) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function isResumeRoute() {
  return window.location.hash === "#/resume";
}

export function App() {
  const showResume = useSyncExternalStore(subscribeToHash, isResumeRoute);
  return showResume ? <Resume /> : <Home />;
}
