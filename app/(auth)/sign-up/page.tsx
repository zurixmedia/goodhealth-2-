import { AuthShell } from "@/components/layout";
import { SignUpForm } from "@/components/auth/auth-forms";

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create account"
      subtitle="Join GoodHealth and continue with your care journey"
    >
      <SignUpForm />
    </AuthShell>
  );
}
