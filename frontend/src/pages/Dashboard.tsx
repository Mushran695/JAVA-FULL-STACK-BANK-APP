import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getUsersApi, type UserInfo } from "@/api/auth";
import DashboardLayout from "@/components/DashboardLayout";
import Loader from "@/components/Loader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Shield, UserCheck, Activity } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getUsersApi();
        setUsers(res.data);
      } catch {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const stats = [
    { title: "Total Users", value: users.length, icon: Users, color: "text-primary" },
    { title: "Admins", value: users.filter((u) => u.role === "admin").length, icon: Shield, color: "text-destructive" },
    { title: "Regular Users", value: users.filter((u) => u.role === "user").length, icon: UserCheck, color: "text-success" },
    { title: "Active Now", value: 1, icon: Activity, color: "text-accent-foreground" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Greeting */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Welcome, {user?.username}!
          </h2>
          <p className="text-muted-foreground">
            Here's an overview of your application.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* User table (admin) */}
        {user?.role === "admin" && (
          <Card>
            <CardHeader>
              <CardTitle>All Users</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Loader text="Loading users..." />
              ) : error ? (
                <p className="text-sm text-destructive">{error}</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th className="pb-3 font-medium text-muted-foreground">ID</th>
                        <th className="pb-3 font-medium text-muted-foreground">Username</th>
                        <th className="pb-3 font-medium text-muted-foreground">Email</th>
                        <th className="pb-3 font-medium text-muted-foreground">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-border last:border-0">
                          <td className="py-3 text-foreground">{u.id}</td>
                          <td className="py-3 text-foreground font-medium">{u.username}</td>
                          <td className="py-3 text-muted-foreground">{u.email || "—"}</td>
                          <td className="py-3">
                            <Badge variant={u.role === "admin" ? "destructive" : "secondary"} className="capitalize">
                              {u.role}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Regular user info */}
        {user?.role === "user" && (
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Username</span>
                <span className="font-medium text-foreground">{user.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                <Badge variant="secondary" className="capitalize">{user.role}</Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
