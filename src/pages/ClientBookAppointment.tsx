import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

const AVAILABLE_TIMES = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "02:00 PM", "03:00 PM", "04:00 PM"
];

const SERVICES = [
  {
    id: "facial",
    name: "Facial Rejuvenation",
    duration: "60 mins",
    price: "₱2,500"
  },
  {
    id: "slimming",
    name: "Slimming Treatment",
    duration: "45 mins",
    price: "₱3,000"
  },
  {
    id: "gluta",
    name: "Gluta Drip Therapy",
    duration: "30 mins",
    price: "₱1,800"
  }
];

const BRANCHES = [
  { id: "baliuag", name: "Baliuag Branch" },
  { id: "malolos", name: "Malolos Branch" }
];

export default function ClientBookAppointment() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>();
  const [service, setService] = useState<string>();
  const [branch, setBranch] = useState<string>();
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time || !service || !branch) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Mock appointment creation
    toast.success("Appointment booked successfully!");
    navigate("/client-dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-elegant">
              <CardHeader className="text-center">
                <CardTitle className="font-playfair text-3xl">Book an Appointment</CardTitle>
                <CardDescription className="font-poppins">
                  Schedule your wellness journey with us
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="service" className="font-poppins">Service</Label>
                    <Select value={service} onValueChange={setService}>
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((svc) => (
                          <SelectItem key={svc.id} value={svc.id}>
                            <div className="flex justify-between items-center w-full">
                              <span>{svc.name}</span>
                              <span className="text-sm text-muted-foreground">
                                {svc.duration} • {svc.price}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Branch Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="branch" className="font-poppins">Branch</Label>
                    <Select value={branch} onValueChange={setBranch}>
                      <SelectTrigger id="branch">
                        <SelectValue placeholder="Select a branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {BRANCHES.map((br) => (
                          <SelectItem key={br.id} value={br.id}>
                            {br.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Selection */}
                  <div className="space-y-2">
                    <Label className="font-poppins">Date</Label>
                    <Card>
                      <CardContent className="p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          className="rounded-md"
                          disabled={(date) => {
                            const now = new Date();
                            return date < now || date.getDay() === 0; // Disable past dates and Sundays
                          }}
                        />
                      </CardContent>
                    </Card>
                  </div>

                  {/* Time Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="time" className="font-poppins">Available Time Slots</Label>
                    <Select value={time} onValueChange={setTime}>
                      <SelectTrigger id="time">
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {AVAILABLE_TIMES.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="font-poppins">Additional Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any specific concerns or requests..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="font-poppins"
                    />
                  </div>

                  {/* Summary Card */}
                  {service && date && time && branch && (
                    <Card className="bg-secondary/20">
                      <CardContent className="pt-6">
                        <h3 className="font-playfair text-lg font-semibold mb-4">Booking Summary</h3>
                        <dl className="space-y-2 font-poppins">
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Service:</dt>
                            <dd>{SERVICES.find(s => s.id === service)?.name}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Branch:</dt>
                            <dd>{BRANCHES.find(b => b.id === branch)?.name}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Date & Time:</dt>
                            <dd>
                              {date?.toLocaleDateString()} at {time}
                            </dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Duration:</dt>
                            <dd>{SERVICES.find(s => s.id === service)?.duration}</dd>
                          </div>
                          <div className="flex justify-between font-semibold">
                            <dt>Price:</dt>
                            <dd>{SERVICES.find(s => s.id === service)?.price}</dd>
                          </div>
                        </dl>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 font-poppins"
                      onClick={() => navigate("/client-dashboard")}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 font-poppins bg-gradient-rose shadow-elegant"
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}