import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { toast } from "sonner";
import { BarChart3, Users, Briefcase, DollarSign, Plus, Edit, Trash2 } from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "0-1 years",
    job_type: "Full-time",
    category: "",
    description: "",
    eligibility: "",
    skills: "",
    responsibilities: "",
    apply_link: "",
    logo: "",
    featured: false,
    trending: false,
  });

  useEffect(() => {
    loadStats();
    loadJobs();
  }, []);

  const loadStats = async () => {
    try {
      const { data } = await api.get("/admin/stats");
      setStats(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load stats");
    }
  };

  const loadJobs = async () => {
    try {
      const { data } = await api.get("/admin/jobs");
      setJobs(data);
    } catch (err) {
      toast.error("Failed to load jobs");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(",").map(s => s.trim()),
        responsibilities: formData.responsibilities.split("\n").filter(r => r.trim()),
      };
      if (editingJob) {
        await api.put(`/admin/jobs/${editingJob.id}`, payload);
        toast.success("Job updated");
      } else {
        await api.post("/admin/jobs", payload);
        toast.success("Job created");
      }
      resetForm();
      loadJobs();
      loadStats();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Error saving job");
    }
  };

  const deleteJob = async (id) => {
    if (window.confirm("Delete this job?")) {
      try {
        await api.delete(`/admin/jobs/${id}`);
        toast.success("Deleted");
        loadJobs();
        loadStats();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  const resetForm = () => {
    setShowJobForm(false);
    setEditingJob(null);
    setFormData({
      title: "",
      company: "",
      location: "",
      salary: "",
      experience: "0-1 years",
      job_type: "Full-time",
      category: "",
      description: "",
      eligibility: "",
      skills: "",
      responsibilities: "",
      apply_link: "",
      logo: "",
      featured: false,
      trending: false,
    });
  };

  const editJob = (job) => {
    setEditingJob(job);
    setFormData({
      ...job,
      skills: job.skills?.join(", ") || "",
      responsibilities: job.responsibilities?.join("\n") || "",
    });
    setShowJobForm(true);
  };

  if (!stats) return <div className="p-12 text-center">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl">Admin Dashboard</h1>
          <p className="text-[#4A4A4A] mt-1">Welcome back, {user?.name}</p>
        </div>
        <button onClick={() => setShowJobForm(true)} className="btn-primary text-sm">
          <Plus size={16} /> New Job
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Briefcase />} label="Total Jobs" value={stats.total_jobs} />
        <StatCard icon={<Users />} label="Users" value={stats.total_users} />
        <StatCard icon={<BarChart3 />} label="Applications" value={stats.total_applications} />
        <StatCard icon={<DollarSign />} label="Revenue" value={`₹${stats.revenue || 0}`} />
      </div>

      {/* Job Form Modal */}
      {showJobForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white border-2 border-[#121212] shadow-[8px_8px_0_0_#121212] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="font-display text-2xl mb-4">{editingJob ? "Edit Job" : "Create Job"}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Title" className="brutal-input" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                  <input placeholder="Company" className="brutal-input" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Location" className="brutal-input" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
                  <input placeholder="Salary (e.g., ₹3-5 LPA)" className="brutal-input" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select className="brutal-input" value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })}>
                    <option>0-1 years</option>
                    <option>1-3 years</option>
                    <option>3-5 years</option>
                  </select>
                  <select className="brutal-input" value={formData.job_type} onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}>
                    <option>Full-time</option>
                    <option>Internship</option>
                    <option>Part-time</option>
                    <option>Remote</option>
                  </select>
                </div>
                <input placeholder="Category (e.g., Technology)" className="brutal-input" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required />
                <textarea placeholder="Description" rows={4} className="brutal-input" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                <textarea placeholder="Eligibility criteria" rows={2} className="brutal-input" value={formData.eligibility} onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })} />
                <input placeholder="Skills (comma separated)" className="brutal-input" value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} />
                <textarea placeholder="Responsibilities (one per line)" rows={3} className="brutal-input" value={formData.responsibilities} onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })} />
                <input placeholder="Apply Link" className="brutal-input" value={formData.apply_link} onChange={(e) => setFormData({ ...formData, apply_link: e.target.value })} required />
                <input placeholder="Logo URL (optional)" className="brutal-input" value={formData.logo} onChange={(e) => setFormData({ ...formData, logo: e.target.value })} />
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({ ...formData, featured: e.target.checked })} />
                    Featured Job
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.trending} onChange={(e) => setFormData({ ...formData, trending: e.target.checked })} />
                    Trending Job
                  </label>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="submit" className="btn-primary">{editingJob ? "Update" : "Create"}</button>
                  <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Jobs List */}
      <div className="brutal bg-white">
        <div className="p-6 border-b-2 border-[#121212]">
          <h2 className="font-display text-xl">Manage Jobs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F3F0E6] border-b-2 border-[#121212]">
              <tr>
                <th className="text-left p-4">Title</th>
                <th className="text-left p-4">Company</th>
                <th className="text-left p-4">Category</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="border-b border-[#121212]/20">
                  <td className="p-4 font-bold">{job.title}</td>
                  <td className="p-4">{job.company}</td>
                  <td className="p-4"><span className="tag">{job.category}</span></td>
                  <td className="p-4">
                    {job.featured && <span className="tag bg-[#FFD836] mr-1">Featured</span>}
                    {job.trending && <span className="tag bg-[#FF6B6B] text-white">Trending</span>}
                  </td>
                  <td className="p-4">
                    <button onClick={() => editJob(job)} className="p-2 hover:bg-[#FFD836]" aria-label="Edit"><Edit size={16} /></button>
                    <button onClick={() => deleteJob(job.id)} className="p-2 hover:bg-[#FF6B6B]" aria-label="Delete"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="brutal bg-white p-5">
      <div className="flex items-center gap-2 text-[#4A4A4A] mb-2">{icon} <span className="text-sm font-bold">{label}</span></div>
      <div className="font-display text-3xl">{value ?? 0}</div>
    </div>
  );
}