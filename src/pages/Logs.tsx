import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import jsPDF from "jspdf";

interface LogEntry {
  id: string;
  timestamp: string;
  event: string;
  ip: string;
  location: string;
  status: "success" | "warning" | "error";
  details: string;
}

const Logs = () => {
  const [logs] = useState<LogEntry[]>([
    {
      id: "1",
      timestamp: "2025-01-15 14:32:15",
      event: "VPN Connected",
      ip: "185.23.45.12",
      location: "Singapore",
      status: "success",
      details: "WireGuard protocol, AES-256 encryption established",
    },
    {
      id: "2",
      timestamp: "2025-01-15 14:28:03",
      event: "IP Rotation",
      ip: "192.45.67.89",
      location: "Japan",
      status: "success",
      details: "Automatic IP rotation completed successfully",
    },
    {
      id: "3",
      timestamp: "2025-01-15 14:15:42",
      event: "DNS Leak Blocked",
      ip: "203.45.67.89",
      location: "Local",
      status: "warning",
      details: "Potential DNS leak detected and blocked",
    },
    {
      id: "4",
      timestamp: "2025-01-15 13:58:21",
      event: "2FA Verification",
      ip: "185.23.45.12",
      location: "Singapore",
      status: "success",
      details: "Two-factor authentication completed",
    },
    {
      id: "5",
      timestamp: "2025-01-15 13:45:10",
      event: "Threat Detected",
      ip: "Unknown",
      location: "Russia",
      status: "error",
      details: "Suspicious connection attempt blocked by firewall",
    },
  ]);

  const downloadLogs = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text("VPN Connection Logs", 20, 20);
    
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.text(`Total Entries: ${logs.length}`, 20, 37);
    
    let yPosition = 50;
    logs.forEach((log, index) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(12);
      doc.text(`${index + 1}. ${log.event}`, 20, yPosition);
      doc.setFontSize(9);
      doc.text(`Time: ${log.timestamp}`, 25, yPosition + 6);
      doc.text(`IP: ${log.ip} | Location: ${log.location}`, 25, yPosition + 12);
      doc.text(`Status: ${log.status.toUpperCase()}`, 25, yPosition + 18);
      doc.text(`Details: ${log.details}`, 25, yPosition + 24);
      
      yPosition += 35;
    });
    
    doc.save("vpn-connection-logs.pdf");
    toast.success("Logs Exported Successfully");
  };

  const getStatusColor = (status: LogEntry["status"]) => {
    switch (status) {
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      case "error":
        return "text-destructive";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Connection Logs & Reports</h1>
              <p className="text-muted-foreground">
                Detailed audit trail of all VPN activities and security events
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button onClick={downloadLogs} className="gap-2 bg-gradient-cyber">
                <Download className="w-4 h-4" />
                Export All Logs
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Total Events</p>
              <p className="text-3xl font-bold text-foreground">{logs.length}</p>
            </Card>
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
              <p className="text-3xl font-bold text-success">96.2%</p>
            </Card>
            <Card className="p-6 bg-card shadow-card">
              <p className="text-sm text-muted-foreground mb-1">Threats Blocked</p>
              <p className="text-3xl font-bold text-destructive">1</p>
            </Card>
          </div>

          {/* Logs Table */}
          <Card className="bg-card shadow-card overflow-hidden">
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-semibold">Activity Log</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 font-semibold text-sm">Timestamp</th>
                    <th className="text-left p-4 font-semibold text-sm">Event</th>
                    <th className="text-left p-4 font-semibold text-sm">IP Address</th>
                    <th className="text-left p-4 font-semibold text-sm">Location</th>
                    <th className="text-left p-4 font-semibold text-sm">Status</th>
                    <th className="text-left p-4 font-semibold text-sm">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="p-4 text-sm font-mono">{log.timestamp}</td>
                      <td className="p-4 text-sm font-semibold">{log.event}</td>
                      <td className="p-4 text-sm font-mono text-primary">{log.ip}</td>
                      <td className="p-4 text-sm">{log.location}</td>
                      <td className="p-4">
                        <span className={`text-sm font-semibold uppercase ${getStatusColor(log.status)}`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Zero Trust Audit */}
          <Card className="p-6 mt-6 bg-gradient-glow border-primary/20">
            <h3 className="text-xl font-semibold mb-4">Zero Trust Verification</h3>
            <p className="text-muted-foreground mb-4">
              All connections are continuously verified and monitored. Never trust, always verify.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Certificate-based authentication active</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">SHA-512 hash verification enabled</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">TLS 1.3 mutual authentication</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Continuous session monitoring</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Logs;
