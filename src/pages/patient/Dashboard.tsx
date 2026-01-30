import DashboardLayout from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  Calendar,
  FileText,
  Activity,
  CreditCard,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  Phone,
  Stethoscope,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Upcoming Appointments",
    value: "3",
    icon: Calendar,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Active Prescriptions",
    value: "5",
    icon: FileText,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    title: "Medical Records",
    value: "12",
    icon: Activity,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Pending Payments",
    value: "$250",
    icon: CreditCard,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const upcomingAppointments = [
  {
    doctor: "Dr. Sarah Mitchell",
    specialty: "Cardiologist",
    date: "Today",
    time: "02:30 PM",
    status: "confirmed",
  },
  {
    doctor: "Dr. James Wilson",
    specialty: "Neurologist",
    date: "Tomorrow",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    doctor: "Dr. Emily Chen",
    specialty: "Pediatrician",
    date: "Feb 5, 2026",
    time: "03:00 PM",
    status: "pending",
  },
];

const prescriptions = [
  { name: "Lisinopril 10mg", dosage: "1 tablet daily", refills: 2 },
  { name: "Metformin 500mg", dosage: "2 tablets daily", refills: 1 },
  { name: "Aspirin 81mg", dosage: "1 tablet daily", refills: 3 },
];

const PatientDashboard = () => {
  return (
    <DashboardLayout role="patient">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold">
              Welcome back, John! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your health records and appointments.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 border-destructive text-destructive hover:bg-destructive/10">
              <AlertTriangle className="w-4 h-4" />
              Emergency
            </Button>
            <Button className="bg-gradient-primary gap-2">
              <Calendar className="w-4 h-4" />
              Book Appointment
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
          {/* Upcoming Appointments */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Upcoming Appointments</CardTitle>
              <button className="text-sm text-primary hover:underline flex items-center gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((apt, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{apt.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">{apt.date}</p>
                        <div className="flex items-center gap-1 justify-end">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{apt.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {apt.status === "confirmed" ? (
                          <CheckCircle className="w-5 h-5 text-success" />
                        ) : (
                          <Clock className="w-5 h-5 text-warning" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button className="w-full mt-4 bg-gradient-primary">
                <Calendar className="w-4 h-4 mr-2" />
                Book New Appointment
              </Button>
            </CardContent>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Active Prescriptions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Active Prescriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {prescriptions.map((rx, index) => (
                    <div key={index} className="p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-sm">{rx.name}</p>
                          <p className="text-xs text-muted-foreground">{rx.dosage}</p>
                        </div>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          {rx.refills} refills
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Prescriptions
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  In case of medical emergency, press the button below to alert our team.
                </p>
                <Button className="w-full bg-destructive hover:bg-destructive/90 gap-2">
                  <Phone className="w-4 h-4" />
                  Call Emergency: 911
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
