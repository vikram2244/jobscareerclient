import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      if (user.role === "admin" || user.role === "ADMIN") {
        toast.success("Welcome Admin!");
        navigate("/admin");
      } else {
        toast.error("You don't have admin access");
        navigate("/");
      }
    } catch (error) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 brutal bg-white">
      <h1 className="font-display text-3xl mb-6">Admin Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="brutal-input w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="brutal-input w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary w-full">
          Login as Admin
        </button>
      </form>
    </div>
  );
}