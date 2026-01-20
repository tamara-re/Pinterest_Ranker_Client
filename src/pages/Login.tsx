import { useLocation } from "react-router-dom";
import { startPinterestOAuth } from "../api/auth";

export default function Login() {
  const location = useLocation();
  const from = (location.state as any)?.from ?? "/";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-gray-600">
          Use Pinterest to sign in.
        </p>

        <button
          onClick={() => startPinterestOAuth(from)}
          className="mt-6 w-full rounded-xl bg-black px-4 py-3 text-white font-medium hover:opacity-90"
        >
          Continue with Pinterest
        </button>

        <p className="mt-4 text-xs text-gray-500">
          You’ll be redirected to Pinterest to approve access.
        </p>
      </div>
    </div>
  );
}
