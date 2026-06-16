import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, UserPlus } from "lucide-react";
import api, { formatError } from "../services/api";
import { toast } from "sonner";

export default function AdminRegister() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    
    setLoading(true);
    try {
      const response = await api.post("/auth/register-admin", {
        name: form.name,
        email: form.email,
        password: form.password
      });
      
      toast.success("Admin account created successfully!");
      console.log("Admin created:", response.data);
      
      // Optionally auto-login the admin
      const loginResponse = await api.post("/auth/login", {
        email: form.email,
        password: form.password
      });
      
      if (loginResponse.data.token) {
        localStorage.setItem("token", loginResponse.data.token);
        localStorage.setItem("user", JSON.stringify(loginResponse.data));
        toast.success("Logged in as Admin!");
        nav("/admin");
      }
    } catch (err) {
      toast.error(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6">
      <div className="w-full max-w-md brutal-lg bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#FFD836] p-2 rounded-full">
            <Shield size={24} />
          </div>
          <h1 className="font-display text-2xl">Admin Registration</h1>
        </div>
        
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">Full Name</label>
            <input
              type="text"
              required
              className="brutal-input mt-1"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Admin Name"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">Email</label>
            <input
              type="email"
              required
              className="brutal-input mt-1"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@example.com"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">Password</label>
            <input
              type="password"
              required
              minLength={6}
              className="brutal-input mt-1"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">Confirm Password</label>
            <input
              type="password"
              required
              className="brutal-input mt-1"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="••••••"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center"
          >
            {loading ? "Creating..." : <><UserPlus size={16} /> Create Admin Account</>}
          </button>
        </form>
        
        <div className="text-sm mt-4 text-center">
          <button
            onClick={() => nav("/login")}
            className="font-bold hover:underline"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
} 