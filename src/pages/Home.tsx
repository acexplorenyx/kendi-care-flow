import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Calendar, Users, FileText, Sparkles, Heart, Shield } from "lucide-react";
import Hero from "@/components/Hero";

export default function Home() {
  const features = [
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Effortless appointment booking with real-time availability"
    },
    {
      icon: Users,
      title: "Patient Records",
      description: "Comprehensive digital health records management"
    },
    {
      icon: FileText,
      title: "E-Prescriptions",
      description: "Digital prescription tracking and management"
    },
    {
      icon: Sparkles,
      title: "Premium Services",
      description: "Luxury treatments for beauty and wellness"
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Tailored treatments for your unique needs"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data protected with industry standards"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <Hero ctaTo="/register" ctaText="Book Appointment" />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-foreground mb-4">
              Why Choose Kendi?
            </h2>
            <p className="font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with personalized care to provide the best wellness experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-elegant transition-shadow">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-full bg-gradient-rose flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-poppins text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-foreground mb-4">
              Our Signature Services
            </h2>
            <p className="font-poppins text-lg text-muted-foreground">
              Luxurious treatments tailored to enhance your natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Facial Rejuvenation", description: "Deep cleansing and anti-aging treatments" },
              { name: "Slimming Treatments", description: "Body contouring and weight management" },
              { name: "Gluta Drip Therapy", description: "IV infusion for radiant skin" }
            ].map((service, index) => (
              <Card key={index} className="border-border hover:shadow-elegant transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="font-playfair text-2xl font-semibold text-foreground mb-3">
                    {service.name}
                  </h3>
                  <p className="font-poppins text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <Link to="/services">
                    <Button variant="outline" className="w-full font-poppins">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-rose">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl font-bold text-primary-foreground mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="font-poppins text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust Kendi Beauty Lounge & Wellness
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="font-poppins text-lg shadow-gold">
              Schedule Your Appointment
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
