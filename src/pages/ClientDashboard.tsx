import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, FileText, User, LogOut, Clock, MapPin, Heart, Pill, Flower } from "lucide-react";
import logo from "@/assets/kendi-logo.png";
import Hero from "@/components/Hero";

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("appointments");

  useEffect(() => {
    // basic client-only guard: redirect if user role is not patient
    try {
      const userRole = localStorage.getItem("userRole");
      if (userRole !== "patient") {
        navigate("/login");
      }
    } catch (e) {
      navigate("/login");
    }
  }, [navigate]);

  const upcomingAppointments = [
    { 
      id: 1, 
      date: "2025-10-28", 
      time: "10:00 AM", 
      service: "Facial Rejuvenation", 
      status: "Confirmed", 
      branch: "Baliuag Branch",
      duration: "60 mins"
    },
    { 
      id: 2, 
      date: "2025-11-05", 
      time: "2:30 PM", 
      service: "Gluta Drip Therapy", 
      status: "Pending", 
      branch: "Malolos Branch",
      duration: "45 mins"
    }
  ];

  const pastAppointments = [
    { 
      id: 3, 
      date: "2025-10-15", 
      service: "Slimming Treatment", 
      status: "Completed", 
      branch: "Baliuag Branch",
      rating: "5.0"
    }
  ];

  const prescriptions = [
    {
      id: 1,
      date: "2025-10-15",
      doctor: "Dr. Maria Dela Cruz",
      items: ["Vitamin C Serum", "Sunscreen SPF 50"],
      status: "Active"
    }
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  const cancelAppointment = (id: number) => {
    // Mock cancellation
    alert("Appointment cancellation requested. We'll contact you to confirm.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={logo} alt="Kendi Logo" className="h-12 w-12" />
              <div>
                <h1 className="font-playfair text-2xl font-bold text-foreground">Kendi Beauty Lounge & Wellness</h1>
                <p className="font-poppins text-sm text-muted-foreground">Client Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="font-poppins" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

  {/* Site hero — reuse homepage hero so logged-in clients still see the promotional hero */}
  <Hero ctaTo="/book-appointment" ctaText="Book Appointment" />

  <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">
            Welcome back, Angela!
          </h1>
          <p className="font-poppins text-muted-foreground">
            Here's your wellness journey overview
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-elegant hover:shadow-gold hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-poppins text-sm text-muted-foreground">Upcoming Appointments</p>
                  <p className="font-playfair text-3xl font-bold text-foreground">2</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-gold hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-poppins text-sm text-muted-foreground">Active Prescriptions</p>
                  <p className="font-playfair text-3xl font-bold text-foreground">1</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-gradient-gold flex items-center justify-center">
                  <Pill className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-gold hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-poppins text-sm text-muted-foreground">Loyalty Points</p>
                  <p className="font-playfair text-3xl font-bold text-foreground">150</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                  <Heart className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-elegant sticky top-8 bg-gradient-soft-pink rounded-xl">
              <CardContent className="pt-8 px-6">
                <nav className="space-y-3">
                  <Button
                    variant={activeTab === "appointments" ? "default" : "ghost"}
                    className={`w-full justify-start font-poppins transition-all hover:bg-gradient-rose/20 hover:text-foreground hover:scale-105 hover:shadow-lg ${activeTab === "appointments" ? "bg-gradient-rose" : ""}`}
                    onClick={() => setActiveTab("appointments")}
                  >
                    <Calendar className="h-4 w-4 mr-3" />
                    My Appointments
                  </Button>
                  <Button
                    variant={activeTab === "prescriptions" ? "default" : "ghost"}
                    className={`w-full justify-start font-poppins transition-all hover:bg-gradient-rose/20 hover:text-foreground hover:scale-105 hover:shadow-lg ${activeTab === "prescriptions" ? "bg-gradient-rose" : ""}`}
                    onClick={() => setActiveTab("prescriptions")}
                  >
                    <FileText className="h-4 w-4 mr-3" />
                    Prescriptions
                  </Button>
                  <Button
                    variant={activeTab === "profile" ? "default" : "ghost"}
                    className={`w-full justify-start font-poppins transition-all hover:bg-gradient-rose/20 hover:text-foreground hover:scale-105 hover:shadow-lg ${activeTab === "profile" ? "bg-gradient-rose" : ""}`}
                    onClick={() => setActiveTab("profile")}
                  >
                    <User className="h-4 w-4 mr-3" />
                    My Profile
                  </Button>
                </nav>

                <div className="mt-8 pt-6 border-t border-border/50">
                  <Link to="/book-appointment">
                    <Button className="w-full font-poppins bg-gradient-rose shadow-elegant transition-all hover:scale-105">
                      Book New Appointment
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Wellness Tip Section */}
            <Card className="shadow-elegant mb-6 bg-gradient-soft-pink border-0">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center">
                    <Flower className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold text-foreground">Daily Wellness Tip</h3>
                    <p className="font-poppins text-muted-foreground">
                      Stay hydrated! Drink at least 8 glasses of water today to keep your skin glowing and your body energized.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Appointments Tab */}
            {activeTab === "appointments" && (
              <div className="space-y-6">
                <Card className="shadow-elegant">
                  <CardHeader>
                    <CardTitle className="font-playfair">Upcoming Appointments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingAppointments.map((apt) => (
                        <div key={apt.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/30 hover:shadow-md transition-all duration-300 cursor-pointer">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4">
                              <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center">
                                <Calendar className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <p className="font-poppins font-medium text-foreground">{apt.service}</p>
                                <div className="flex items-center space-x-4 mt-1">
                                  <div className="flex items-center text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4 mr-1" />
                                    {apt.date} at {apt.time}
                                  </div>
                                  <div className="flex items-center text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    {apt.branch}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right space-y-2">
                            <span className={`inline-block px-3 py-1 text-sm rounded-full font-poppins ${
                              apt.status === "Confirmed"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}>
                              {apt.status}
                            </span>
                            <div>
                              <Button
                                variant="outline"
                                size="sm"
                                className="font-poppins hover:bg-red-50 hover:border-red-200 transition-colors"
                                onClick={() => cancelAppointment(apt.id)}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant">
                  <CardHeader>
                    <CardTitle className="font-playfair">Appointment History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pastAppointments.map((apt) => (
                        <div key={apt.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                          <div className="flex-1">
                            <p className="font-poppins font-medium text-foreground">{apt.service}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-muted-foreground">{apt.date}</span>
                              <span className="text-sm text-muted-foreground">{apt.branch}</span>
                              <span className="flex items-center text-sm text-yellow-600">
                                ★ {apt.rating}
                              </span>
                            </div>
                          </div>
                          <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full font-poppins">
                            {apt.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Prescriptions Tab */}
            {activeTab === "prescriptions" && (
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="font-playfair">My Prescriptions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {prescriptions.map((prescription) => (
                      <div key={prescription.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="font-poppins font-medium text-foreground">
                              Prescription from {prescription.doctor}
                            </p>
                            <p className="font-poppins text-sm text-muted-foreground">
                              Issued: {prescription.date}
                            </p>
                          </div>
                          <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full font-poppins">
                            {prescription.status}
                          </span>
                        </div>
                        <div>
                          <p className="font-poppins text-sm font-medium text-foreground mb-2">Prescribed Items:</p>
                          <ul className="list-disc list-inside space-y-1">
                            {prescription.items.map((item, index) => (
                              <li key={index} className="font-poppins text-sm text-muted-foreground">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="font-playfair">My Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-20 w-20 rounded-full bg-gradient-rose flex items-center justify-center">
                        <span className="text-2xl text-white font-playfair">AC</span>
                      </div>
                      <div>
                        <h3 className="font-playfair text-2xl font-semibold text-foreground">Angela Cruz</h3>
                        <p className="font-poppins text-muted-foreground">Member since 2024</p>
                        <div className="mt-2">
                          <p className="font-poppins text-sm text-muted-foreground mb-1">Loyalty Points Progress</p>
                          <Progress value={75} className="w-full" />
                          <p className="font-poppins text-xs text-muted-foreground mt-1">150 / 200 points to next reward</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-playfair text-lg font-semibold text-foreground mb-4">Contact Information</h4>
                        <div className="space-y-3 font-poppins">
                          <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="text-foreground">angela@example.com</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Phone</p>
                            <p className="text-foreground">+63 912 345 6789</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Preferred Branch</p>
                            <p className="text-foreground">Baliuag Branch</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-playfair text-lg font-semibold text-foreground mb-4">Wellness Preferences</h4>
                        <div className="space-y-3 font-poppins">
                          <div>
                            <p className="text-sm text-muted-foreground">Allergies</p>
                            <p className="text-foreground">None reported</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Medical Conditions</p>
                            <p className="text-foreground">None reported</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Preferred Services</p>
                            <p className="text-foreground">Facial Treatments, IV Therapy</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <Button className="font-poppins bg-gradient-rose transition-all hover:scale-105">
                        Edit Profile
                      </Button>
                      <Button variant="outline" className="font-poppins transition-all hover:bg-secondary">
                        Change Password
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}