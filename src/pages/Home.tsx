import { useEffect, useState } from "react";
import { fetchMe } from "../api/auth";

export default function Home() {
  const [user, setUser] = useState<{ id: string; provider: string } | null>(null);

  useEffect(() => {
    (async () => {
      const me = await fetchMe();
      if (me.authenticated) setUser({ id: me.user.id, provider: me.user.provider });
    })();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-semibold">Home (Protected)</h1>
        <p className="mt-2 text-sm text-gray-600">
          You’re signed in.
        </p>

        <div className="mt-6 rounded-2xl border p-4">
          <div className="text-sm text-gray-700">User ID</div>
          <div className="mt-1 font-mono text-sm">{user?.id ?? "—"}</div>
          <div className="mt-4 text-sm text-gray-700">Provider</div>
          <div className="mt-1 text-sm">{user?.provider ?? "—"}</div>
        </div>
      </div>
    </div>
  );
}
