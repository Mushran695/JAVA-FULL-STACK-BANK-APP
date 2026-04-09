import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Shield } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  const fields = [
    { label: "Username", value: user?.username, icon: User },
    { label: "Email", value: user?.email || "Not provided", icon: Mail },
    { label: "Role", value: user?.role, icon: Shield, isBadge: true },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Profile</h2>
          <p className="text-muted-foreground">Your account information</p>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <User className="h-8 w-8" />
            </div>
            <div>
              <CardTitle>{user?.username}</CardTitle>
              <Badge variant="secondary" className="mt-1 capitalize">{user?.role}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field) => (
              <div key={field.label} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <field.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{field.label}</span>
                </div>
                {field.isBadge ? (
                  <Badge variant="secondary" className="capitalize">{field.value}</Badge>
                ) : (
                  <span className="text-sm font-medium text-foreground">{field.value}</span>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
