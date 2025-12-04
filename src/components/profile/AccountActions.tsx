import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabaseClient";
import toast from "react-hot-toast";

const AccountActions = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [deleting, setDeleting] = useState(false);

  const updateEmail = async () => {
    if (!email) return;
    const { error } = await supabase.auth.updateUser({ email });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Check your inbox to confirm your new email.");
      setEmail("");
    }
  };

  const updatePassword = async () => {
    if (!password) return;
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated.");
      setPassword("");
    }
  };

  const deleteAccount = async () => {
    const confirm = window.confirm("Are you sure you want to permanently delete your account?");
    if (!confirm) return;
    try {
      setDeleting(true);
      // Optional: call backend endpoint using service role
      const res = await fetch("/api/account/delete", { method: "POST" });
      if (!res.ok) throw new Error(await res.text());
      toast.success("Account deleted.");
      window.location.href = "/";
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete account. Ensure server endpoint is configured.");
    } finally {
      setDeleting(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Change email</h3>
        <div className="flex gap-2">
          <Input
            type="email"
            placeholder="new-email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button onClick={updateEmail} disabled={!email}>Update</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">We will send a confirmation email.</p>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">Change password</h3>
        <div className="flex gap-2">
          <Input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={updatePassword} disabled={!password}>Update</Button>
        </div>
      </div>

      <div className="pt-2">
        <h3 className="text-sm font-semibold mb-2">Danger zone</h3>
        <Button variant="destructive" onClick={deleteAccount} disabled={deleting}>
          {deleting ? "Deleting..." : "Delete account"}
        </Button>
      </div>

      <div>
        <Button variant="ghost" onClick={signOut}>Sign out</Button>
      </div>
    </div>
  );
};

export default AccountActions;


