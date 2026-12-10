import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "@/lib/admin-auth";
import luxLogo from "@/assets/lux-logo.png";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const success = await adminLogin(password);
    setLoading(false);
    if (success) {
      navigate("/admin");
    } else {
      setError("Invalid password");
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-[380px]">
        <div className="text-center mb-10">
          <img src={luxLogo} alt="LUX" className="h-10 w-auto mx-auto mb-6 invert brightness-200" />
          <p className="font-sans font-extralight text-[9px] tracking-[0.5em] uppercase text-gold/60">
            Admin Access
          </p>
        </div>
        <form onSubmit={handleSubmit} className="bg-[hsl(30,8%,9%)] border border-[hsla(0,0%,100%,0.06)] p-10">
          <div className="mb-6">
            <label className="font-sans font-extralight text-[9px] tracking-[0.42em] uppercase text-stone block mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full font-sans font-light text-[13px] text-warm bg-[hsl(30,8%,12%)] border border-[hsla(0,0%,100%,0.08)] px-4 py-3.5 outline-none focus:border-gold/40 transition-colors duration-300"
              placeholder="Enter admin password"
            />
          </div>
          {error && (
            <p className="font-sans text-[12px] text-destructive mb-4">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-lux btn-lux-gold w-full text-center"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
