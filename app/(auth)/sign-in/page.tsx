import { Button, Input } from "@/components/ui";
import { AuthShell } from "@/components/layout";

export default function SignInPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Access your GoodHealth account">
      <form style={{ display: "grid", gap: "1rem" }}>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600 }}>Email</span>
          <Input type="email" placeholder="you@example.com" />
        </label>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600 }}>Password</span>
          <Input type="password" placeholder="Enter your password" />
        </label>
        <Button type="submit">Sign in</Button>
      </form>
    </AuthShell>
  );
}
