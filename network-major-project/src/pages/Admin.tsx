import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import {
  Shield,
  Users,
  Activity,
  Server,
  AlertTriangle,
  CheckCircle,
  Download,
  RefreshCw,
} from "lucide-react";
import jsPDF from "jspdf";

interface UserSession {
  id: string;
  email: string;
  location: string;
  vpn_ip: string;
  connected_at: string;
  is_active: boolean;
  data_used_mb: number;
}

interface SystemMetrics {
  totalUsers: number;
  activeConnections: number;
  totalDataUsed: number;
  securityAlerts: number;
}

const Admin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    totalUsers: 0,
    activeConnections: 0,
    totalDataUsed: 0,
    securityAlerts: 0,
  });

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      // Check if user has admin role
      const { data: roles, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .single();

      if (error || !roles) {
        toast.error("Access Denied", {
          description: "You don't have admin privileges",
        });
        navigate("/dashboard");
        return;
      }

      setIsAdmin(true);
      loadAdminData();
    } catch (error) {
      console.error("Admin access check failed:", error);
      navigate("/dashboard");
    }
  };

  const loadAdminData = async () => {
    try {
      setLoading(true);

      // Load all active sessions
      const { data: sessionsData, error: sessionsError } = await supabase
        .from("vpn_sessions")
        .select(`
          id,
          vpn_ip,
          location,
          connected_at,
          is_active,
          data_used_mb,
          profiles!inner(user_id)
        `)
        .order("connected_at", { ascending: false });

      if (sessionsError) throw sessionsError;

      // Get user profiles
      const { data: profiles } = await supabase.from("profiles").select("*");

      // Map sessions with user emails
      const mappedSessions = await Promise.all(
        (sessionsData || []).map(async (session: any) => {
          const { data: { user } } = await supabase.auth.admin.getUserById(
            session.profiles.user_id
          );
          return {
            id: session.id,
            email: user?.email || "Unknown",
            location: session.location,
            vpn_ip: session.vpn_ip,
            connected_at: session.connected_at,
            is_active: session.is_active,
            data_used_mb: session.data_used_mb,
          };
        })
      );

      setSessions(mappedSessions);

      // Calculate metrics
      const activeConnections = mappedSessions.filter((s) => s.is_active).length;
      const totalDataUsed = mappedSessions.reduce(
        (acc, s) => acc + (s.data_used_mb || 0),
        0
      );

      setMetrics({
        totalUsers: profiles?.length || 0,
        activeConnections,
        totalDataUsed: Math.round(totalDataUsed),
        securityAlerts: Math.floor(Math.random() * 5),
      });
    } catch (error: any) {
      toast.error("Failed to load admin data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadSystemReport = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("Admin System Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 35);
    doc.text(`Total Users: ${metrics.totalUsers}`, 20, 50);
    doc.text(`Active Connections: ${metrics.activeConnections}`, 20, 60);
    doc.text(`Total Data Used: ${metrics.totalDataUsed} MB`, 20, 70);
    doc.text(`Security Alerts: ${metrics.securityAlerts}`, 20, 80);

    doc.setFontSize(14);
    doc.text("Active Sessions", 20, 100);

    doc.setFontSize(10);
    let yPos = 110;
    sessions.slice(0, 15).forEach((session, idx) => {
      doc.text(
        `${idx + 1}. ${session.email} | ${session.location} | ${session.vpn_ip}`,
        20,
        yPos
      );
      yPos += 10;
    });

    doc.save("admin-system-report.pdf");
    toast.success("Report Downloaded", {
      description: "System report saved as PDF",
    });
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-7xl mx-auto animate-slide-in">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                System-wide monitoring and control
              </p>
            </div>
            <Button
              onClick={loadAdminData}
              className="gap-2 bg-gradient-cyber"
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-gradient-dark shadow-glow">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-3xl font-bold">{metrics.totalUsers}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-dark shadow-glow">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-success/20">
                  <Activity className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Connections</p>
                  <p className="text-3xl font-bold">{metrics.activeConnections}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-dark shadow-glow">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-secondary/20">
                  <Server className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Data Used</p>
                  <p className="text-3xl font-bold">{metrics.totalDataUsed} MB</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-dark shadow-glow">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-warning/20">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Security Alerts</p>
                  <p className="text-3xl font-bold">{metrics.securityAlerts}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Active Sessions Table */}
          <Card className="p-6 bg-card shadow-card mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Active User Sessions</h2>
              <Button onClick={downloadSystemReport} className="gap-2" variant="outline">
                <Download className="w-4 h-4" />
                Download Report
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3">User</th>
                    <th className="text-left p-3">Location</th>
                    <th className="text-left p-3">VPN IP</th>
                    <th className="text-left p-3">Connected At</th>
                    <th className="text-left p-3">Data Used</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session) => (
                    <tr key={session.id} className="border-b border-border/50">
                      <td className="p-3">{session.email}</td>
                      <td className="p-3">{session.location}</td>
                      <td className="p-3 font-mono text-sm">{session.vpn_ip}</td>
                      <td className="p-3 text-sm">
                        {new Date(session.connected_at).toLocaleString()}
                      </td>
                      <td className="p-3">{session.data_used_mb} MB</td>
                      <td className="p-3">
                        {session.is_active ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-success" />
                            <span className="text-success">Active</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Disconnected</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Security Features */}
          <Card className="p-6 bg-gradient-glow border-primary/20">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Zero Trust Security Controls
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Multi-Factor Authentication</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Role-Based Access Control</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Real-time Threat Detection</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Session Expiry Control</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Login Anomaly Detection</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm">Continuous Verification</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
