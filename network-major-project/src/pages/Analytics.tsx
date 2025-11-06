import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import jsPDF from "jspdf";

const Analytics = () => {
  const protocolData = [
    { name: "WireGuard", value: 65, color: "hsl(195 100% 50%)" },
    { name: "OpenVPN", value: 25, color: "hsl(180 80% 45%)" },
    { name: "IKEv2", value: 10, color: "hsl(142 76% 45%)" },
  ];

  const encryptionData = [
    { name: "AES-256", value: 80, color: "hsl(195 100% 50%)" },
    { name: "ChaCha20", value: 15, color: "hsl(180 80% 45%)" },
    { name: "AES-128", value: 5, color: "hsl(38 92% 50%)" },
  ];

  const bandwidthData = [
    { day: "Mon", upload: 2.1, download: 4.5 },
    { day: "Tue", upload: 3.2, download: 5.8 },
    { day: "Wed", upload: 1.8, download: 3.9 },
    { day: "Thu", upload: 4.1, download: 6.2 },
    { day: "Fri", upload: 3.5, download: 5.1 },
    { day: "Sat", upload: 2.8, download: 4.3 },
    { day: "Sun", upload: 2.2, download: 3.7 },
  ];

  const downloadAnalytics = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text("VPN Analytics Report", 20, 20);
    
    doc.setFontSize(14);
    doc.text("Protocol Usage Distribution", 20, 40);
    doc.setFontSize(10);
    protocolData.forEach((item, index) => {
      doc.text(`${item.name}: ${item.value}%`, 30, 50 + (index * 8));
    });
    
    doc.setFontSize(14);
    doc.text("Encryption Methods", 20, 85);
    doc.setFontSize(10);
    encryptionData.forEach((item, index) => {
      doc.text(`${item.name}: ${item.value}%`, 30, 95 + (index * 8));
    });
    
    doc.setFontSize(14);
    doc.text("Weekly Bandwidth Summary (GB)", 20, 130);
    doc.setFontSize(10);
    bandwidthData.forEach((item, index) => {
      doc.text(`${item.day}: ↑${item.upload} GB  ↓${item.download} GB`, 30, 140 + (index * 8));
    });
    
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 280);
    
    doc.save("vpn-analytics-report.pdf");
    toast.success("Analytics Report Downloaded");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
              <p className="text-muted-foreground">
                Comprehensive insights into your VPN usage and performance
              </p>
            </div>
            <Button onClick={downloadAnalytics} className="gap-2 bg-gradient-cyber">
              <Download className="w-4 h-4" />
              Export Analytics
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Total Sessions</p>
              <p className="text-3xl font-bold text-primary">1,247</p>
              <p className="text-xs text-success mt-1">↑ 12% from last month</p>
            </Card>
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Avg. Session Time</p>
              <p className="text-3xl font-bold text-secondary">3.5h</p>
              <p className="text-xs text-success mt-1">↑ 8% improvement</p>
            </Card>
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Data Transferred</p>
              <p className="text-3xl font-bold text-accent">156 GB</p>
              <p className="text-xs text-warning mt-1">↑ 23% increase</p>
            </Card>
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Security Score</p>
              <p className="text-3xl font-bold text-success">98/100</p>
              <p className="text-xs text-success mt-1">Excellent</p>
            </Card>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4">Protocol Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={protocolData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {protocolData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4">Encryption Methods</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={encryptionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {encryptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Bandwidth Chart */}
          <Card className="p-6 bg-card shadow-card">
            <h3 className="text-xl font-semibold mb-4">Weekly Bandwidth Usage</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bandwidthData}>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Legend />
                <Bar dataKey="upload" fill="hsl(195 100% 50%)" name="Upload (GB)" />
                <Bar dataKey="download" fill="hsl(180 80% 45%)" name="Download (GB)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Security Metrics */}
          <Card className="p-6 mt-6 bg-gradient-glow border-primary/20">
            <h3 className="text-xl font-semibold mb-4">Security Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Threats Blocked</p>
                <p className="text-3xl font-bold text-success">1,456</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">DNS Leaks Prevented</p>
                <p className="text-3xl font-bold text-success">89</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">IP Rotations</p>
                <p className="text-3xl font-bold text-primary">234</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
