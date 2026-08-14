import { AuthShell } from "@/components/layout";
import { SignInForm } from "@/components/auth/auth-forms";

export default function SignInPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Access your GoodHealth account">
      <SignInForm />
    </AuthShell>
  );
}
