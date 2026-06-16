import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { BookmarkProvider } from "./context/BookmarkContext";

import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import CategoriesPage from "./pages/CategoriesPage";
import { CompaniesListPage, CompanyDetailsPage } from "./pages/CompaniesPage";
import { LoginPage, RegisterPage, ForgotPasswordPage } from "./pages/AuthPages";
import BookmarksPage from "./pages/BookmarksPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRegister from "./pages/AdminRegister";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BookmarkProvider>
        <BrowserRouter>
          <Toaster 
            position="top-right" 
            toastOptions={{ 
              style: { 
                border: "2px solid #121212", 
                boxShadow: "4px 4px 0 0 #121212", 
                background: "white", 
                color: "#121212" 
              } 
            }} 
          />
          <Routes>
            <Route path="/admin-register" element={<AdminRegister />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/jobs" element={<Layout><JobsPage /></Layout>} />
            <Route path="/jobs/:id" element={<Layout><JobDetailsPage /></Layout>} />
            <Route path="/categories" element={<Layout><CategoriesPage /></Layout>} />
            <Route path="/companies" element={<Layout><CompaniesListPage /></Layout>} />
            <Route path="/companies/:id" element={<Layout><CompanyDetailsPage /></Layout>} />
            <Route path="/bookmarks" element={<Layout><BookmarksPage /></Layout>} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute adminOnly>
                  <Layout>
                    <AdminDashboard />
                  </Layout>
                </ProtectedRoute>
              } 
            />

            <Route 
              path="*" 
              element={
                <Layout>
                  <div className="max-w-7xl mx-auto p-12 font-display text-2xl">
                    404 — Page not found.
                  </div>
                </Layout>
              } 
            />
          </Routes>
        </BrowserRouter>
      </BookmarkProvider>
    </AuthProvider>
  );
}