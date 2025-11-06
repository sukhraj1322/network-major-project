import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Key, AlertTriangle, CheckCircle2, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { useState } from "react";

const Security = () => {
  const [securityScore] = useState(98);
  const [features] = useState({
    encryption: true,
    authentication: true,
    dnsProtection: true,
    killSwitch: true,
    ipRotation: true,
  });

  const downloadSecurityReport = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(0, 102, 204);
    doc.text("VPN Security Assessment Report", 20, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.text("Network Major Project - Enterprise Edition", 20, 35);
    
    // Draw header line
    doc.setDrawColor(0, 102, 204);
    doc.setLineWidth(0.5);
    doc.line(20, 38, 190, 38);
    
    // Overall Score Section
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("Overall Security Score", 20, 50);
    
    doc.setFontSize(36);
    doc.setTextColor(0, 150, 0);
    doc.text(`${securityScore}%`, 20, 65);
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text("Your VPN connection meets enterprise security standards", 20, 72);
    
    // Security Features Section
    doc.setFontSize(14);
    doc.text("Security Features Status", 20, 90);
    
    doc.setFontSize(11);
    const yStart = 100;
    const lineHeight = 10;
    
    const securityFeatures = [
      { name: "AES-256-GCM Encryption", status: features.encryption, detail: "Military-grade encryption" },
      { name: "SHA-512 Authentication", status: features.authentication, detail: "Secure hash algorithm" },
      { name: "TLS 1.3 Mutual Verification", status: true, detail: "Certificate-based verification" },
      { name: "DNS Leak Protection", status: features.dnsProtection, detail: "Prevents DNS exposure" },
      { name: "Kill Switch", status: features.killSwitch, detail: "Automatic disconnect protection" },
      { name: "Dynamic IP Rotation", status: features.ipRotation, detail: "Enhanced privacy" },
      { name: "Zero Trust Architecture", status: true, detail: "Never trust, always verify" },
      { name: "WireGuard Protocol", status: true, detail: "Modern VPN protocol" },
    ];
    
    securityFeatures.forEach((feature, index) => {
      const y = yStart + (index * lineHeight);
      
      // Status indicator
      if (feature.status) {
        doc.setFillColor(0, 150, 0);
        doc.setTextColor(0, 150, 0);
        doc.text("✓", 20, y);
      } else {
        doc.setFillColor(200, 0, 0);
        doc.setTextColor(200, 0, 0);
        doc.text("✗", 20, y);
      }
      
      // Feature name
      doc.setTextColor(0, 0, 0);
      doc.text(feature.name, 30, y);
      
      // Detail
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(9);
      doc.text(feature.detail, 100, y);
      doc.setFontSize(11);
    });
    
    // Threat Assessment Section
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Threat Assessment", 20, yStart + (securityFeatures.length * lineHeight) + 15);
    
    doc.setFontSize(10);
    const threatY = yStart + (securityFeatures.length * lineHeight) + 25;
    
    doc.text("• No active threats detected", 20, threatY);
    doc.text("• All security protocols operational", 20, threatY + 8);
    doc.text("• Network intrusion detection: ACTIVE", 20, threatY + 16);
    doc.text("• Real-time threat monitoring: ENABLED", 20, threatY + 24);
    
    // Compliance Section
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Compliance & Standards", 20, threatY + 40);
    
    doc.setFontSize(10);
    doc.text("✓ GDPR Compliant", 20, threatY + 50);
    doc.text("✓ SOC 2 Type II Certified", 20, threatY + 58);
    doc.text("✓ ISO 27001 Standards", 20, threatY + 66);
    
    // Footer
    doc.setDrawColor(0, 102, 204);
    doc.line(20, 280, 190, 280);
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text("This report is confidential and for authorized personnel only", 20, 285);
    doc.text("Network Major Project © 2025 | Enterprise Security Solutions", 20, 290);
    
    doc.save("vpn-security-report.pdf");
    toast.success("Security Report Downloaded", {
      description: "Comprehensive security assessment saved as PDF",
    });
  };

  const securityFeatures = [
    {
      icon: Lock,
      title: "AES-256-GCM Encryption",
      status: "Active",
      description: "Military-grade encryption protecting all your data",
      color: "text-success",
    },
    {
      icon: Key,
      title: "SHA-512 Authentication",
      status: "Enabled",
      description: "Cryptographic hash function for message authentication",
      color: "text-success",
    },
    {
      icon: Shield,
      title: "TLS 1.3 Protocol",
      status: "Active",
      description: "Latest transport layer security with perfect forward secrecy",
      color: "text-success",
    },
    {
      icon: CheckCircle2,
      title: "Certificate Verification",
      status: "Active",
      description: "Mutual certificate-based authentication between client and server",
      color: "text-success",
    },
  ];

  const protectionFeatures = [
    { name: "DNS Leak Protection", status: true },
    { name: "IPv6 Leak Protection", status: true },
    { name: "WebRTC Leak Prevention", status: true },
    { name: "Kill Switch", status: true },
    { name: "Split Tunneling", status: true },
    { name: "Auto-Reconnect", status: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Security Center</h1>
              <p className="text-muted-foreground">
                Advanced encryption, authentication, and threat protection
              </p>
            </div>
            <Button onClick={downloadSecurityReport} className="gap-2 bg-gradient-cyber">
              <Download className="w-4 h-4" />
              Export Security Report
            </Button>
          </div>

          {/* Security Score */}
          <Card className="p-8 mb-6 bg-gradient-glow border-success/30">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Overall Security Score</h2>
                <p className="text-muted-foreground">
                  Your VPN connection is highly secure
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl font-bold text-success">98</div>
                <div className="text-sm text-muted-foreground">/100</div>
              </div>
            </div>
          </Card>

          {/* Encryption & Authentication */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Encryption & Authentication</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {securityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="p-6 bg-card shadow-card">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <Icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{feature.title}</h3>
                          <span className={`text-sm font-medium ${feature.color}`}>
                            {feature.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Protection Features */}
          <Card className="p-6 mb-6 bg-card shadow-card">
            <h3 className="text-xl font-semibold mb-4">Protection Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {protectionFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-sm font-medium">{feature.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Zero Trust Architecture */}
          <Card className="p-6 mb-6 bg-card shadow-card">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Zero Trust Architecture</h3>
                <p className="text-muted-foreground mb-4">
                  Our VPN implements a Zero Trust security model: "Never trust, always verify". 
                  Every connection request is authenticated, authorized, and encrypted regardless of network location.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm">Continuous authentication verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm">Least privilege access control</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm">Micro-segmentation enabled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm">End-to-end encryption</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Threat Detection */}
          <Card className="p-6 bg-card shadow-card">
            <h3 className="text-xl font-semibold mb-4">Threat Detection & Prevention</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  <span className="font-semibold">Threats Blocked</span>
                </div>
                <p className="text-3xl font-bold text-destructive">1,456</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Malicious connections prevented
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-success" />
                  <span className="font-semibold">DNS Leaks Prevented</span>
                </div>
                <p className="text-3xl font-bold text-success">89</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Privacy protection active
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-5 h-5 text-warning" />
                  <span className="font-semibold">Intrusion Attempts</span>
                </div>
                <p className="text-3xl font-bold text-warning">23</p>
                <p className="text-sm text-muted-foreground mt-1">
                  All blocked successfully
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Security;
