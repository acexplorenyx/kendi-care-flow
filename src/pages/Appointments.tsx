import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, Plus, Search, Filter } from "lucide-react";
import { toast } from "sonner";

export default function Appointments() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const appointments = [
    {
      id: "APT-001",
      patient: "Angela Cruz",
      date: "Oct 28, 2025",
      time: "10:00 AM",
      service: "Facial Rejuvenation",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Confirmed"
    },
    {
      id: "APT-002",
      patient: "Maria Santos",
      date: "Oct 28, 2025",
      time: "11:30 AM",
      service: "Gluta Drip",
      aesthetician: "Dr. J. Reyes",
      status: "Confirmed"
    },
    {
      id: "APT-003",
      patient: "John Reyes",
      date: "Oct 28, 2025",
      time: "2:00 PM",
      service: "Slimming Treatment",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Pending"
    },
    {
      id: "APT-004",
      patient: "Sofia Garcia",
      date: "Oct 29, 2025",
      time: "9:00 AM",
      service: "Body Contouring",
      aesthetician: "Dr. A. Santos",
      status: "Confirmed"
    },
    {
      id: "APT-005",
      patient: "Luis Hernandez",
      date: "Oct 29, 2025",
      time: "1:00 PM",
      service: "Facial Treatment",
      aesthetician: "Dr. M. Dela Cruz",
      status: "Completed"
    }
  ];

  const handleNewAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Appointment created successfully!");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Completed":
        return "bg-blue-100 text-blue-700";
      case "Canceled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">Appointments</h1>
            <p className="font-poppins text-muted-foreground">Manage your clinic appointments</p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="font-poppins bg-gradient-rose shadow-elegant">
                <Plus className="mr-2 h-4 w-4" />
                New Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-playfair text-2xl">Create Appointment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleNewAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patient" className="font-poppins">Patient Name</Label>
                  <Input id="patient" placeholder="Select or enter patient name" className="font-poppins" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="font-poppins">Date</Label>
                    <Input id="date" type="date" className="font-poppins" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="font-poppins">Time</Label>
                    <Input id="time" type="time" className="font-poppins" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service" className="font-poppins">Service Type</Label>
                  <Select>
                    <SelectTrigger id="service">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facial">Facial Rejuvenation</SelectItem>
                      <SelectItem value="slimming">Slimming Treatment</SelectItem>
                      <SelectItem value="drip">Gluta Drip</SelectItem>
                      <SelectItem value="contouring">Body Contouring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="aesthetician" className="font-poppins">Assigned Aesthetician</Label>
                  <Select>
                    <SelectTrigger id="aesthetician">
                      <SelectValue placeholder="Select aesthetician" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dela-cruz">Dr. M. Dela Cruz</SelectItem>
                      <SelectItem value="reyes">Dr. J. Reyes</SelectItem>
                      <SelectItem value="santos">Dr. A. Santos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full font-poppins bg-gradient-rose">
                  Create Appointment
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search appointments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 font-poppins"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="canceled">Canceled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="grid grid-cols-1 gap-4">
          {appointments.map((apt) => (
            <Card key={apt.id} className="shadow-elegant hover:shadow-gold transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-playfair text-xl font-semibold text-foreground">{apt.patient}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-poppins font-medium ${getStatusColor(apt.status)}`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="font-poppins text-sm text-muted-foreground mb-1">{apt.service}</p>
                    <p className="font-poppins text-sm text-muted-foreground">Aesthetician: {apt.aesthetician}</p>
                  </div>

                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="font-poppins text-sm">{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="font-poppins text-sm">{apt.time}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="font-poppins">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="font-poppins">
                      Reschedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
