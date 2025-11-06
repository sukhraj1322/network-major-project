import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Shield, Power, Globe, Lock, RefreshCw, Download, MapPin, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import jsPDF from "jspdf";
import Navbar from "@/components/Navbar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const locations = [
  { name: "Singapore", coords: [1.3521, 103.8198], ip: "185.23.45.12" },
  { name: "London", coords: [51.5074, -0.1278], ip: "194.45.23.78" },
  { name: "New York", coords: [40.7128, -74.0060], ip: "172.98.34.56" },
  { name: "Tokyo", coords: [35.6762, 139.6503], ip: "203.15.67.89" },
  { name: "Frankfurt", coords: [50.1109, 8.6821], ip: "159.89.12.34" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentIP, setCurrentIP] = useState("203.45.67.89");
  const [vpnIP, setVpnIP] = useState("185.23.45.12");
  const [location, setLocation] = useState("Singapore");
  const [dataUsed, setDataUsed] = useState("2.4 GB");
  const [showLocationDialog, setShowLocationDialog] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth");
        return;
      }
      setUser(user);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleConnect = async () => {
    if (!user) return;

    const newStatus = !isConnected;
    setIsConnected(newStatus);

    if (newStatus) {
      // Create VPN session in database
      await supabase.from("vpn_sessions").insert({
        user_id: user.id,
        real_ip: currentIP,
        vpn_ip: vpnIP,
        location: location,
        is_active: true,
      });

      await supabase.from("vpn_logs").insert({
        user_id: user.id,
        event_type: "CONNECT",
        description: "VPN connection established",
        ip_address: vpnIP,
        location: location,
      });
    } else {
      await supabase.from("vpn_logs").insert({
        user_id: user.id,
        event_type: "DISCONNECT",
        description: "VPN connection terminated",
        ip_address: currentIP,
        location: location,
      });
    }

    toast.success(newStatus ? "VPN Connected Successfully" : "VPN Disconnected", {
      description: newStatus ? "Your connection is now secured" : "Your real IP is now exposed",
    });
  };

  const handleIPRotation = async () => {
    const newIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    setVpnIP(newIP);

    if (user) {
      await supabase.from("vpn_logs").insert({
        user_id: user.id,
        event_type: "IP_ROTATION",
        description: "IP address rotated for enhanced privacy",
        ip_address: newIP,
        location: location,
      });
    }

    toast.success("IP Address Rotated", {
      description: `New IP: ${newIP}`,
    });
  };

  const handleLocationChange = (loc: typeof locations[0]) => {
    setSelectedLocation(loc);
    setShowLocationDialog(true);
  };

  const confirmLocationChange = async () => {
    setLocation(selectedLocation.name);
    setVpnIP(selectedLocation.ip);
    setShowLocationDialog(false);

    if (user) {
      await supabase.from("vpn_logs").insert({
        user_id: user.id,
        event_type: "LOCATION_CHANGE",
        description: `VPN location changed to ${selectedLocation.name}`,
        ip_address: selectedLocation.ip,
        location: selectedLocation.name,
      });
    }

    toast.success("Location Changed", {
      description: `Now connected through ${selectedLocation.name}`,
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
    toast.success("Logged out successfully");
  };

  const downloadConnectionReport = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text("VPN Connection Report", 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 35);
    doc.text(`Status: ${isConnected ? "Connected" : "Disconnected"}`, 20, 45);
    doc.text(`Real IP: ${currentIP}`, 20, 55);
    doc.text(`VPN IP: ${vpnIP}`, 20, 65);
    doc.text(`Location: ${location}`, 20, 75);
    doc.text(`Data Used: ${dataUsed}`, 20, 85);
    doc.text(`Encryption: AES-256-GCM`, 20, 95);
    doc.text(`Protocol: WireGuard`, 20, 105);
    
    doc.save("vpn-connection-report.pdf");
    toast.success("Report Downloaded", {
      description: "Connection report saved as PDF",
    });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">VPN Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor and control your secure connection
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={() => navigate("/settings")}>
                <User className="w-4 h-4" />
                Profile
              </Button>
              <Button variant="outline" className="gap-2" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Connection Status Card */}
          <Card className="p-8 mb-6 bg-gradient-dark shadow-card">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-full ${isConnected ? "bg-success/20 animate-pulse-glow" : "bg-muted"}`}>
                  <Shield className={`w-12 h-12 ${isConnected ? "text-success" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {isConnected ? "Connected" : "Disconnected"}
                  </h2>
                  <p className="text-muted-foreground">
                    {isConnected ? "Your connection is encrypted and secure" : "Click to establish secure connection"}
                  </p>
                </div>
              </div>
              
              <Button
                size="lg"
                onClick={handleConnect}
                className={`gap-2 ${
                  isConnected
                    ? "bg-destructive hover:bg-destructive/90"
                    : "bg-gradient-cyber hover:opacity-90"
                }`}
              >
                <Power className="w-5 h-5" />
                {isConnected ? "Disconnect" : "Connect"}
              </Button>
            </div>
          </Card>

          {/* Network Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="p-6 bg-card shadow-card">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Real IP</h3>
              </div>
              <p className="text-2xl font-mono">{currentIP}</p>
              <p className="text-xs text-muted-foreground mt-1">Your actual IP address</p>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold">VPN IP</h3>
              </div>
              <p className="text-2xl font-mono">{vpnIP}</p>
              <p className="text-xs text-muted-foreground mt-1">Masked IP address</p>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="w-5 h-5 text-accent" />
                <h3 className="font-semibold">Location</h3>
              </div>
              <p className="text-2xl">{location}</p>
              <p className="text-xs text-muted-foreground mt-1">Virtual location</p>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <div className="flex items-center gap-3 mb-2">
                <Download className="w-5 h-5 text-warning" />
                <h3 className="font-semibold">Data Used</h3>
              </div>
              <p className="text-2xl">{dataUsed}</p>
              <p className="text-xs text-muted-foreground mt-1">This session</p>
            </Card>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4">IP Rotation</h3>
              <p className="text-muted-foreground mb-4">
                Change your VPN IP address to enhance privacy
              </p>
              <Button onClick={handleIPRotation} className="w-full gap-2" variant="outline">
                <RefreshCw className="w-4 h-4" />
                Rotate IP Address
              </Button>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Change Location
              </h3>
              <p className="text-muted-foreground mb-4">
                Select a different server location
              </p>
              <div className="space-y-2">
                {locations.map((loc) => (
                  <Button
                    key={loc.name}
                    variant={location === loc.name ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => handleLocationChange(loc)}
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    {loc.name}
                  </Button>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4">Download Report</h3>
              <p className="text-muted-foreground mb-4">
                Export connection details and statistics
              </p>
              <Button onClick={downloadConnectionReport} className="w-full gap-2 mb-3 bg-gradient-cyber">
                <Download className="w-4 h-4" />
                Download PDF Report
              </Button>
              <Button
                onClick={() => setShowMap(!showMap)}
                className="w-full gap-2"
                variant="outline"
              >
                <MapPin className="w-4 h-4" />
                {showMap ? "Hide Map" : "Show Location Map"}
              </Button>
            </Card>
          </div>

          {/* Geo-Location Map */}
          {showMap && (
            <Card className="p-6 mt-6 bg-card shadow-card">
              <h3 className="text-xl font-semibold mb-4">Your Virtual Location</h3>
              <div className="h-96 rounded-lg overflow-hidden">
                <MapContainer
                  center={selectedLocation.coords as [number, number]}
                  zoom={5}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  />
                  <Marker position={selectedLocation.coords as [number, number]}>
                    <Popup>
                      <div className="text-center">
                        <p className="font-bold">{selectedLocation.name}</p>
                        <p className="text-sm">{selectedLocation.ip}</p>
                      </div>
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </Card>
          )}

          {/* Security Features */}
          <Card className="p-6 mt-6 bg-gradient-glow border-primary/20">
            <h3 className="text-xl font-semibold mb-4">Zero Trust Security Active</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">AES-256-GCM Encryption</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">SHA-512 Authentication</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">TLS 1.3 Mutual Verification</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">DNS Leak Protection</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Kill Switch Enabled</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Never Trust, Always Verify</span>
              </div>
            </div>
          </Card>

          {/* User Education */}
          <Card className="p-6 mt-6 bg-card border-warning/20">
            <h3 className="text-xl font-semibold mb-4">🧑‍💼 Security Best Practices</h3>
            <div className="space-y-2 text-sm">
              <p>✅ Always verify the VPN connection before accessing sensitive data</p>
              <p>✅ Rotate your IP address regularly to enhance privacy</p>
              <p>✅ Use strong, unique passwords with 2FA enabled</p>
              <p>✅ Never trust the network - verify every connection</p>
              <p>✅ Review connection logs regularly for suspicious activity</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Location Change Confirmation Dialog */}
      <AlertDialog open={showLocationDialog} onOpenChange={setShowLocationDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Change VPN Location?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to change your VPN server to <strong>{selectedLocation.name}</strong>?
              <br />
              <br />
              New IP: <span className="font-mono">{selectedLocation.ip}</span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmLocationChange}>
              Yes, Change Location
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Dashboard;
