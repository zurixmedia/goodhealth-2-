import { AuthShell } from "@/components/layout";
import { VerifyEmailStatus } from "@/components/auth/auth-forms";

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Email verification"
      subtitle="Checking your account verification status"
    >
      <VerifyEmailStatus />
    </AuthShell>
  );
}
