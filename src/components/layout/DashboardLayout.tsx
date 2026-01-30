import { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  Building2,
  Pill,
  DollarSign,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Activity,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "admin" | "doctor" | "patient";
}

const menuItems = {
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: Calendar, label: "Appointments", path: "/admin/appointments" },
    { icon: Stethoscope, label: "Doctors", path: "/admin/doctors" },
    { icon: Users, label: "Patients", path: "/admin/patients" },
    { icon: Building2, label: "Departments", path: "/admin/departments" },
    { icon: Pill, label: "Medicine", path: "/admin/medicine" },
    { icon: DollarSign, label: "Income Reports", path: "/admin/income" },
    { icon: AlertTriangle, label: "Emergency Alerts", path: "/admin/emergency" },
    { icon: Activity, label: "System Logs", path: "/admin/logs" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ],
  doctor: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/doctor/dashboard" },
    { icon: Calendar, label: "Appointments", path: "/doctor/appointments" },
    { icon: Users, label: "Patients", path: "/doctor/patients" },
    { icon: FileText, label: "Prescriptions", path: "/doctor/prescriptions" },
    { icon: Activity, label: "Treatments", path: "/doctor/treatments" },
    { icon: DollarSign, label: "Income", path: "/doctor/income" },
    { icon: Settings, label: "Settings", path: "/doctor/settings" },
  ],
  patient: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/patient/dashboard" },
    { icon: Calendar, label: "My Appointments", path: "/patient/appointments" },
    { icon: FileText, label: "Prescriptions", path: "/patient/prescriptions" },
    { icon: Activity, label: "Medical History", path: "/patient/history" },
    { icon: DollarSign, label: "Payments", path: "/patient/payments" },
    { icon: AlertTriangle, label: "Emergency", path: "/patient/emergency" },
    { icon: Settings, label: "Settings", path: "/patient/settings" },
  ],
};

const roleColors = {
  admin: "from-primary to-primary-glow",
  doctor: "from-info to-primary",
  patient: "from-accent to-warning",
};

const DashboardLayout = ({ children, role }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const items = menuItems[role];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-sidebar transform transition-transform duration-300 lg:transform-none ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <Link to="/" className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleColors[role]} flex items-center justify-center`}>
                <span className="text-lg font-bold text-white">M</span>
              </div>
              <div>
                <span className="text-lg font-display font-bold text-white">
                  MediCare Pro
                </span>
                <span className="block text-xs text-sidebar-foreground/60 capitalize">
                  {role} Panel
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto custom-scrollbar">
            <ul className="space-y-1">
              {items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`sidebar-item ${isActive ? "active" : ""}`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={handleLogout}
              className="sidebar-item w-full text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold capitalize">
                {items.find((item) => item.path === location.pathname)?.label || "Dashboard"}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-sm font-medium text-white">JD</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
