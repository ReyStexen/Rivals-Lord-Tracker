import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function AccountSettings() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [displayName, setDisplayName] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  useEffect(() => {
    if (user?.displayName) {
      setDisplayName(user.displayName);
    } else if (user?.name) {
      setDisplayName(user.name);
    }
  }, [user]);

  const utils = trpc.useUtils();
  const updateDisplayNameMutation = trpc.account.updateDisplayName.useMutation({
    onSuccess: (data) => {
      toast.success("Display name updated successfully!");
      setDisplayName(data.displayName || "");
      setIsEditing(false);
      // Invalidate auth query to refresh user data
      utils.auth.me.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update display name");
    },
  });

  const handleSave = () => {
    if (!displayName.trim()) {
      toast.error("Display name cannot be empty");
      return;
    }
    updateDisplayNameMutation.mutate({ displayName: displayName.trim() });
  };

  const handleCancel = () => {
    setDisplayName(user?.displayName || user?.name || "");
    setIsEditing(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => setLocation("/dashboard")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>

        <div className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>
                Manage your account information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Display Name Section */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Display Name</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    This is the name shown in the "Welcome" message and throughout the app.
                  </p>
                </div>

                {!isEditing ? (
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card">
                  <div>
                    <Label className="text-sm text-muted-foreground">Current Display Name</Label>
                    <p className="text-lg font-medium mt-1">{user?.displayName || user?.name || user?.openId}</p>
                  </div>
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="secondary"
                    >
                      Edit
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">New Display Name</Label>
                      <Input
                        id="displayName"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Enter your display name"
                        maxLength={28}
                        disabled={updateDisplayNameMutation.isPending}
                      />
                      <p className="text-xs text-muted-foreground">
                        {displayName.length}/28 characters
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSave}
                        disabled={updateDisplayNameMutation.isPending}
                        className="gap-2"
                      >
                        {updateDisplayNameMutation.isPending && (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        )}
                        Save
                      </Button>
                      <Button
                        onClick={handleCancel}
                        variant="outline"
                        disabled={updateDisplayNameMutation.isPending}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Account Info Section */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold mb-4">Account Information</h3>
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm text-muted-foreground">Marvel Rivals UID</Label>
                    <p className="text-sm font-medium mt-1">{user?.openId}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Account Created</Label>
                    <p className="text-sm font-medium mt-1">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
