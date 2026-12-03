import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminLogin() {
  document.body.classList.add("admin-page");
  useEffect(() => {
    return () => document.body.classList.remove("admin-page");
  }, []);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = async (values) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setError("root", { message: data.message || "Login failed" });
        return;
      }
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.admin));
      navigate("/admin/dashboard");
    } catch {
      setError("root", { message: "Server se connect nahi ho paaya" });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0b0b0b] flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#141414] border border-white/10 rounded-[24px] p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
      >
        <h1 className="font-aeonik text-[2rem] text-center mb-1">
          Admin Login
        </h1>
        <p className="text-[#888] text-center text-sm mb-8">
          Portfolio dashboard me jaane ke liye login karein
        </p>

        <label className="block text-sm text-[#bbb] mb-1.5">Username</label>
        <input
          {...register("username", { required: "Username required hai" })}
          className="w-full bg-[#1f1f1f] border border-white/10 rounded-lg px-4 py-2.5 mb-1 outline-none focus:border-[blueviolet] transition-colors"
          placeholder="username"
        />
        {errors.username && (
          <p className="text-red-400 text-xs mb-2">{errors.username.message}</p>
        )}

        <label className="block text-sm text-[#bbb] mb-1.5 mt-4">
          Password
        </label>
        <input
          type="password"
          {...register("password", {
            required: "Password required hai",
            minLength: { value: 6, message: "Minimum 6 characters" },
          })}
          className="w-full bg-[#1f1f1f] border border-white/10 rounded-lg px-4 py-2.5 mb-1 outline-none focus:border-[blueviolet] transition-colors"
          placeholder="••••••••"
        />
        {errors.password && (
          <p className="text-red-400 text-xs mb-2">{errors.password.message}</p>
        )}

        {errors.root && (
          <p className="text-red-400 text-sm mt-4 text-center bg-red-500/10 border border-red-500/30 rounded-lg py-2">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 bg-blueviolet text-white font-semibold py-3 rounded-full cursor-pointer transition-transform duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <Link
          to="/"
          className="block text-center text-[#888] text-sm mt-6 hover:text-white transition-colors"
        >
          ← Back to Portfolio
        </Link>
      </form>
    </div>
  );
}
