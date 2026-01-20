import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { fetchMe } from "../api/auth";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<"loading" | "authed" | "guest">("loading");
  const [me, setMe] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchMe();
        if (res.authenticated) {
          setMe(res.user);
          setStatus("authed");
        } else {
          setStatus("guest");
        }
      } catch {
        setStatus("guest");
      }
    })();
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-600">
        Checking session…
      </div>
    );
  }

  if (status === "guest") {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
