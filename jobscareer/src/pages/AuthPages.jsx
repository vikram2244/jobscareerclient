import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, UserPlus, Briefcase } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatError } from "../services/api";
import { toast } from "sonner";
import useSEO from "../hooks/useSEO";

export function LoginPage() {
  useSEO({ title: "Login" });
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await login(form.email, form.password);
      toast.success(`Welcome back, ${u.name}!`);
      nav(u.role === "admin" ? "/admin" : "/");
    } catch (err) {
      toast.error(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to apply, save jobs and more.">
      <form onSubmit={submit} className="space-y-4" data-testid="login-form">
        <Field label="Email">
          <input type="email" required className="brutal-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="login-email" />
        </Field>
        <Field label="Password">
          <input type="password" required className="brutal-input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} data-testid="login-password" />
        </Field>
        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" data-testid="login-submit">
          {loading ? "Logging in..." : <><LogIn size={16} /> Log in</>}
        </button>
      </form>
      <div className="text-sm mt-4 flex justify-between">
        <Link to="/forgot-password" className="font-bold hover:underline">Forgot password?</Link>
        <Link to="/register" className="font-bold hover:underline">Create account →</Link>
      </div>
    </AuthShell>
  );
}

export function RegisterPage() {
  useSEO({ title: "Sign up" });
  const { register } = useAuth();  // Fixed: using register instead of login
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await register(form.name, form.email, form.password);  // Fixed: calling register
      toast.success(`Account created! Welcome, ${u.name}!`);
      // Redirect based on role (though new registrations are always USER)
      nav("/");
    } catch (err) {
      toast.error(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Bookmark jobs, get alerts, apply faster.">
      <form onSubmit={submit} className="space-y-4" data-testid="register-form">
        <Field label="Full name">
          <input required className="brutal-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="register-name" />
        </Field>
        <Field label="Email">
          <input type="email" required className="brutal-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="register-email" />
        </Field>
        <Field label="Password">
          <input type="password" required minLength={6} className="brutal-input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} data-testid="register-password" />
        </Field>
        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" data-testid="register-submit">
          {loading ? "Creating..." : <><UserPlus size={16} /> Sign up free</>}
        </button>
      </form>
      <div className="text-sm mt-4">
        Already have an account? <Link to="/login" className="font-bold hover:underline">Log in</Link>
      </div>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  useSEO({ title: "Forgot password" });
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    // Implement forgot password functionality
    toast.info("Password reset functionality coming soon!");
  };
  return (
    <AuthShell title="Forgot password?" subtitle="We'll email you a reset link.">
      {done ? (
        <div className="brutal bg-[#A3E6D0] p-4 text-sm">If that email exists in our system, a reset link is on its way.</div>
      ) : (
        <form onSubmit={submit} className="space-y-4" data-testid="forgot-form">
          <Field label="Email">
            <input type="email" required className="brutal-input" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="forgot-email" />
          </Field>
          <button type="submit" className="btn-primary w-full justify-center" data-testid="forgot-submit">Send reset link</button>
        </form>
      )}
      <div className="text-sm mt-4">
        Remembered it? <Link to="/login" className="font-bold hover:underline">Back to login</Link>
      </div>
    </AuthShell>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-widest text-[#4A4A4A]">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-[calc(100vh-64px)] grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-[#FFD836] border-r-2 border-[#121212]">
        <div className="flex items-center gap-2">
          <div className="bg-white border-2 border-[#121212] w-9 h-9 flex items-center justify-center"><Briefcase size={20} strokeWidth={3} /></div>
          <span className="font-display text-xl">FresherHire</span>
        </div>
        <div>
          <h2 className="font-display text-4xl leading-tight">Built for India's<br />next-gen talent.</h2>
          <p className="mt-3 text-[#121212]/70 max-w-md">Curated fresher jobs, internships and graduate programs from top companies.</p>
        </div>
        <p className="text-xs">© FresherHire</p>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md brutal-lg bg-white p-6 sm:p-8">
          <h1 className="font-display text-3xl">{title}</h1>
          <p className="text-[#4A4A4A] mt-1 text-sm">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}