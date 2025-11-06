import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings as SettingsIcon, Shield, Bell, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import jsPDF from "jspdf";

const Settings = () => {
  const [autoConnect, setAutoConnect] = useState(true);
  const [killSwitch, setKillSwitch] = useState(true);
  const [dnsLeak, setDnsLeak] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const downloadSettings = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text("VPN Configuration Report", 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 35);
    
    doc.setFontSize(14);
    doc.text("Connection Settings", 20, 50);
    doc.setFontSize(10);
    doc.text(`Auto-Connect: ${autoConnect ? "Enabled" : "Disabled"}`, 25, 60);
    doc.text(`Kill Switch: ${killSwitch ? "Enabled" : "Disabled"}`, 25, 68);
    doc.text(`DNS Leak Protection: ${dnsLeak ? "Enabled" : "Disabled"}`, 25, 76);
    
    doc.setFontSize(14);
    doc.text("Protocol & Encryption", 20, 92);
    doc.setFontSize(10);
    doc.text("Protocol: WireGuard", 25, 102);
    doc.text("Encryption: AES-256-GCM", 25, 110);
    
    doc.setFontSize(14);
    doc.text("Notifications", 20, 126);
    doc.setFontSize(10);
    doc.text(`Security Alerts: ${notifications ? "Enabled" : "Disabled"}`, 25, 136);
    
    doc.save("vpn-configuration-report.pdf");
    toast.success("Configuration Exported");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-4xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Settings</h1>
              <p className="text-muted-foreground">
                Configure your VPN preferences and security options
              </p>
            </div>
            <Button onClick={downloadSettings} className="gap-2 bg-gradient-cyber">
              <Download className="w-4 h-4" />
              Export Config
            </Button>
          </div>

          {/* Connection Settings */}
          <Card className="p-6 mb-6 bg-card shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <SettingsIcon className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold">Connection Settings</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Auto-Connect on Startup</h3>
                  <p className="text-sm text-muted-foreground">
                    Automatically connect to VPN when application starts
                  </p>
                </div>
                <Switch checked={autoConnect} onCheckedChange={setAutoConnect} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Kill Switch</h3>
                  <p className="text-sm text-muted-foreground">
                    Block internet if VPN connection drops
                  </p>
                </div>
                <Switch checked={killSwitch} onCheckedChange={setKillSwitch} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">DNS Leak Protection</h3>
                  <p className="text-sm text-muted-foreground">
                    Prevent DNS queries from leaking outside VPN tunnel
                  </p>
                </div>
                <Switch checked={dnsLeak} onCheckedChange={setDnsLeak} />
              </div>
            </div>
          </Card>

          {/* Protocol & Encryption */}
          <Card className="p-6 mb-6 bg-card shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold">Protocol & Encryption</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold mb-2 block">VPN Protocol</label>
                <Select defaultValue="wireguard">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wireguard">WireGuard (Recommended)</SelectItem>
                    <SelectItem value="openvpn">OpenVPN</SelectItem>
                    <SelectItem value="ikev2">IKEv2/IPsec</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-semibold mb-2 block">Encryption Method</label>
                <Select defaultValue="aes256">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aes256">AES-256-GCM (Recommended)</SelectItem>
                    <SelectItem value="chacha20">ChaCha20-Poly1305</SelectItem>
                    <SelectItem value="aes128">AES-128-GCM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-semibold mb-2 block">Authentication</label>
                <Select defaultValue="sha512">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sha512">SHA-512 (Maximum Security)</SelectItem>
                    <SelectItem value="sha256">SHA-256</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="p-6 mb-6 bg-card shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold">Notifications</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Security Alerts</h3>
                  <p className="text-sm text-muted-foreground">
                    Get notified about security threats and anomalies
                  </p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>
            </div>
          </Card>

          {/* Advanced Settings */}
          <Card className="p-6 bg-gradient-glow border-primary/20">
            <h3 className="text-xl font-semibold mb-4">Advanced Security</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span className="text-sm">Zero Trust Architecture: Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span className="text-sm">Mutual TLS 1.3 Verification: Enabled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span className="text-sm">Perfect Forward Secrecy: Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span className="text-sm">Certificate Pinning: Enabled</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
