import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, FileText, Printer } from "lucide-react";
import { toast } from "sonner";

export default function Prescriptions() {
  const [searchQuery, setSearchQuery] = useState("");

  const prescriptions = [
    {
      id: "RX-001",
      patient: "Angela Cruz",
      medication: "Glutathione 1200mg IV",
      dosage: "Once weekly for 3 sessions",
      doctor: "Dr. M. Dela Cruz",
      dateIssued: "Oct 25, 2025",
      status: "Active"
    },
    {
      id: "RX-002",
      patient: "Maria Santos",
      medication: "Vitamin C 1000mg",
      dosage: "Once daily for 30 days",
      doctor: "Dr. J. Reyes",
      dateIssued: "Oct 27, 2025",
      status: "Active"
    },
    {
      id: "RX-003",
      patient: "Sofia Garcia",
      medication: "Collagen Supplement",
      dosage: "Twice daily with meals",
      doctor: "Dr. A. Santos",
      dateIssued: "Oct 22, 2025",
      status: "Completed"
    },
    {
      id: "RX-004",
      patient: "John Reyes",
      medication: "L-Carnitine Injectable",
      dosage: "Twice weekly for 4 weeks",
      doctor: "Dr. M. Dela Cruz",
      dateIssued: "Oct 20, 2025",
      status: "Active"
    }
  ];

  const handleAddPrescription = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Prescription created successfully!");
  };

  const handlePrintPrescription = (prescription: any) => {
    toast.success(`Printing prescription ${prescription.id}`);
  };

  const getStatusColor = (status: string) => {
    return status === "Active" 
      ? "bg-green-100 text-green-700" 
      : "bg-blue-100 text-blue-700";
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-playfair text-4xl font-bold text-foreground mb-2">E-Prescription Tracker</h1>
            <p className="font-poppins text-muted-foreground">Manage and track patient prescriptions</p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="font-poppins bg-gradient-rose shadow-elegant">
                <Plus className="mr-2 h-4 w-4" />
                Add Prescription
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-playfair text-2xl">Create Prescription</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddPrescription} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patient" className="font-poppins">Patient Name</Label>
                  <Input id="patient" placeholder="Select patient" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medication" className="font-poppins">Medication Name</Label>
                  <Input id="medication" placeholder="Enter medication" className="font-poppins" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dosage" className="font-poppins">Dosage & Instructions</Label>
                  <Textarea 
                    id="dosage" 
                    placeholder="e.g., Take 1 tablet twice daily after meals" 
                    className="font-poppins"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="remarks" className="font-poppins">Remarks (Optional)</Label>
                  <Textarea 
                    id="remarks" 
                    placeholder="Additional notes or warnings" 
                    className="font-poppins"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-poppins">Doctor's Name</Label>
                  <Input value="Dr. M. Dela Cruz" disabled className="font-poppins" />
                </div>

                <Button type="submit" className="w-full font-poppins bg-gradient-rose">
                  Create Prescription
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <Card className="mb-6 shadow-elegant">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search prescriptions by patient, medication, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 font-poppins"
              />
            </div>
          </CardContent>
        </Card>

        {/* Prescription Table */}
        <Card className="shadow-elegant">
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-poppins">Prescription ID</TableHead>
                  <TableHead className="font-poppins">Patient Name</TableHead>
                  <TableHead className="font-poppins">Medication</TableHead>
                  <TableHead className="font-poppins">Dosage</TableHead>
                  <TableHead className="font-poppins">Status</TableHead>
                  <TableHead className="font-poppins">Date Issued</TableHead>
                  <TableHead className="font-poppins">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptions.map((rx) => (
                  <TableRow key={rx.id}>
                    <TableCell className="font-poppins font-medium">{rx.id}</TableCell>
                    <TableCell className="font-poppins">{rx.patient}</TableCell>
                    <TableCell className="font-poppins">{rx.medication}</TableCell>
                    <TableCell className="font-poppins text-muted-foreground text-sm">{rx.dosage}</TableCell>
                    <TableCell>
                      <span className={`px-3 py-1 rounded-full text-xs font-poppins font-medium ${getStatusColor(rx.status)}`}>
                        {rx.status}
                      </span>
                    </TableCell>
                    <TableCell className="font-poppins text-muted-foreground">{rx.dateIssued}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="font-poppins"
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="font-poppins"
                          onClick={() => handlePrintPrescription(rx)}
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Sample Prescription Receipt */}
        <Card className="mt-6 shadow-elegant">
          <CardContent className="pt-6">
            <div className="border-2 border-dashed border-border p-6 rounded-lg bg-secondary/20">
              <div className="text-center mb-6">
                <h2 className="font-playfair text-2xl font-bold text-foreground mb-1">
                  Kendi Beauty Lounge & Wellness
                </h2>
                <p className="font-poppins text-sm text-muted-foreground">Baliuag & Malolos, Bulacan</p>
                <p className="font-poppins text-sm text-muted-foreground">Contact: +63 123 456 7890</p>
              </div>

              <div className="border-t border-b border-border py-4 mb-4">
                <h3 className="font-playfair text-lg font-semibold mb-3">Prescription</h3>
                <div className="grid grid-cols-2 gap-4 font-poppins text-sm">
                  <div>
                    <p className="text-muted-foreground">Patient:</p>
                    <p className="font-medium">Angela Cruz</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date:</p>
                    <p className="font-medium">October 25, 2025</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Prescription ID:</p>
                    <p className="font-medium">RX-001</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="font-poppins font-medium mb-2">Medication:</p>
                <p className="font-poppins">Glutathione 1200mg IV Drip</p>
                <p className="font-poppins text-sm text-muted-foreground mt-1">
                  Dosage: Administer once weekly for 3 consecutive sessions
                </p>
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-end">
                <div>
                  <p className="font-poppins text-sm text-muted-foreground">Prescribed by:</p>
                  <p className="font-playfair text-lg font-semibold">Dr. M. Dela Cruz</p>
                  <p className="font-poppins text-sm text-muted-foreground">License No: 12345678</p>
                </div>
                <div className="text-right">
                  <p className="font-poppins text-xs text-muted-foreground">
                    This prescription is valid for 30 days from issue date
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
