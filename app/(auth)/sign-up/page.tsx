import { Button, Input } from "@/components/ui";
import { AuthShell } from "@/components/layout";

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create account"
      subtitle="Join GoodHealth as a patient or doctor"
    >
      <form style={{ display: "grid", gap: "1rem" }}>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600 }}>Full name</span>
          <Input type="text" placeholder="Jane Doe" />
        </label>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600 }}>Email</span>
          <Input type="email" placeholder="jane@example.com" />
        </label>
        <label style={{ display: "grid", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600 }}>Password</span>
          <Input type="password" placeholder="Create a secure password" />
        </label>
        <Button type="submit">Create account</Button>
      </form>
    </AuthShell>
  );
}
