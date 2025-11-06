import { Link } from "react-router-dom";
import { Shield, Lock, Globe, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const Home = () => {
  const features = [
    {
      icon: Lock,
      title: "Military-Grade Encryption",
      description: "AES-256-GCM encryption with SHA-512 authentication ensures your data remains completely secure.",
    },
    {
      icon: Shield,
      title: "Zero Trust Architecture",
      description: "Never trust, always verify. Every connection is authenticated and encrypted end-to-end.",
    },
    {
      icon: Globe,
      title: "Global Server Network",
      description: "Connect to servers worldwide with automatic IP rotation and geo-location masking.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "WireGuard protocol ensures maximum speed without compromising security.",
    },
  ];

  const securityFeatures = [
    "AES-256-GCM Encryption",
    "SHA-512 Authentication",
    "TLS 1.3 Protocol",
    "DNS Leak Protection",
    "Kill Switch Technology",
    "Certificate-Based Verification",
    "Real-time Threat Detection",
    "Automatic IP Rotation",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center animate-slide-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Enterprise-Grade Security</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
              Secure Your Digital Life
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Professional VPN solution with military-grade encryption, zero-trust architecture, 
              and comprehensive threat protection. Your privacy is our priority.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 bg-gradient-cyber text-lg px-8">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/security">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Security Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-gradient-dark">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose Network Major Project?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 bg-card shadow-card hover:shadow-glow transition-all">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Enterprise-Level Security
              </h2>
              <p className="text-muted-foreground mb-8">
                Our VPN implements the most advanced security protocols and encryption standards 
                used by governments and Fortune 500 companies. Your data is protected by multiple 
                layers of security at all times.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {securityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <Card className="p-8 bg-gradient-glow border-primary/20">
              <h3 className="text-2xl font-bold mb-4">Security Highlights</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-card/50">
                  <div className="text-4xl font-bold text-primary mb-1">256-bit</div>
                  <div className="text-sm text-muted-foreground">Encryption Strength</div>
                </div>
                <div className="p-4 rounded-lg bg-card/50">
                  <div className="text-4xl font-bold text-secondary mb-1">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
                </div>
                <div className="p-4 rounded-lg bg-card/50">
                  <div className="text-4xl font-bold text-success mb-1">Zero</div>
                  <div className="text-sm text-muted-foreground">Logs Policy</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-dark">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Secure Your Connection?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of users protecting their digital privacy with Network Major Project
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="gap-2 bg-gradient-cyber text-lg px-8">
              Start Using VPN Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
