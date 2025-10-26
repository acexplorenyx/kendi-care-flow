import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, FileText, BarChart3, User, LogOut, Menu, X } from "lucide-react";
import logo from "@/assets/kendi-logo.png";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
    { icon: Calendar, label: "Appointments", path: "/appointments" },
    { icon: Users, label: "Patients", path: "/patients" },
    { icon: FileText, label: "Prescriptions", path: "/prescriptions" },
    { icon: BarChart3, label: "Reports", path: "/reports" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  const stats = [
    { title: "Total Patients", value: "485", change: "+12%", color: "bg-gradient-rose" },
    { title: "Today's Appointments", value: "18", change: "+3", color: "bg-gradient-gold" },
    { title: "Pending Prescriptions", value: "7", change: "-2", color: "bg-secondary" },
    { title: "Revenue (Monthly)", value: "₱125,000", change: "+8%", color: "bg-primary" },
  ];

  const upcomingAppointments = [
    { patient: "Angela Cruz", time: "10:00 AM", service: "Facial Rejuvenation", status: "Confirmed" },
    { patient: "Maria Santos", time: "11:30 AM", service: "Gluta Drip", status: "Confirmed" },
    { patient: "John Reyes", time: "2:00 PM", service: "Slimming Treatment", status: "Pending" },
    { patient: "Sofia Garcia", time: "3:30 PM", service: "Body Contouring", status: "Confirmed" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center space-x-2">
              <img src={logo} alt="Kendi" className="h-10 w-10" />
              <span className="font-playfair font-semibold text-sidebar-foreground">Kendi</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-sidebar-foreground"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive(item.path) ? "default" : "ghost"}
                className={`w-full justify-start font-poppins ${
                  isActive(item.path)
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <item.icon className={`h-5 w-5 ${sidebarOpen ? "mr-3" : ""}`} />
                {sidebarOpen && <span>{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent font-poppins"
            onClick={handleLogout}
          >
            <LogOut className={`h-5 w-5 ${sidebarOpen ? "mr-3" : ""}`} />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">
              Welcome Back, Dr. M. Dela Cruz
            </h1>
            <p className="font-poppins text-muted-foreground">
              Here's what's happening with your clinic today
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-gold transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-poppins text-sm text-muted-foreground">{stat.title}</p>
                    <span className={`text-xs font-poppins px-2 py-1 rounded ${stat.color} text-white`}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="font-playfair text-3xl font-bold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Dashboard Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar Widget */}
            <Card className="lg:col-span-2 shadow-elegant">
              <CardHeader>
                <CardTitle className="font-playfair">Today's Appointments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAppointments.map((apt, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-poppins font-medium text-foreground">{apt.patient}</p>
                        <p className="font-poppins text-sm text-muted-foreground">{apt.service}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-poppins font-medium text-foreground">{apt.time}</p>
                        <span
                          className={`inline-block px-2 py-1 text-xs rounded font-poppins ${
                            apt.status === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link to="/appointments">
                    <Button className="w-full font-poppins bg-gradient-rose">View All Appointments</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="font-playfair">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/appointments">
                  <Button variant="outline" className="w-full justify-start font-poppins">
                    <Calendar className="mr-2 h-4 w-4" />
                    New Appointment
                  </Button>
                </Link>
                <Link to="/patients">
                  <Button variant="outline" className="w-full justify-start font-poppins">
                    <Users className="mr-2 h-4 w-4" />
                    Add Patient
                  </Button>
                </Link>
                <Link to="/prescriptions">
                  <Button variant="outline" className="w-full justify-start font-poppins">
                    <FileText className="mr-2 h-4 w-4" />
                    Create Prescription
                  </Button>
                </Link>
                <Link to="/reports">
                  <Button variant="outline" className="w-full justify-start font-poppins">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Mini Calendar Preview */}
          <Card className="mt-6 shadow-elegant">
            <CardHeader>
              <CardTitle className="font-playfair">October 2025 Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 text-center">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="font-poppins font-medium text-sm text-muted-foreground">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <div
                    key={day}
                    className={`p-2 rounded font-poppins text-sm ${
                      day === 28
                        ? "bg-gradient-rose text-white font-medium"
                        : "hover:bg-secondary/50 cursor-pointer"
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
