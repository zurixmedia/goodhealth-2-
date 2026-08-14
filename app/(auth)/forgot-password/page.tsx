import { AuthShell } from "@/components/layout";
import { ForgotPasswordForm } from "@/components/auth/auth-forms";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email address associated with your GoodHealth account"
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
