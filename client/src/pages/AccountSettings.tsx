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
  const [email, setEmail] = useState("");
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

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
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user]);

  const utils = trpc.useUtils();
  const updateDisplayNameMutation = trpc.account.updateDisplayName.useMutation({
    onSuccess: (data) => {
      toast.success("Display name updated successfully!");
      setDisplayName(data.displayName || "");
      setIsEditing(false);
      utils.auth.me.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update display name");
    },
  });

  const updateEmailMutation = trpc.account.updateEmail.useMutation({
    onSuccess: (data) => {
      toast.success("Email updated successfully!");
      setEmail(data.email || "");
      setIsEditingEmail(false);
      utils.auth.me.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update email");
    },
  });

  const changePasswordMutation = trpc.account.changePassword.useMutation({
    onSuccess: () => {
      toast.success("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setIsChangingPassword(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to change password");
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

  const handleUpdateEmail = () => {
    if (!email.trim()) {
      toast.error("Email cannot be empty");
      return;
    }
    updateEmailMutation.mutate({ email: email.trim() });
  };

  const handleChangePassword = () => {
    if (!currentPassword) {
      toast.error("Current password is required");
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    changePasswordMutation.mutate({ currentPassword, newPassword });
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

              {/* Email Section */}
              <div className="border-t border-border pt-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Email Address</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your email is used for password recovery.
                    </p>
                  </div>

                  {!isEditingEmail ? (
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card">
                      <div>
                        <Label className="text-sm text-muted-foreground">Current Email</Label>
                        <p className="text-sm font-medium mt-1">{email || "Not set"}</p>
                      </div>
                      <Button
                        onClick={() => setIsEditingEmail(true)}
                        variant="secondary"
                      >
                        Edit
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          disabled={updateEmailMutation.isPending}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleUpdateEmail}
                          disabled={updateEmailMutation.isPending}
                          className="gap-2"
                        >
                          {updateEmailMutation.isPending && (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          )}
                          Save
                        </Button>
                        <Button
                          onClick={() => {
                            setEmail(user?.email || "");
                            setIsEditingEmail(false);
                          }}
                          variant="outline"
                          disabled={updateEmailMutation.isPending}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Password Section */}
              <div className="border-t border-border pt-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Change Password</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Update your password to keep your account secure.
                    </p>
                  </div>

                  {!isChangingPassword ? (
                    <Button
                      onClick={() => setIsChangingPassword(true)}
                      variant="secondary"
                    >
                      Change Password
                    </Button>
                  ) : (
                    <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input
                          id="currentPassword"
                          type="password"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter your current password"
                          disabled={changePasswordMutation.isPending}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter your new password (min 8 characters)"
                          disabled={changePasswordMutation.isPending}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm your new password"
                          disabled={changePasswordMutation.isPending}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleChangePassword}
                          disabled={changePasswordMutation.isPending}
                          className="gap-2"
                        >
                          {changePasswordMutation.isPending && (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          )}
                          Update Password
                        </Button>
                        <Button
                          onClick={() => {
                            setCurrentPassword("");
                            setNewPassword("");
                            setConfirmPassword("");
                            setIsChangingPassword(false);
                          }}
                          variant="outline"
                          disabled={changePasswordMutation.isPending}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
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
