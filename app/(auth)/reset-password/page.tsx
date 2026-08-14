import { AuthShell } from "@/components/layout";
import { ResetPasswordForm } from "@/components/auth/auth-forms";

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Choose a new password"
      subtitle="Create a new password for your GoodHealth account"
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
