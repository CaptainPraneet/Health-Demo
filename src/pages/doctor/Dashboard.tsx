import DashboardLayout from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Today's Appointments",
    value: "12",
    icon: Calendar,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Total Patients",
    value: "284",
    icon: Users,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    title: "Prescriptions Today",
    value: "8",
    icon: FileText,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "This Month's Earnings",
    value: "$12,450",
    icon: DollarSign,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const appointments = [
  { id: 1, patient: "John Smith", time: "09:00 AM", type: "General Checkup", status: "confirmed" },
  { id: 2, patient: "Emma Wilson", time: "10:30 AM", type: "Follow-up", status: "confirmed" },
  { id: 3, patient: "Michael Brown", time: "11:00 AM", type: "Consultation", status: "pending" },
  { id: 4, patient: "Lisa Anderson", time: "02:00 PM", type: "Lab Results", status: "confirmed" },
  { id: 5, patient: "David Lee", time: "03:30 PM", type: "General Checkup", status: "pending" },
];

const DoctorDashboard = () => {
  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold">
              Good Morning, Dr. Mitchell! 👨‍⚕️
            </h1>
            <p className="text-muted-foreground mt-1">
              You have 12 appointments scheduled for today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Clock className="w-4 h-4" />
              Set Availability
            </Button>
            <Button className="bg-gradient-primary gap-2">
              <FileText className="w-4 h-4" />
              New Prescription
            </Button>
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
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mt-4">{stat.title}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Today's Schedule</CardTitle>
              <button className="text-sm text-primary hover:underline flex items-center gap-1">
                View Calendar <ArrowUpRight className="w-4 h-4" />
              </button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {apt.patient.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-medium">{apt.patient}</h4>
                        <p className="text-sm text-muted-foreground">{apt.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">{apt.time}</p>
                        <div className="flex items-center gap-1">
                          {apt.status === "confirmed" ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <Clock className="w-4 h-4 text-warning" />
                          )}
                          <span className="text-xs text-muted-foreground capitalize">{apt.status}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="bg-primary">
                          Start
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <FileText className="w-4 h-4" />
                  Create Prescription
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Users className="w-4 h-4" />
                  View Patient Records
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Calendar className="w-4 h-4" />
                  Manage Schedule
                </Button>
              </CardContent>
            </Card>

            {/* Recent Patients */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Patients</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["John Smith", "Emma Wilson", "Michael Brown", "Lisa Anderson"].map((patient, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                        <span className="text-xs font-medium text-white">
                          {patient.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{patient}</p>
                        <p className="text-xs text-muted-foreground">Last visit: Today</p>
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

export default DoctorDashboard;
