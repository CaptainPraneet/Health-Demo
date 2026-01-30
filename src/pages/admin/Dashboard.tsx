import DashboardLayout from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  Stethoscope,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "Total Patients",
    value: "15,234",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Appointments Today",
    value: "48",
    change: "+8.2%",
    trend: "up",
    icon: Calendar,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    title: "Active Doctors",
    value: "52",
    change: "+2",
    trend: "up",
    icon: Stethoscope,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Monthly Revenue",
    value: "$128,540",
    change: "+18.3%",
    trend: "up",
    icon: DollarSign,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const recentAppointments = [
  { patient: "John Smith", doctor: "Dr. Sarah Mitchell", time: "09:00 AM", status: "Completed" },
  { patient: "Emma Wilson", doctor: "Dr. James Wilson", time: "10:30 AM", status: "In Progress" },
  { patient: "Michael Brown", doctor: "Dr. Emily Chen", time: "11:00 AM", status: "Waiting" },
  { patient: "Lisa Anderson", doctor: "Dr. Sarah Mitchell", time: "02:00 PM", status: "Scheduled" },
  { patient: "David Lee", doctor: "Dr. James Wilson", time: "03:30 PM", status: "Scheduled" },
];

const statusColors: Record<string, string> = {
  Completed: "bg-success/10 text-success",
  "In Progress": "bg-info/10 text-info",
  Waiting: "bg-warning/10 text-warning",
  Scheduled: "bg-muted text-muted-foreground",
};

const AdminDashboard = () => {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold">
              Welcome back, Admin! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your clinic today.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Last updated: Just now</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="stat-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }`}>
                      {stat.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <p className="text-muted-foreground text-sm">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Appointments */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Appointments</CardTitle>
              <button className="text-sm text-primary hover:underline flex items-center gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-muted-foreground border-b border-border">
                      <th className="pb-3 font-medium">Patient</th>
                      <th className="pb-3 font-medium">Doctor</th>
                      <th className="pb-3 font-medium">Time</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAppointments.map((apt, index) => (
                      <tr key={index} className="border-b border-border last:border-0">
                        <td className="py-4 font-medium">{apt.patient}</td>
                        <td className="py-4 text-muted-foreground">{apt.doctor}</td>
                        <td className="py-4 text-muted-foreground">{apt.time}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[apt.status]}`}>
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions & Alerts */}
          <div className="space-y-6">
            {/* Emergency Alerts */}
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Emergency Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-background">
                    <p className="text-sm font-medium">ICU Bed Shortage</p>
                    <p className="text-xs text-muted-foreground">Only 2 beds available</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background">
                    <p className="text-sm font-medium">Medicine Stock Low</p>
                    <p className="text-xs text-muted-foreground">Paracetamol - 50 units left</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: "New patient registered", time: "5 min ago" },
                    { action: "Dr. Wilson updated schedule", time: "15 min ago" },
                    { action: "Prescription #1234 created", time: "1 hour ago" },
                    { action: "Payment received - $250", time: "2 hours ago" },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="text-sm">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
