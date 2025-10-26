import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin, Lock } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Password changed successfully!");
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">Profile Settings</h1>
          <p className="font-poppins text-muted-foreground">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="shadow-elegant">
            <CardContent className="pt-6">
              <div className="text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarFallback className="bg-gradient-rose text-white text-2xl font-playfair">
                    MD
                  </AvatarFallback>
                </Avatar>
                <h2 className="font-playfair text-2xl font-bold text-foreground mb-1">
                  Dr. M. Dela Cruz
                </h2>
                <p className="font-poppins text-sm text-muted-foreground mb-4">
                  Aesthetician / Doctor
                </p>
                <Button variant="outline" className="w-full font-poppins">
                  Upload Photo
                </Button>
              </div>

              <div className="mt-6 space-y-3 border-t border-border pt-6">
                <div className="flex items-center text-sm">
                  <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-poppins text-muted-foreground">dr.delacruz@kendiwellness.com</span>
                </div>
                <div className="flex items-center text-sm">
                  <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-poppins text-muted-foreground">+63 912 345 6789</span>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-poppins text-muted-foreground">Baliuag, Bulacan</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Edit Profile Form */}
          <Card className="lg:col-span-2 shadow-elegant">
            <CardHeader>
              <CardTitle className="font-playfair">Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="font-poppins">First Name</Label>
                    <Input id="firstName" defaultValue="Maria" className="font-poppins" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="font-poppins">Last Name</Label>
                    <Input id="lastName" defaultValue="Dela Cruz" className="font-poppins" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-poppins">Email Address</Label>
                  <Input id="email" type="email" defaultValue="dr.delacruz@kendiwellness.com" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-poppins">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue="+63 912 345 6789" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role" className="font-poppins">Role</Label>
                  <Input id="role" defaultValue="Aesthetician / Doctor" disabled className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="license" className="font-poppins">License Number</Label>
                  <Input id="license" defaultValue="12345678" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="font-poppins">Address</Label>
                  <Input id="address" defaultValue="Baliuag, Bulacan" className="font-poppins" />
                </div>

                <Button type="submit" className="font-poppins bg-gradient-rose">
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Change Password */}
          <Card className="lg:col-span-3 shadow-elegant">
            <CardHeader>
              <CardTitle className="font-playfair flex items-center">
                <Lock className="mr-2 h-5 w-5" />
                Change Password
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4 max-w-xl">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="font-poppins">Current Password</Label>
                  <Input id="currentPassword" type="password" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="font-poppins">New Password</Label>
                  <Input id="newPassword" type="password" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="font-poppins">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" className="font-poppins" />
                </div>

                <Button type="submit" variant="outline" className="font-poppins">
                  Update Password
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
