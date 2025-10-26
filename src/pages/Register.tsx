import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types/auth";
import logo from "@/assets/kendi-logo.png";

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const { register: registerUser } = useAuth();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (Object.values(formData).some(val => !val)) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await registerUser({
        email: formData.email,
        password: formData.password,
        name: formData.fullName,
        role: role as UserRole,
        phone: formData.phone
      });

      if (role === "patient") {
        navigate("/client-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
      <Card className="w-full max-w-md shadow-elegant">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <img src={logo} alt="Kendi Logo" className="h-16 w-16" />
          </div>
          <CardTitle className="font-playfair text-3xl">Create Account</CardTitle>
          <CardDescription className="font-poppins">
            Join Kendi Beauty Lounge & Wellness
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role" className="font-poppins">Register As</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient">Patient/Customer</SelectItem>
                  <SelectItem value="staff">Staff (Doctor/Receptionist)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullName" className="font-poppins">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Angela Cruz"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="font-poppins"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="font-poppins">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="angela@example.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="font-poppins"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="font-poppins">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+63 123 456 7890"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="font-poppins"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-poppins">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="font-poppins"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="font-poppins">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleChange("confirmPassword", e.target.value)}
                className="font-poppins"
              />
            </div>

            <Button type="submit" className="w-full font-poppins bg-gradient-rose shadow-elegant">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm font-poppins">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary font-poppins">
              ← Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
