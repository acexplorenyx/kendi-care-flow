import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your inquiry! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-playfair text-5xl font-bold text-foreground mb-6">
              Get In Touch
            </h1>
            <p className="font-poppins text-xl text-muted-foreground max-w-3xl mx-auto">
              We'd love to hear from you. Reach out to us for appointments, inquiries, or just to say hello!
            </p>
          </div>
        </section>

        {/* Contact Information & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="font-playfair text-3xl font-bold text-foreground mb-6">
                    Contact Information
                  </h2>
                  <p className="font-poppins text-muted-foreground mb-8">
                    Visit us at our clinics or reach out through any of our contact channels
                  </p>
                </div>

                <Card className="shadow-elegant">
                  <CardContent className="pt-6 space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">Locations</h3>
                        <p className="font-poppins text-sm text-muted-foreground mb-2">
                          <strong>Baliuag Branch:</strong><br />
                          123 Main Street, Baliuag, Bulacan 3006
                        </p>
                        <p className="font-poppins text-sm text-muted-foreground">
                          <strong>Malolos Branch:</strong><br />
                          456 City Center, Malolos, Bulacan 3000
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-gold flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">Phone</h3>
                        <p className="font-poppins text-sm text-muted-foreground">
                          Baliuag: +63 123 456 7890<br />
                          Malolos: +63 123 456 7891
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">Email</h3>
                        <p className="font-poppins text-sm text-muted-foreground">
                          info@kendiwellness.com<br />
                          appointments@kendiwellness.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">Business Hours</h3>
                        <p className="font-poppins text-sm text-muted-foreground">
                          Monday - Saturday: 9:00 AM - 7:00 PM<br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card className="shadow-elegant">
                  <CardContent className="pt-6">
                    <h3 className="font-playfair text-lg font-semibold text-foreground mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center hover:shadow-elegant transition-shadow"
                      >
                        <Facebook className="h-6 w-6 text-white" />
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-gradient-gold flex items-center justify-center hover:shadow-elegant transition-shadow"
                      >
                        <Instagram className="h-6 w-6 text-white" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card className="shadow-elegant">
                <CardContent className="pt-6">
                  <h2 className="font-playfair text-3xl font-bold text-foreground mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-poppins">Full Name</Label>
                      <Input id="name" placeholder="Your name" required className="font-poppins" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-poppins">Email Address</Label>
                      <Input id="email" type="email" placeholder="your@email.com" required className="font-poppins" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-poppins">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+63 XXX XXX XXXX" className="font-poppins" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-poppins">Subject</Label>
                      <Input id="subject" placeholder="What is this about?" required className="font-poppins" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="font-poppins">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                        required
                        className="font-poppins"
                      />
                    </div>

                    <Button type="submit" className="w-full font-poppins bg-gradient-rose shadow-elegant">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-4xl font-bold text-foreground mb-4">
                Visit Our Clinics
              </h2>
              <p className="font-poppins text-lg text-muted-foreground">
                Find us at our convenient locations in Bulacan
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="shadow-elegant">
                <CardContent className="pt-6">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="font-poppins text-sm text-muted-foreground">Map placeholder</p>
                      <p className="font-poppins text-xs text-muted-foreground">Baliuag Branch</p>
                    </div>
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">Baliuag Branch</h3>
                  <p className="font-poppins text-sm text-muted-foreground">
                    123 Main Street, Baliuag, Bulacan 3006
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="pt-6">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="font-poppins text-sm text-muted-foreground">Map placeholder</p>
                      <p className="font-poppins text-xs text-muted-foreground">Malolos Branch</p>
                    </div>
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">Malolos Branch</h3>
                  <p className="font-poppins text-sm text-muted-foreground">
                    456 City Center, Malolos, Bulacan 3000
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
