import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import useAuthStore from "@/stores/authStore";
import AppRouter from "./routes/AppRouter";

/** Restores the session from the refresh cookie once, before any guarded route renders. */
function AuthBootstrap({ children }) {
  const hydrateSession = useAuthStore((s) => s.hydrateSession);
  useEffect(() => {
    hydrateSession();
  }, [hydrateSession]);
  return children;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthBootstrap>
        <AppRouter />
      </AuthBootstrap>
    </QueryClientProvider>
  );
}
