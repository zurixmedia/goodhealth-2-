import { PublicShell } from "@/components/layout";
import { PublicLandingPage } from "@/components/landing/public-landing";

export default function PublicHomePage() {
  return (
    <PublicShell>
      <PublicLandingPage />
    </PublicShell>
  );
}
